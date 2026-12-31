// Where the bot's facts come from. Mock mode serves sample people; live mode calls the same stored procedures the screens use.
// Every function takes the identity from the verified token (session), never from the request body.
const cfg = require("./config");

// ---------- sample data (BOT_MOCK=1) ----------
const USERS = {
  "democorp:101": { name: "Asha", roles: ["Employee"] },
  "democorp:102": { name: "Ravi", roles: ["Employee"] },
  "democorp:103": { name: "Meera", roles: ["Manager"] },
  "democorp:104": { name: "Kiran", roles: ["Admin"] },
  "othercorp:101": { name: "Zed", roles: ["Employee"] },
  "othercorp:102": { name: "Priya", roles: ["Manager"] },
};
// Rows have the shape of get_employee_leave_balance: leavename, leave_balance, total, used.
const LEAVES = {
  "democorp:101": [
    { leavename: "Casual Leave", display_name: "CL", leave_balance: 7, total: 12, used: 5 },
    { leavename: "Sick Leave", display_name: "SL", leave_balance: 4.5, total: 6, used: 1.5 },
    { leavename: "Earned Leave", display_name: "EL", leave_balance: 15, total: 18, used: 3 },
  ],
  "democorp:102": [{ leavename: "Casual Leave", display_name: "CL", leave_balance: 2, total: 12, used: 10 }],
  "othercorp:101": [{ leavename: "Casual Leave", display_name: "CL", leave_balance: 99, total: 100, used: 1 }],
};
// Rows have the shape of employee_attendance: attendancedate, status, workedhours.
function sampleAttendance(key, from, to) {
  if (!USERS[key] || key === "democorp:104") return [];
  const rows = [];
  for (let d = new Date(from); d <= to; d.setUTCDate(d.getUTCDate() + 1)) {
    const wd = d.getUTCDay();
    if (wd === 0 || wd === 6 || d > new Date()) continue;
    const late = d.getUTCDate() % 7 === 0;
    rows.push({ attendancedate: d.toISOString().slice(0, 10), status: late ? "Late" : "Present", workedhours: late ? "08:05:00" : "09:00:00" });
  }
  return rows;
}

// Who reports to whom, and what each person is doing today (sample).
const REPORTEES = { "democorp:103": ["101", "102"], "othercorp:102": ["101"] };
const TODAY = { "democorp:101": "office", "democorp:102": "leave", "democorp:103": "wfh", "democorp:104": "office", "othercorp:101": "office", "othercorp:102": "office" };

const DEPT = { "democorp:101": "Engineering", "democorp:102": "Engineering", "democorp:103": "Engineering", "democorp:104": "HR", "othercorp:101": "Sales", "othercorp:102": "Sales" };
const LATE = new Set(["democorp:101"]); // came late today (sample)

const key = (s) => `${s.companyName}:${s.id}`;

async function getRoles(session) {
  if (cfg.MOCK) return (USERS[key(session)] || { roles: [] }).roles;
  // live: the same employee record the login screen shows (verified on QA: `result` is a JSON array holding one object).
  const common = require("../common-server");
  const res = await common.executeStoredProcedure({ companyName: session.companyName }, "getemployeeinformation", [Number(session.id)], "GET");
  return rolesFromResult(res[0][0].result);
}
function rolesFromResult(result) {
  const info = [].concat(JSON.parse(result))[0] || {};
  return (info.roles || []).map((r) => r.role_name);
}

// Same mapping the chatbot used in the browser: highest of SuperAdmin > Admin > Manager > Employee.
function pickRole(roleNames) {
  const names = roleNames.map((r) => String(r).trim().toLowerCase());
  // Company-wide views (headcount, who is late) are for the HR-type admins only. "Finance Admin", "Sales Admin" and the like are
  // not company-wide here: they fall through to Manager (their reportees) or Employee. Decision logged for the owner to confirm.
  if (names.some((r) => /^super\s*admin$/.test(r))) return "SuperAdmin";
  if (names.some((r) => /^(admin|hr\s*admin)$/.test(r))) return "Admin";
  if (names.some((r) => r.includes("manager"))) return "Manager";
  return names.length ? "Employee" : null; // any other role (executive, receptionist, finance admin...) is still an employee of the company: own data only
}

async function getLeaveRows(session) {
  if (cfg.MOCK) return LEAVES[key(session)] || [];
  const common = require("../common-server");
  const res = await common.executeStoredProcedure({ companyName: session.companyName }, "get_employee_leave_balance", [Number(session.id)], "GET");
  return leaveRowsFrom(res);
}
// QA returns several result sets; the balances are the one whose rows have leavename.
function leaveRowsFrom(sets) {
  return (Array.isArray(sets) ? sets : []).find((s) => Array.isArray(s) && s[0] && s[0].leavename !== undefined) || [];
}

