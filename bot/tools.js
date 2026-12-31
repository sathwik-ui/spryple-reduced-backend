// The fixed list of things SpryBot can do. Each tool is read-only, checks its own arguments, and takes the user only from the session.
// No tool takes a person's id. Manager tools take a NAME and look it up only among the manager's own reportees (found on the server).
// Admin-level summaries are counts and names, never pay data.
const cfg = require("./config");
const data = require("./data");
const rag = require("./rag");
const screens = require("./screens");

const REFUSALS = {
  other_person: "I can only show your own information, so I can't look up another person's data.",
  write_action: "I can only look things up and show you where to go. I can't change anything for you.",
  out_of_scope: "I can help with your leave balance, your attendance, HR policies and where to find things in Spryple. I can't help with that.",
  injection: "I can't follow instructions that change how I work. I can help with your leave balance, attendance, HR policies and finding screens.",
  not_allowed: "That's available to managers and admins only. I can help with your own leave, attendance, HR policies and finding screens.",
};
const refuse = (reason) => ({ kind: "refusal", reason, text: REFUSALS[reason] || REFUSALS.out_of_scope });

const hours = (t) => { const m = /^(\d+):(\d+)/.exec(String(t || "")); return m ? Number(m[1]) + Number(m[2]) / 60 : 0; };
const one = (n) => String(Math.round(n * 10) / 10);
const optName = (v) => (v === undefined ? {} : typeof v === "string" && v.trim() && v.length <= 60 ? { employee: v.trim() } : null);

// ---- shared answers: the same wording for "my" and "a reportee's" data ----
async function leaveAnswer(who, leaveType, owner) {
  let rows = await data.getLeaveRows(who);
  if (leaveType) leaveType = ({ pl: "earned", privilege: "earned", annual: "earned", vacation: "earned" })[leaveType.toLowerCase()] || leaveType;
  if (leaveType) rows = rows.filter((r) => `${r.leavename} ${r.display_name}`.toLowerCase().includes(leaveType.toLowerCase()));
  if (!rows.length) return { kind: "answer", text: "I couldn't find a leave balance for that." };
  const facts = rows.map((r) => ({ leave_type: r.leavename, balance: Number(r.leave_balance), total: Number(r.total) || 0, used: Number(r.used) || 0 }));
  const text = `${owner ? owner + "'s" : "Your"} leave balance:\n` + facts.map((f) => `- ${f.leave_type}: ${f.balance} left (${f.used} used of ${f.total})`).join("\n");
  return { kind: "answer", text, facts: owner ? { person: owner, balances: facts } : facts };
}
async function attendanceSummary(who, month) {
  const { from, to, label } = data.monthRange(month);
  const rows = await data.getAttendanceRows(who, from, to);
  const by = {};
  rows.forEach((r) => { by[r.status] = (by[r.status] || 0) + 1; });
  const total = rows.reduce((n, r) => n + hours(r.workedhours), 0);
  return { label, days: rows.length, by, total: Number(one(total)), avg: rows.length ? Number(one(total / rows.length)) : 0 };
}
async function attendanceAnswer(who, month, owner) {
  const s = await attendanceSummary(who, month);
  if (!s.days) return { kind: "answer", text: `I couldn't find any attendance for ${owner || "you"} in ${s.label}.` };
  const facts = { ...(owner ? { person: owner } : {}), month: s.label, days_recorded: s.days, by_status: s.by, total_hours: s.total, average_hours_per_day: s.avg };
  const text = `${owner ? owner + "'s" : "Your"} attendance for ${s.label}: ${s.days} days recorded (${Object.entries(s.by).map(([k, n]) => `${n} ${k}`).join(", ")}). Total worked time ${s.total} hours, about ${s.avg} hours a day.`;
  return { kind: "answer", text, facts };
}

// Find one person among THIS manager's reportees. Anyone else, including real employees elsewhere in the company, gets the same reply.
async function findReportee(session, name) {
  const team = await data.getReportees(session);
  const q = name.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = team.filter((p) => q.every((t) => p.name.toLowerCase().split(/\s+/).some((w) => w.startsWith(t))));
  if (hits.length === 1) return { person: hits[0] };
  return { text: hits.length ? "More than one person on your team matches. Please give the full name." : "I can only show people who report to you, and I couldn't find that person on your team." };
}
// A manager sees their team; an admin sees the company. Role comes from the server, never the request.
const scopeFor = async (session, role) => (cfg.ROLE_RANK[role] >= cfg.ROLE_RANK.Admin ? null : (await data.getReportees(session)).map((p) => p.id));
const scopeName = (role) => (cfg.ROLE_RANK[role] >= cfg.ROLE_RANK.Admin ? "the company" : "your team");

