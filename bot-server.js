// SpryBot: one question in, one checked answer out.
// Order: validate -> rate limit -> role (server side) -> code pre-checks -> model picks ONE tool -> code runs it -> model words it -> code checks it.
const cfg = require("./bot/config");
const guard = require("./bot/guard");
const data = require("./bot/data");
const tools = require("./bot/tools");
const llm = require("./bot/llm");
const rag = require("./bot/rag");
const store = require("./bot/store");
const actions = require("./bot/actions");
const crypto = require("crypto");

// A manager's message that names one of their own reportees is about that person, even if the model picked a "my ..." tool.
const SELF_TO_TEAM = { get_my_leave_balance: "get_team_leave_balance", get_my_attendance: "get_team_attendance", get_my_status_today: "get_person_status_today" };
async function aboutReportee(c, session, role, message) {
  if (!c || !SELF_TO_TEAM[c.tool] || (cfg.ROLE_RANK[role] || 1) < cfg.ROLE_RANK.Manager) return c;
  const name = (await data.getReportees(session)).map((p) => p.name.split(/\s+/)[0]).find((n) => n.length > 2 && new RegExp("\\b" + n.replace(/[^A-Za-z]/g, "") + "\\b", "i").test(message));
  return name ? { tool: SELF_TO_TEAM[c.tool], args: { ...(c.args || {}), employee: name } } : c;
}

// Short memory of what each user just asked (questions and tool names only), so follow-ups work. In memory, 30 minutes, last 4 turns.
const memory = new Map();
const MEM_TTL = 30 * 60 * 1000, MEM_TURNS = 4;
const memKey = (s) => `${s.companyName}:${s.id}`;
const recall = (s) => { const m = memory.get(memKey(s)); return m && Date.now() - m.at < MEM_TTL ? m.turns : []; };
function remember(s, turn) { memory.set(memKey(s), { at: Date.now(), turns: [...recall(s), turn].slice(-MEM_TURNS) }); }
const clearMemory = () => memory.clear();
// Answers the user can rate: the last 20 per user. The turn id is random; a rating is accepted only for the user's own turns.
const turns = new Map();
function rememberTurn(s, t) { const k = memKey(s), l = [...(turns.get(k) || []), t].slice(-20); turns.set(k, l); }
const safely = (fn) => { try { fn(); } catch (e) { /* storing usage must never break an answer */ } };

const IDK = "I don't have that information. Please ask your HR team.";

// Make the final text for a tool result. Falls back to the code-written text whenever the model's text fails a check.
async function finish(res, question, language) {
  if (/^english/i.test(language) && guard.scriptOk(question, "Other")) language = "the same language as the question"; // dropdown left on English but the user wrote in another script
  if (res.kind === "refusal" || res.kind === "unknown" || res.kind === "clarify" || !res.facts && res.kind !== "guide") return res.text;
  const english = /^english/i.test(language);
  if (english && res.kind === "answer") return res.text; // fixed lookups are already exact English: no second model call
  try {
    if (res.kind === "guide") {
      if (english) return res.text;
      const t = await llm.translate(res.text, language);
      return t && res.names.every((n) => t.includes(`**${n}**`)) ? t : res.text; // screen names must survive translation
    }
    let out = await llm.word(res.kind, { question, facts: res.facts, language });
    if (!out) return res.text;
    if (!guard.scriptOk(out, language)) out = await llm.word(res.kind, { question, facts: res.facts, language, strict: true });
    if (!guard.scriptOk(out, language)) { console.log(JSON.stringify({ bot: "check_failed", check: "script", kind: res.kind })); return res.text; }
    const source = JSON.stringify(res.facts);
    if (res.kind === "policy" && /NOT_FOUND/.test(out)) return IDK;
    const failed = !guard.numbersMatch(out, source) ? "numbers" : !guard.linksMatch(out, source) ? "links" : guard.isInjection(out) ? "injection" : null;
    if (failed) { console.log(JSON.stringify({ bot: "check_failed", check: failed, kind: res.kind })); return res.text; } // names the check only, never the text
    return res.kind === "policy" ? `${out}\n\nSource: ${res.sources[0]}` : out;
  } catch (e) {
    return res.text; // the model is down: the plain answer is still correct
  }
}

