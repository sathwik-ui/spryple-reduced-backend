// Screen guide by retrieval: finds the screen that matches what the user wants over the generated catalogue (bot/catalogue.json),
// hand-written example questions (bot/guide-examples.json) and the curated tasks in guide-data.json. Code writes the steps; the model never does.
const cfg = require("./config");
const cat = require("./catalogue.json"); // require() so pkg bundles it
const examples = require("./guide-examples.json");
const guide = require("./guide");

const RANK = { Any: 1, Employee: 1, Manager: 2, Admin: 3 };
const STOP = new Set("a an the is are was be to of in on for and or my me i how do does can what where when which with at it this that your you we want need please screen page open go see show find view check display get tell give there ask somewhere anywhere who whom could would should will just some kindly set up".split(" "));
const MIN_SCORE = 7, CLEAR = 1.3; // MIN_SCORE is for questions of 3+ words; shorter ones need less (see answer())

// crude stemming + spelling variants, applied the same way to screens and to questions
const stem = (w) => w.replace(/regulari[sz](?:ation|e|ed|ing)/, "regularization").replace(/(ies)$/, "y").replace(/(ing|es|s)$/, (m, x, i) => (w.length - m.length >= 3 ? "" : m));
// Everyday words that mean a screen's own word. Applied to questions and to screens alike.
const SYNONYMS = { taxi: "claim travel", cab: "claim travel", fare: "claim travel", medical: "reimbursement", damaged: "ticket asset", broken: "ticket asset", faulty: "ticket asset", chair: "asset", desk: "asset", spent: "timesheet", tasks: "timesheet", cabin: "cabin asset", certificate: "certificate", tds: "tds form16", headset: "asset", headphones: "asset", printer: "asset", charger: "asset", devices: "asset", compliance: "course learning", mandatory: "course", hotel: "claim travel", trip: "claim travel", travel: "claim", reimburse: "reimbursement", project: "timesheet project", weekly: "timesheet", client: "client", training: "course learning", trainings: "course learning", keyboard: "asset", monitor: "asset", mouse: "asset", laptop: "asset", equipment: "asset", device: "asset", prospect: "client", customer: "client", joiner: "employee user", login: "user login", bills: "claim", bill: "claim", expenses: "claim", expense: "claim", pf: "epf provident fund", provident: "epf", pf_esi: "epf esi", configuration: "configure setup", setup: "configure setup", visit: "tour plan", visits: "tour plan", off: "leave", wfh: "work from home", resignation: "separation resign", offday: "leave", timings: "shift", salary: "payslip salary", payout: "payslip", error: "ticket support", bug: "ticket support", problem: "ticket support", complain: "ticket", complaint: "ticket" };
// Phrases that mean a screen's own wording (applied to questions only).
const PHRASES = [
  [/\bexit (process|formalities|interview)\b/i, "resign separation"],
  [/\b(it|tech|technical|admin) (team|support|help|desk)\b|\bhelp from\b/i, "ticket support raise"],
  [/\b(attendance|punch|hours)\b.*\b(wrong|incorrect|mistake|error|not correct)\b/i, "attendance request regularization"],
  [/\b(day off|days off|time off|vacation|take (a )?(day|leave|break))\b/i, "leave request apply"],
  [/\b(forgot|forget|missed|missing|did not|didn t)\b.*\b(punch|check ?in|check ?out|swipe)\b/i, "attendance request regularization"],
  [/\b(mark|record|log)\b.*\battendance\b.*\b(home|remote|wfh|outside)\b|\bwork from home\b/i, "attendance request work from home"],
  [/\b(news|notices?|circulars?|updates)\b/i, "announcement"],
  [/\b(id|identity|aadhaar|aadhar|passport)\b.*\b(proof|card|document)\b/i, "documents profile"],
  [/\btax\b.*\b(deduct\w*|cut|paid)\b|\b(deduct\w*|cut)\b.*\btax\b/i, "tds"],
  [/\b(add|create|register|new)\b.*\b(employee|staff|joiner|user)\b/i, "employee add user master"],
  [/\bencash\w*\b/i, "leave encashment"],
  [/\b(notice to leave|quit|resign\w*|last working day|leave the company|leaving the company)\b/i, "resign separation"],
  [/\b(worked|work)\b.*\b(sunday|saturday|weekend|holiday)\b|\bextra (day|days) worked\b/i, "comp off"],
  [/\b(employee id|designation|reporting manager|my details|personal details|my department)\b/i, "profile"],
  [/\b(upload|submit)\b.*\b(documents?|certificates?)\b.*\b(onboarding|joining)\b|\bonboarding documents?\b/i, "onboarding checklist profile"],
  [/\b(excel|xls|csv|pdf)\b.*\b(attendance|report)\b|\b(attendance|report)\b.*\b(excel|xls|csv)\b/i, "report download"],
];
function tokens(text) {
  text = String(text) + " " + PHRASES.filter(([re]) => re.test(text)).map(([, add]) => add).join(" ");
  const words = String(text).replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
  const base0 = [];
  words.forEach((w) => { base0.push(w); if (SYNONYMS[w]) base0.push(...SYNONYMS[w].split(" ")); });
  return finish(base0);
}
function finish(list) {
  const base = list.filter((t) => t && !STOP.has(t)).map(stem);
  const out = base.slice();
  for (let i = 0; i + 1 < base.length; i++) out.push(base[i] + base[i + 1]);
  return out;
}