// month: "current" | "previous". Returns { label, from, to } in UTC dates.
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const monthIndex = (v) => MONTHS.indexOf(String(v).toLowerCase().slice(0, 3));
const validMonth = (v) => v === "current" || v === "previous" || (typeof v === "string" && /^[A-Za-z]{3,9}$/.test(v) && monthIndex(v) >= 0);
function monthRange(month, now = new Date()) {
  let y = now.getUTCFullYear(), m = now.getUTCMonth() - (month === "previous" ? 1 : 0);
  if (month !== "current" && month !== "previous") { m = monthIndex(month); if (m > now.getUTCMonth()) y -= 1; } // a named month that has not happened yet means last year's
  const from = new Date(Date.UTC(y, m, 1)), to = new Date(Date.UTC(y, m + 1, 0));
  return { from, to, label: from.toLocaleString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }) };
}

// QA stores no status text: attendancetype 1 = office, 2 = work from home, 3 = on duty. A day is Late when the first punch is after the shift start plus its grace time (day shifts only).
const STATUS_SQL = "CASE WHEN s.shift_type = 1 AND a.firstlogintime IS NOT NULL AND TIME(a.firstlogintime) > ADDTIME(s.fromtime, IFNULL(s.graceperiod_intime, '00:00:00')) THEN 'Late' ELSE 'Present' END";
async function getAttendanceRows(session, from, to) {
  if (cfg.MOCK) return sampleAttendance(key(session), from, to);
  // live: one fixed, read-only query bound to the token's employee id. verified on QA.
  const connection = require("../config/databaseConnection");
  const conns = connection.checkExistingDBConnection(session.companyName);
  if (!conns.succes) conns[session.companyName] = await connection.getNewDBConnection(session.companyName, await connection.getDatebaseName(session.companyName));
  return new Promise((resolve, reject) =>
    conns[session.companyName].query(
      "SELECT DATE_FORMAT(a.attendancedate,'%Y-%m-%d') AS attendancedate, " + STATUS_SQL + " AS status, a.workedhours FROM employee_attendance a LEFT JOIN shiftsmaster s ON s.id = a.shiftid WHERE a.empid = ? AND a.attendancedate BETWEEN ? AND ? AND a.attendancetype IN (1,2,3) ORDER BY a.attendancedate",
      [Number(session.id), from.toISOString().slice(0, 10), to.toISOString().slice(0, 10)],
      (err, rows) => (err ? reject(new Error("attendance query failed")) : resolve(rows))
    )
  );
}

// The people who report to this manager, looked up on the server from the verified token. Never taken from the request.
async function getReportees(session) {
  if (cfg.MOCK) return (REPORTEES[key(session)] || []).map((id) => ({ id, name: USERS[`${session.companyName}:${id}`].name }));
  const common = require("../common-server");
  const res = await common.executeStoredProcedure({ companyName: session.companyName }, "get_employees_for_reporting_manager", [Number(session.id), "All"], "GET");
  return (res[0] || []).map((r) => ({ id: String(r.empid), name: String(r.empname || "").replace(/\s+/g, " ").trim() })).filter((r) => r.name);
}

function countsFrom(c) {
  const n = (k) => Number(c[k] || c[k.toLowerCase()] || 0);
  return { total: n("WFO") + n("WFH") + n("Absents") + n("On_duty") + n("Weekoffs"), office: n("WFO") + n("On_duty"), wfh: n("WFH"), absent: n("Absents"), weekoff: n("Weekoffs") };
}

// scope: array of employee ids (a manager's team) or null (whole company, admins only; the caller checks the role).
async function getTodayCounts(session, ids) {
  if (cfg.MOCK) {
    const people = Object.keys(TODAY).filter((k) => k.startsWith(session.companyName + ":") && (!ids || ids.includes(k.split(":")[1])));
    const n = (s) => people.filter((k) => TODAY[k] === s).length;
    return { total: people.length, office: n("office"), wfh: n("wfh"), absent: people.length - n("office") - n("wfh") };
  }
  const connection = require("../config/databaseConnection");
  const common = require("../common-server");
  if (!ids) {
    const r = await common.executeStoredProcedure({ companyName: session.companyName }, "get_attendance_employees_count_by_date", [new Date().toISOString().slice(0, 10)], "GET");
    return countsFrom(r[0][0]);
  }
  if (!ids.length) return { total: 0, office: 0, wfh: 0, absent: 0 };
  const rows = await query(session, "SELECT attendancetype, COUNT(*) AS c FROM employee_attendance WHERE attendancedate = CURDATE() AND empid IN (?) GROUP BY attendancetype", [ids.map(Number)]);
  const by = (t) => Number((rows.find((r) => r.attendancetype === t) || {}).c || 0);
  const off = await query(session, "SELECT COUNT(DISTINCT empid) AS c FROM employee_weekoffs WHERE empid IN (?) AND CURDATE() BETWEEN effectivefromdate AND IFNULL(effectivetodate, CURDATE()) AND DAYOFWEEK(CURDATE()) IN (IFNULL(weekoffday1,0), IFNULL(weekoffday2,0), IFNULL(weekoffday3,0))", [ids.map(Number)]);
  const weekoff = Math.min(Number(off[0].c || 0), ids.length - by(1) - by(2) - by(3)); // someone who punched in on their week off counts as present
  return { total: ids.length, office: by(1) + by(3), wfh: by(2), absent: ids.length - by(1) - by(2) - by(3) - weekoff, weekoff };
}

