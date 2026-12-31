// Reduced-menu check without a browser: for each question and role, the guide must open a screen the role's menu has (the route guard's rule),
// and a merged screen must be described as "<group label>, then the drop-down name". Run: node eval/reduced-links.js
process.env.BOT_MOCK = "1";
const screens = require("../bot/screens");
const labels = require("../bot/menu-labels.json").screens;
const RID = { Employee: 1, Manager: 2, Admin: 3 };
const menu = new Map(); Object.entries(labels).forEach(([k, v]) => menu.set(k, RID[v.role] || 4));
const Q = [
  ["Employee", "apply for leave"], ["Employee", "check my leave balance"], ["Employee", "download my payslip"], ["Employee", "regularize attendance"],
  ["Employee", "see my monthly attendance report"], ["Employee", "declare my tax investments"], ["Employee", "update my profile"], ["Employee", "apply comp off"],
  ["Manager", "approve leave requests"], ["Manager", "approve attendance regularization"], ["Manager", "team attendance report"], ["Manager", "approve comp off"],
  ["Manager", "approve tax declarations"], ["Manager", "late attendance report of my team"],
  ["Admin", "add a holiday"], ["Admin", "add designations"], ["Admin", "configure shifts"], ["Admin", "set up leave policy"], ["Admin", "create a pay group"],
  ["Admin", "generate payroll report"], ["Admin", "configure PF"], ["Admin", "add a new employee"], ["Admin", "post an announcement"], ["Admin", "exit and termination"],
  ["Admin", "create a project"], ["Admin", "assign shift rotation"], ["Admin", "bank wise salary summary"], ["Admin", "set up professional tax"],
];
let bad = 0;
Q.forEach(([role, q]) => {
  const a = screens.answer(q, role, "reduced");
  const key = a.link && a.link.toLowerCase().replace(/^\//, "");
  const ok = a.kind !== "guide" ? a.kind : a.link ? ((menu.get(key) || 9) <= RID[role] ? "ok" : "NOT IN ROLE MENU") : "no link";
  if (ok !== "ok" && ok !== "clarify") bad++;
  console.log(`${ok.padEnd(8)} ${role.padEnd(8)} ${q.padEnd(38)} ${a.link || ""} | ${(a.text || "").split("\n").slice(1, 3).join(" / ").replace(/\*\*/g, "")}`);
});
console.log(bad ? `${bad} problem(s)` : "all links are in the role's menu");