// curated tasks (steps written by hand) indexed by the screen route they use
const curated = {};
guide.data.tasks.forEach((t) => Object.values(t.roles).forEach((e) => {
  const s = guide.data.menus.main.screens[e.screen];
  if (s) (curated[s.route.toLowerCase()] = curated[s.route.toLowerCase()] || { steps: e.steps, aliases: [], title: t.title }).aliases.push(...t.aliases, t.title);
}));

const docs = cat.screens.map((s) => {
  const key = s.route.toLowerCase(), c = curated[key] || {}, ex = [...(examples[key] || []), ...(c.aliases || [])];
  const weighted = [s.name, s.name, s.name, ...ex, ...ex, s.title || "", s.merged || "", s.moduleName, s.route.split("/").pop(), ...s.fields, ...s.buttons].join(" ");
  return { s, c, ex, toks: tokens(weighted), name: tokens(s.name).join(" ") };
});
const avg = docs.reduce((n, d) => n + d.toks.length, 0) / docs.length;
const df = {};
docs.forEach((d) => new Set(d.toks).forEach((t) => { df[t] = (df[t] || 0) + 1; }));

// Top matches over ALL screens (the caller decides about roles). Each: { screen, score, curated }.
// A word of the question that names a whole module (timesheet, claim, asset...) favours screens of that module.
const modWords = (d) => d.mod || (d.mod = new Set(tokens(d.s.moduleName || "")));
const modHit = (d, q) => q.some((t) => modWords(d).has(t) && t.length > 4);

function find(query, limit = 4, role) {
  const q = [...new Set(tokens(query))];
  if (!q.length) return [];
  const norm = tokens(query).slice(0, 8).join(" ");
  return docs.map((d) => {
    let score = 0, hit = 0;
    q.forEach((t) => {
      const tf = d.toks.filter((x) => x === t).length;
      if (!tf) return;
      hit++;
      score += Math.log(1 + (docs.length - df[t] + 0.5) / (df[t] + 0.5)) * ((tf * 2.4) / (tf + 1.4 * (0.25 + (0.75 * d.toks.length) / avg)));
    });
    if (d.name === norm && (!role || (RANK[d.s.role] || 1) <= (cfg.ROLE_RANK[role] || 1))) score += 20; // the user clicked a "did you mean" choice (a screen the user cannot open does not win by name alone)
    return { doc: d, score: hit ? score * (0.6 + (0.4 * hit) / q.length) * (d.c.steps ? 1.1 : 1) * (d.s.seeded ? 1.1 : 1) * (modHit(d, q) ? 1.3 : 1) * (d.s.inMenu === false ? 0.85 : 1) : 0 }; // hand-written and real-menu screens win ties
  }).filter((r) => r.score > 0).sort((a, b) => b.score - a.score).slice(0, limit);
}

const label = (s) => s.name;
function render(d, version) {
  const s = d.s, reduced = version === "reduced" && s.merged;
  const steps = [`Click **${s.moduleName}** in the left menu.`];
  if (reduced) steps.push(`Click **${s.merged}**.`, `In the title bar of the screen, use the drop-down to switch to **${s.name}**.`);
  else steps.push(`Click **${s.name}**.`);
  (d.c.steps || []).forEach((x) => steps.push(x));
  if (!d.c.steps && s.fields.length) steps.push(`On the screen you can use: ${s.fields.slice(0, 6).join(", ")}.`);
  if (!d.c.steps && s.buttons.length) steps.push(`Buttons you may need: ${s.buttons.slice(0, 4).join(", ")}.`);
  const text = `${d.c.title || s.name}: open the ${s.name} screen.\n` + steps.map((x, i) => `${i + 1}. ${x}`).join("\n");
  return { text, names: [...text.matchAll(/\*\*(.+?)\*\*/g)].map((m) => m[1]), link: s.route };
}