// Names of people on approved leave today, within the same scope.
async function getOnLeaveToday(session, ids) {
  if (cfg.MOCK) return Object.keys(TODAY).filter((k) => k.startsWith(session.companyName + ":") && TODAY[k] === "leave" && (!ids || ids.includes(k.split(":")[1]))).map((k) => USERS[k].name);
  if (ids && !ids.length) return [];
  // leavestatus 'Approved' confirmed on QA (values there: Submitted, Approved, Cancelled, Rejected).
  const rows = await query(session, "SELECT DISTINCT get_employee_name(l.empid) AS empname FROM lm_employeeleaves l WHERE l.leavestatus = 'Approved' AND CURDATE() BETWEEN DATE(l.fromdate) AND DATE(l.todate)" + (ids ? " AND l.empid IN (?)" : ""), ids ? [ids.map(Number)] : []);
  return rows.map((r) => r.empname).filter(Boolean);
}

// One person today: "leave" | "office" | "wfh" | "absent". Uses the same sources as the team lists, so answers agree.
async function getTodayStatus(session, id) {
  if (cfg.MOCK) return TODAY[`${session.companyName}:${id}`] || "absent";
  if ((await getOnLeaveToday(session, [id])).length) return "leave";
  const c = await getTodayCounts(session, [id]);
  return c.office ? "office" : c.wfh ? "wfh" : c.weekoff ? "weekoff" : "absent";
}

// Everyone in scope as [{id,name,department?}]. ids null = whole company (admins only; the caller checks). Names and departments only.
async function getRoster(session, ids) {
  if (cfg.MOCK) return Object.keys(USERS).filter((k) => k.startsWith(session.companyName + ":") && (!ids || ids.includes(k.split(":")[1]))).map((k) => ({ id: k.split(":")[1], name: USERS[k].name, department: DEPT[k] }));
  if (ids) { const team = await getReportees(session); return team.filter((p) => ids.includes(p.id)); }
  // Company-wide: active employees by department (counts only, no names). Verified on QA.
  const rows = await query(session, "SELECT IFNULL(d.deptname, 'No department') AS dept, COUNT(*) AS n FROM employee e LEFT JOIN employee_departments ed ON ed.empid = e.id AND ed.effectiveenddate IS NULL LEFT JOIN departmentsmaster d ON d.id = ed.departmentid WHERE e.status = 1 GROUP BY dept ORDER BY n DESC", []);
  const byDepartment = {};
  rows.forEach((r) => { byDepartment[r.dept] = Number(r.n); });
  return { totalOnly: rows.reduce((a, r) => a + Number(r.n), 0), byDepartment };
}
// Names of people in scope who clocked in late today.
async function getLateToday(session, ids) {
  if (cfg.MOCK) return Object.keys(USERS).filter((k) => k.startsWith(session.companyName + ":") && LATE.has(k) && (!ids || ids.includes(k.split(":")[1]))).map((k) => USERS[k].name);
  if (ids && !ids.length) return [];
  // QA has no stored 'Late' status: lateness is computed from the shift's start and grace time (see STATUS_SQL).
  const rows = await query(session, "SELECT DISTINCT get_employee_name(a.empid) AS empname FROM employee_attendance a LEFT JOIN shiftsmaster s ON s.id = a.shiftid WHERE a.attendancedate = CURDATE() AND a.attendancetype IN (1,2,3) AND " + STATUS_SQL + " = 'Late'" + (ids ? " AND a.empid IN (?)" : ""), ids ? [ids.map(Number)] : []);
  return rows.map((r) => r.empname).filter(Boolean);
}

function query(session, sql, params) {
  const connection = require("../config/databaseConnection");
  return (async () => {
    const conns = connection.checkExistingDBConnection(session.companyName);
    if (!conns.succes) conns[session.companyName] = await connection.getNewDBConnection(session.companyName, await connection.getDatebaseName(session.companyName));
    return new Promise((resolve, reject) => conns[session.companyName].query(sql, params, (err, rows) => (err ? reject(new Error("query failed")) : resolve(rows))));
  })();
}

// Sample data only: the real write path is not wired.
function applyLeaveMock(session, leavename) {
  if (!cfg.MOCK) throw new Error("actions are sample-data only");
  const r = (LEAVES[key(session)] || []).find((x) => x.leavename === leavename);
  r.leave_balance -= 1; r.used += 1;
  return r.leave_balance;
}

module.exports = { leaveRowsFrom, countsFrom, rolesFromResult, applyLeaveMock, validMonth, getRoster, getLateToday, getTodayStatus, getReportees, getTodayCounts, getOnLeaveToday, getRoles, pickRole, getLeaveRows, getAttendanceRows, monthRange, USERS };
