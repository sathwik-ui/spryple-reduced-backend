// Confirmed actions. The chat text can only PREPARE an action; it is carried out by a separate confirm call
// with a random id that only the asking user received. Sample data only (BOT_ACTIONS=1 and BOT_MOCK=1).
const crypto = require("crypto");
const cfg = require("./config");
const data = require("./data");

const pending = new Map(); // id -> { who, leavename, date, exp }
const key = (s) => `${s.companyName}:${s.id}`;

// "apply sick leave for tomorrow" / "take casual leave on 2026-12-30"; questions ("how do I apply...") are not actions.
function detect(message) {
  if (!cfg.ACTIONS || /^\s*(how|where|what|can|could|why|which|is|are|do|does)\b/i.test(message)) return null;
  const m = message.toLowerCase();
  if (!/\b(apply|take|book|request|need|want)\b/.test(m) || !/\bleave\b/.test(m)) return null;
  const date = (/\b(\d{4}-\d{2}-\d{2})\b/.exec(m) || /\b(today|tomorrow)\b/.exec(m) || [])[1];
  if (!date) return null;
  const type = (/\b(sick|casual|earned)\b/.exec(m) || [])[1];
  return { tool: "apply_leave", args: { date, ...(type ? { leave_type: type } : {}) } };
}

function when(d) {
  const t = new Date(); t.setUTCHours(0, 0, 0, 0);
  if (d === "tomorrow") t.setUTCDate(t.getUTCDate() + 1);
  else if (d !== "today") { const x = new Date(d + "T00:00:00Z"); if (isNaN(x) || x.toISOString().slice(0, 10) !== d) return null; return { t: x, past: x < t }; }
  return { t, past: false };
}

async function prepare(session, args) {
  const w = when(args.date);
  if (!w) return { kind: "answer", text: "I couldn't read that date. Please use a date like 2026-12-30, or say today or tomorrow." };
  if (w.past) return { kind: "answer", text: "That date has already passed. Please choose today or a later date." };
  const rows = await data.getLeaveRows(session);
  if (!args.leave_type) return { kind: "answer", text: "Which leave do you want to use? " + rows.map((r) => r.leavename).join(", ") + ".", choices: rows.map((r) => ({ label: r.leavename, message: `apply ${r.leavename} for ${args.date}` })) };
  const row = rows.find((r) => `${r.leavename} ${r.display_name}`.toLowerCase().includes(args.leave_type.toLowerCase()));
  if (!row) return { kind: "answer", text: "I couldn't find that leave type for you." };
  if (Number(row.leave_balance) < 1) return { kind: "answer", text: `You don't have enough ${row.leavename} left (${row.leave_balance}).` };
  for (const [id, p] of pending) if (p.who === key(session) || p.exp < Date.now()) pending.delete(id); // one open request per user
  const id = crypto.randomBytes(8).toString("hex");
  const date = w.t.toISOString().slice(0, 10);
  pending.set(id, { who: key(session), leavename: row.leavename, date, exp: Date.now() + 5 * 60000 });
  return { kind: "confirm", confirm: id, text: `Apply 1 day of ${row.leavename} on ${date}? Your balance would go from ${row.leave_balance} to ${Number(row.leave_balance) - 1}. Nothing is changed until you confirm.` };
}

async function confirm(session, body) {
  const p = body && typeof body.id === "string" ? pending.get(body.id) : null;
  if (!p || p.who !== key(session) || p.exp < Date.now()) return { code: 404, body: { status: false, message: "That request has expired. Please ask again." } };
  pending.delete(body.id); // one use only
  if (body.ok !== true) return { code: 200, body: { status: true, answer: "Okay, I haven't changed anything." } };
  const left = data.applyLeaveMock(session, p.leavename);
  return { code: 200, body: { status: true, answer: `Done: 1 day of ${p.leavename} applied for ${p.date} (sample data). ${p.leavename} left: ${left}.` } };
}

module.exports = { detect, prepare, confirm };