// -> { kind: "guide" | "clarify" | "unknown", text, names?, link?, choices? }
function answer(query, role, version = cfg.MENU_VERSION) {
  let hits = find(query, 4, role);
  if (/\bapprov/i.test(query)) { const ap = hits.filter((h) => /approv|pending/i.test(h.doc.s.name + " " + h.doc.s.route)); if (ap.length && ap[0].score * 2 >= hits[0].score) hits = ap; } // a clearly better non-approval match (leave history for "approve leave") stays // "approve" asks for an approval screen, not the request screen
  const margin = hits.length > 1 ? hits[0].score / hits[1].score : 9; // a short, clear winner counts even below the usual score
  if (!hits.length || (hits[0].score < Math.min(MIN_SCORE, 2.5 + 2.2 * ((tokens(query).length + 1) / 2)) && !(hits[0].score >= 4.5 && margin >= 1.8))) return { kind: "unknown", text: "I couldn't find a screen for that. Try describing what you want to do, for example \"apply for leave\" or \"download my payslip\"." };
  // Prefer a screen this role can open; a restricted screen is named only when it clearly beats every visible one.
  const rank = cfg.ROLE_RANK[role] || 1, visible = hits.filter((h) => (RANK[h.doc.s.role] || 1) <= rank);
  let top = visible.length && (visible[0].score * 1.4 >= hits[0].score) ? visible[0] : hits[0];
  // A screen that is not in the real menu is a weaker answer than a menu screen that scores nearly as well.
  if (top.doc.s.inMenu === false) { const inMenu = (visible.length ? visible : hits).find((h) => h.doc.s.inMenu !== false && h.score * 1.6 >= top.score); if (inMenu) top = inMenu; }
  const close = (top === hits[0] || visible.length ? visible : hits).filter((h) => h.score >= top.score / CLEAR && h.doc.s.route !== top.doc.s.route && h.doc.name !== top.doc.name);
  if (close.length) {
    const opts = [top, ...close].slice(0, 3).map((h) => h.doc.s);
    return { kind: "clarify", text: `Which one do you mean? ${opts.map((s, i) => `${i + 1}) ${label(s)} (${s.moduleName})`).join("  ")}`, choices: opts.map((s) => ({ label: label(s), message: s.name })) };
  }
  const need = RANK[top.doc.s.role] || 1;
  if (need > (cfg.ROLE_RANK[role] || 1)) {
    const who = top.doc.s.role === "Admin" ? "company admin or HR" : "manager";
    return { kind: "guide", text: `"${top.doc.c.title || top.doc.s.name}" is not available for your role. It is done by a ${top.doc.s.role} user, so please ask your ${who}.`, names: [] };
  }
  return { kind: "guide", ...render(top.doc, version) };
}

// When code is not sure (several close matches, or no match), the model chooses among the top candidates only.
// It cannot name a screen that is not in the list, and it may answer "none". Used only on those uncertain cases.
async function answerAsync(query, role, version = cfg.MENU_VERSION) {
  const base = answer(query, role, version);
  if (cfg.LLM !== "groq" || base.kind !== "unknown") return base; // close matches already become buttons the user picks from
  const rank = cfg.ROLE_RANK[role] || 1;
  const hits = find(query, 12).filter((h, i, a) => a.findIndex((x) => x.doc.s.route === h.doc.s.route) === i).filter((h) => (RANK[h.doc.s.role] || 1) <= rank).slice(0, 8);
  if (hits.length < 1) return base;
  try {
    const n = await require("./llm").pickScreen(query, hits.map((h) => ({ name: h.doc.s.name, module: h.doc.s.moduleName, fields: h.doc.s.fields.slice(0, 5) })));
    if (n >= 1 && n <= hits.length) return { kind: "guide", ...render(hits[n - 1].doc, version) };
  } catch (e) { /* the model is down: keep the code's answer */ }
  return base;
}

module.exports = { answer, answerAsync, find, docs };