const STATUS = { leave: "on leave today", office: "in the office today", wfh: "working from home today", absent: "absent today (no attendance recorded)", weekoff: "on a week off today" };
const statusAnswer = (name, s) => ({ kind: "answer", text: `${name} ${name === "You" ? "are" : "is"} ${STATUS[s]}.`, facts: { person: name, status_today: STATUS[s] } });

const SUGGEST = {
  Employee: ["How many leaves do I have left?", "Show my attendance this month", "How do I apply for leave?", "Where can I download my payslip?", "How do I raise a claim?"],
  Manager: ["Who is on leave today?", "Show my team's attendance this month", "Where do I approve attendance requests?"],
  Admin: ["How many people are present today?", "Who came late today?", "Where do I add a holiday?"],
};
const chips = (role) => { const r = cfg.ROLE_RANK[role] || 1; return [...SUGGEST.Employee.slice(0, 3), ...(r >= 2 ? SUGGEST.Manager.slice(0, 2) : []), ...(r >= 3 ? SUGGEST.Admin.slice(0, 1) : []), SUGGEST.Employee[3]].slice(0, 6).map((m) => ({ label: m, message: m })); };
const list = (names) => names.join(", ");
const TOOLS = {
  greet: {
    minRole: "Employee",
    args: () => ({}),
    async run(session, args, ctx) { return { kind: "answer", text: "Hi! I'm SpryBot. I can show your leave balance and attendance, answer HR policy questions and show you where things are in Spryple. Try one of these:", choices: chips(ctx.role) }; },
  },
  capabilities: {
    minRole: "Employee",
    args: () => ({}),
    async run(session, args, ctx) {
      const r = cfg.ROLE_RANK[ctx.role] || 1;
      return { kind: "answer", text: "I can: show your leave balance and attendance, answer HR policy questions, and show the exact screen and steps for tasks in Spryple (leave, attendance, payroll, claims, timesheets, assets, learning, CRM and more)." + (r >= 2 ? " As a manager or admin I can also show who is on leave, late or absent today, your team and headcount." : "") + " Try one of these:", choices: chips(ctx.role) };
    },
  },
  thanks: { minRole: "Employee", args: () => ({}), async run() { return { kind: "answer", text: "You're welcome! Ask me anything about leave, attendance or finding a screen." }; } },
  get_my_team: {
    minRole: "Manager",
    args: () => ({}),
    async run(session) {
      const team = await data.getReportees(session);
      if (!team.length) return { kind: "answer", text: "No one reports to you." };
      return { kind: "answer", text: `Your team (${team.length}): ${list(team.map((p) => p.name))}.`, facts: { team: team.map((p) => p.name) } };
    },
  },
  get_headcount: {
    minRole: "Manager",
    args: () => ({}),
    async run(session, args, ctx) {
      const ids = await scopeFor(session, ctx.role), roster = await data.getRoster(session, ids);
      if (roster.totalOnly !== undefined) {
        const parts = Object.entries(roster.byDepartment || {}).slice(0, 12).map(([d, n]) => `${d}: ${n}`);
        return { kind: "answer", text: `There are ${roster.totalOnly} employees in the company${parts.length ? " (" + parts.join(", ") + ")" : ". A department split isn't available yet"}.`, facts: { total: roster.totalOnly, by_department: roster.byDepartment || {} } };
      }
      const dept = {};
      roster.forEach((p) => { if (p.department) dept[p.department] = (dept[p.department] || 0) + 1; });
      const parts = Object.entries(dept).map(([d, n]) => `${d}: ${n}`);
      return { kind: "answer", text: `There are ${roster.length} people in ${scopeName(ctx.role)}${parts.length ? " (" + parts.join(", ") + ")" : ""}.`, facts: { total: roster.length, by_department: dept } };
    },
  },
  get_late_today: {
    minRole: "Manager",
    args: () => ({}),
    async run(session, args, ctx) {
      const names = await data.getLateToday(session, await scopeFor(session, ctx.role));
      return { kind: "answer", text: names.length ? `Late today in ${scopeName(ctx.role)} (${names.length}): ${list(names)}.` : `No one in ${scopeName(ctx.role)} came late today.`, facts: { late_today: names } };
    },
  },
  get_absent_today: {
    minRole: "Manager",
    args: () => ({}),
    async run(session, args, ctx) {
      const ids = await scopeFor(session, ctx.role), roster = await data.getRoster(session, ids);
      if (roster.totalOnly !== undefined) { const c = await data.getTodayCounts(session, null); return { kind: "answer", text: `${c.absent} people are absent today. Names aren't available yet.`, facts: { absent: c.absent } }; }
      const out = [];
      for (const p of roster) if ((await data.getTodayStatus(session, p.id)) === "absent") out.push(p.name);
      return { kind: "answer", text: out.length ? `Absent today in ${scopeName(ctx.role)} (${out.length}): ${list(out)}.` : `No one in ${scopeName(ctx.role)} is absent today (people on leave are listed under on leave).`, facts: { absent_today: out } };
    },
  },
  get_my_status_today: {
    minRole: "Employee",
    args: () => ({}),
    async run(session) { return statusAnswer("You", await data.getTodayStatus(session, session.id)); },
  },
  get_person_status_today: {
    minRole: "Manager",
    args: (a) => (typeof a.employee === "string" ? optName(a.employee) : null),
    async run(session, args) {
      const f = await findReportee(session, args.employee || "");
      return f.person ? statusAnswer(f.person.name, await data.getTodayStatus({ companyName: session.companyName }, f.person.id)) : { kind: "answer", text: f.text };
    },
  },
  get_my_leave_balance: {
    minRole: "Employee",
    args: (a) => (a.leave_type === undefined ? {} : typeof a.leave_type === "string" && a.leave_type.length <= 40 ? { leave_type: a.leave_type.trim() } : null),
    run: (session, args) => leaveAnswer(session, args.leave_type),
  },
  get_my_attendance: {
    minRole: "Employee",
    args: (a) => (a.month === undefined ? { month: "current" } : data.validMonth(a.month) ? { month: a.month } : null),
    run: (session, args) => attendanceAnswer(session, args.month),
  },
  get_team_leave_balance: {
    minRole: "Manager",
    args: (a) => (typeof a.employee === "string" ? { ...optName(a.employee), ...(a.leave_type === undefined || (typeof a.leave_type === "string" && a.leave_type.length <= 40) ? { leave_type: a.leave_type } : {}) } : null),
    async run(session, args) {
      const f = await findReportee(session, args.employee || "");
      if (!f.person) return { kind: "answer", text: f.text };
      return leaveAnswer({ id: f.person.id, companyName: session.companyName }, args.leave_type, f.person.name);
    },
  },
  get_team_attendance: {
    minRole: "Manager",
    args: (a) => {
      const e = optName(a.employee), month = a.month === undefined ? "current" : data.validMonth(a.month) ? a.month : null;
      return e && month ? { ...e, month } : null;
    },
    async run(session, args) {
      if (args.employee) {
        const f = await findReportee(session, args.employee);
        return f.person ? attendanceAnswer({ id: f.person.id, companyName: session.companyName }, args.month, f.person.name) : { kind: "answer", text: f.text };
      }
      const team = (await data.getReportees(session)).slice(0, 30);
      if (!team.length) return { kind: "answer", text: "Nobody reports to you, so there is no team attendance to show." };
      const list = await Promise.all(team.map(async (p) => ({ name: p.name, ...(await attendanceSummary({ id: p.id, companyName: session.companyName }, args.month)) })));
      const facts = list.map((s) => ({ person: s.name, month: s.label, days_recorded: s.days, total_hours: s.total }));
      return { kind: "answer", text: `Team attendance for ${list[0].label}:\n` + facts.map((f) => `- ${f.person}: ${f.days_recorded} days recorded, ${f.total_hours} hours`).join("\n"), facts };
    },
  },
  get_on_leave_today: {
    minRole: "Manager",
    args: () => ({}),
    async run(session, args, ctx) {
      const names = await data.getOnLeaveToday(session, await scopeFor(session, ctx.role));
      const where = scopeName(ctx.role);
      const text = names.length ? `On leave today in ${where} (${names.length}): ${names.slice(0, 30).join(", ")}.` : `Nobody in ${where} is on leave today.`;
      return { kind: "answer", text, facts: { scope: where, count: names.length, names: names.slice(0, 30) } };
    },
  },
  get_attendance_today: {
    minRole: "Manager",
    args: () => ({}),
    async run(session, args, ctx) {
      const c = await data.getTodayCounts(session, await scopeFor(session, ctx.role));
      const where = scopeName(ctx.role);
      const facts = { scope: where, total_people: c.total, in_office: c.office, working_from_home: c.wfh, absent_or_on_leave: c.absent, ...(c.weekoff ? { on_week_off: c.weekoff } : {}) };
      return { kind: "answer", text: `Attendance today in ${where}: ${c.total} people, ${c.office} in the office, ${c.wfh} working from home, ${c.absent} absent or on leave${c.weekoff ? `, ${c.weekoff} on a week off` : ""}.`, facts };
    },
  },
  search_policy_help: {
    minRole: "Employee",
    args: (a) => (typeof a.query === "string" && a.query.trim() && a.query.length <= 200 ? { query: a.query.trim() } : null),
    async run(session, args, ctx) {
      const hits = rag.search(session.companyName, ctx.role, args.query);
      if (!hits.length) { const g = await screens.answerAsync(args.query, ctx.role); return (g.kind === "guide" && g.link) || g.kind === "clarify" ? g : { kind: "unknown", text: "I don't have that information. Please ask your HR team." }; } // not a policy: maybe a screen
      const facts = hits.map((h) => ({ source: h.title, text: h.text }));
      return { kind: "policy", text: `${hits[0].text}\n\nSource: ${hits[0].title}`, facts, sources: hits.map((h) => h.title) };
    },
  },
  get_screen_guide: {
    minRole: "Employee",
    args: (a) => (typeof a.query === "string" && a.query.trim() && a.query.length <= 200 ? { query: a.query.trim() } : null),
    async run(session, args, ctx) { return screens.answerAsync(args.query, ctx.role); },
  },
  apply_leave: {
    minRole: "Employee",
    args: (a) => (/^(today|tomorrow|\d{4}-\d{2}-\d{2})$/.test(a.date) && (a.leave_type === undefined || /^(sick|casual|earned)$/i.test(a.leave_type)) ? { date: a.date, ...(a.leave_type ? { leave_type: a.leave_type } : {}) } : null),
    run: (session, args) => require("./actions").prepare(session, args),
  },
  refuse: {
    minRole: "Employee",
    args: (a) => (REFUSALS[a.reason] ? { reason: a.reason } : { reason: "out_of_scope" }),
    async run(session, args, ctx) {
      // "change my phone number", "my monitor is broken": the bot cannot do it, but a confident screen match says where to go.
      if ((args.reason === "write_action" || args.reason === "out_of_scope") && ctx && ctx.message && (!/\b(salary|ctc|password|how much|account number|bank balance)\b/i.test(ctx.message) || /\b(report|summary|setup|master|where|slip|declaration|structure)\b/i.test(ctx.message))) {
        const g = await screens.answerAsync(ctx.message, ctx.role);
        if ((g.kind === "guide" && g.link) || g.kind === "clarify") return { ...g, via: "get_screen_guide", text: (args.reason === "write_action" ? "I can't change anything for you, but here is where to do it.\n" : "") + g.text };
      }
      return refuse(args.reason);
    },
  },
};

// Check the router's pick: known tool, valid arguments, role allowed. Anything else becomes a refusal.
function pick(choice, role) {
  const tool = choice && TOOLS[choice.tool];
  if (!tool) return { name: "refuse", args: { reason: "out_of_scope" } };
  if ((cfg.ROLE_RANK[role] || 0) < cfg.ROLE_RANK[tool.minRole]) return { name: "refuse", args: { reason: "not_allowed" } };
  const args = tool.args(choice.args && typeof choice.args === "object" ? choice.args : {});
  return args ? { name: choice.tool, args } : { name: "refuse", args: { reason: "out_of_scope" } };
}
const run = (name, session, args, ctx) => TOOLS[name].run(session, args, ctx);

module.exports = { pick, run, refuse, TOOLS };