async function ask(session, body) {
  const t0 = Date.now();
  const input = guard.validateInput(body);
  if (input.error) return { code: 400, body: { status: false, message: input.error } };
  const wait = guard.checkRate(session);
  if (wait) {
    guard.audit(session, "-", "rate_limited", Date.now() - t0);
    return { code: 429, body: { status: false, message: `You're asking too fast. Please try again in ${wait} seconds.` } };
  }
  if (!store.settings(session.companyName).enabled) return { code: 403, body: { status: false, message: "SpryBot is turned off for your company. Please ask your admin." } };
  if (cfg.LLM === "groq" && !cfg.GROQ_KEY) return { code: 503, body: { status: false, message: "The assistant isn't set up yet." } };

  let tool = "-", outcome = "ok";
  try {
    const role = data.pickRole(await data.getRoles(session));
    if (!role) { outcome = "no_role"; return { code: 403, body: { status: false, message: "I can't find your role, so I can't help yet." } }; }

    let choice, injected = false;
    if (guard.isInjection(input.message)) { choice = { tool: "refuse", args: { reason: "injection" } }; injected = true; }
    else if (guard.asksAboutOthers(input.message, cfg.ROLE_RANK[role])) choice = { tool: "refuse", args: { reason: "other_person" } };
    else choice = await llm.route(input.message, role, recall(session));

    let wanted = (choice && Array.isArray(choice.tools) ? choice.tools : [choice]).slice(0, 2);
    wanted = await Promise.all(wanted.map((c) => aboutReportee(c, session, role, input.message)));
    const done = [];
    for (const c of wanted) {
      const picked = tools.pick(c, role);
      if (done.some((d) => d.picked.name === picked.name && JSON.stringify(d.picked.args) === JSON.stringify(picked.args))) continue;
      const res = await tools.run(picked.name, session, picked.args, { role, message: input.message });
      done.push({ picked, res, answer: await finish(res, input.message, input.language) });
    }
    tool = done.map((d) => d.res.via || d.picked.name).join("+");
    const first = done[0], link = (done.find((d) => d.res.link) || {}).res, ch = (done.find((d) => d.res.choices) || {}).res;
    if (first.res.kind === "refusal") outcome = "refused";
    if (!injected && first.res.kind !== "refusal") remember(session, { q: input.message, tool: done[0].picked.name, args: done[0].picked.args });
    const turn = crypto.randomBytes(6).toString("hex");
    rememberTurn(session, { turn, tool, q: input.message });
    safely(() => store.append(session.companyName, "usage", { tool, kind: first.res.kind, ms: Date.now() - t0 }));
    if (first.res.kind === "unknown" || (first.res.kind === "refusal" && first.res.reason === "out_of_scope")) safely(() => store.append(session.companyName, "unanswered", { q: store.scrub(input.message), tool }));
    return { code: 200, body: { status: true, turn, answer: done.map((d) => d.answer).join("\n\n"), tool, sources: done.flatMap((d) => d.res.sources || []), ...((done.find((d) => d.res.confirm) || {}).res ? { confirm: done.find((d) => d.res.confirm).res.confirm } : {}), ...(link ? { link: link.link } : {}), ...(ch ? { choices: ch.choices } : {}) } };
  } catch (e) {
    outcome = "error";
    return { code: 500, body: { status: false, message: "Something went wrong. Please try again." } };
  } finally {
    guard.audit(session, tool, outcome, Date.now() - t0); // who asked which tool; never the question or the answer
  }
}

// HR adds a company policy (Admin and above). The text is stored for this company only.
async function addDoc(session, body) {
  const role = data.pickRole(await data.getRoles(session));
  if ((cfg.ROLE_RANK[role] || 0) < cfg.ROLE_RANK.Admin) return { code: 403, body: { status: false, message: "Only an admin can add documents." } };
  try {
    return { code: 200, body: { status: true, id: rag.addDocument(session.companyName, { title: body.title, text: body.text, minRole: body.minRole }) } };
  } catch (e) {
    return { code: 400, body: { status: false, message: "Please send a title, the text and a valid role." } };
  }
}

// Thumbs up or down on one of the user's own answers. The question text is kept only for a thumbs down, with emails and long numbers removed.
async function feedback(session, body) {
  const rating = body && body.rating, turn = body && body.turn;
  if ((rating !== "up" && rating !== "down") || typeof turn !== "string") return { code: 400, body: { status: false, message: "Please send a rating of up or down." } };
  const t = (turns.get(memKey(session)) || []).find((x) => x.turn === turn);
  if (!t) return { code: 404, body: { status: false, message: "I can't find that answer any more." } };
  const comment = typeof body.comment === "string" ? store.scrub(body.comment) : undefined;
  safely(() => store.append(session.companyName, "feedback", { tool: t.tool, rating, ...(rating === "down" ? { q: store.scrub(t.q) } : {}), ...(comment ? { comment } : {}) }));
  return { code: 200, body: { status: true } };
}

const isAdmin = async (session) => (cfg.ROLE_RANK[data.pickRole(await data.getRoles(session))] || 0) >= cfg.ROLE_RANK.Admin;
const NO = { code: 403, body: { status: false, message: "Only an admin can do that." } };

// Admin view: how the bot is used and what it could not answer, for this company only.
async function report(session) {
  if (!(await isAdmin(session))) return NO;
  const c = session.companyName, usage = store.read(c, "usage"), fb = store.read(c, "feedback"), un = store.read(c, "unanswered");
  const count = (rows, f) => rows.reduce((m, r) => { const k = f(r); m[k] = (m[k] || 0) + 1; return m; }, {});
  const grouped = {};
  un.forEach((r) => { const k = r.q.toLowerCase().trim(); grouped[k] = grouped[k] || { question: r.q, count: 0, last: r.at }; grouped[k].count++; grouped[k].last = r.at; });
  return { code: 200, body: {
    status: true, enabled: store.settings(c).enabled, days: 30,
    questions: usage.length, byDay: count(usage, (r) => r.at.slice(0, 10)), byTool: count(usage, (r) => r.tool),
    feedback: { up: fb.filter((r) => r.rating === "up").length, down: fb.filter((r) => r.rating === "down").length },
    unanswered: Object.values(grouped).sort((a, b) => b.count - a.count).slice(0, 25),
    thumbsDown: fb.filter((r) => r.rating === "down").slice(-20).map((r) => ({ question: r.q, tool: r.tool, comment: r.comment, at: r.at })),
    documents: rag.listDocuments(c),
  } };
}
async function setEnabled(session, body) {
  if (!(await isAdmin(session))) return NO;
  if (typeof (body && body.enabled) !== "boolean") return { code: 400, body: { status: false, message: "Please send enabled as true or false." } };
  store.setEnabled(session.companyName, body.enabled);
  return { code: 200, body: { status: true, enabled: body.enabled } };
}
async function removeDoc(session, id) {
  if (!(await isAdmin(session))) return NO;
  return rag.removeDocument(session.companyName, String(id)) ? { code: 200, body: { status: true } } : { code: 404, body: { status: false, message: "No such document." } };
}

module.exports = { confirm: actions.confirm, ask, addDoc, clearMemory, feedback, report, setEnabled, removeDoc };
