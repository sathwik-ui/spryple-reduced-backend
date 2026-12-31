// Row shapes seen on QA (names and ids invented): the live queries must read them correctly.
const nodeTest = require("node:test");
const assert = require("node:assert");
process.env.BOT_MOCK = "1";
const data = require("../bot/data");

nodeTest("getemployeeinformation: result is a JSON array with one object holding roles", () => {
  const result = JSON.stringify([{ id: 1, empid: "E1", roles: [{ role_id: 3, role_name: "Employee", employee_id: 1 }], firstname: "X" }]);
  assert.deepStrictEqual(data.rolesFromResult(result), ["Employee"]);
  assert.deepStrictEqual(data.rolesFromResult(JSON.stringify({ roles: [{ role_name: "Manager" }] })), ["Manager"]); // a bare object still works
  assert.deepStrictEqual(data.rolesFromResult("[]"), []);
});

nodeTest("get_employee_leave_balance: the balances are the result set that has leavename (set 0 is a policy id)", () => {
  const sets = [[{ vpolicy_id: null }], [{ id: 3, leavename: "Sick Leave", display_name: "SL", leave_balance: "32.00", total: "32.00", used: "0.00" }], { affectedRows: 0 }];
  assert.strictEqual(data.leaveRowsFrom(sets)[0].leavename, "Sick Leave");
  assert.deepStrictEqual(data.leaveRowsFrom([[{ vpolicy_id: 1 }], []]), []);
});

nodeTest("get_attendance_employees_count_by_date: WFO/WFH/Absents/On_duty/Weekoffs columns", () => {
  assert.deepStrictEqual(data.countsFrom({ WFO: 3, WFH: 2, Absents: 1, On_duty: 1, Weekoffs: 5 }), { total: 12, office: 4, wfh: 2, absent: 1, weekoff: 5 });
});

nodeTest("role mapping: company-wide only for super admin / admin / HR admin; finance and sales admins are employees unless managers", () => {
  assert.strictEqual(data.pickRole(["Finance Admin"]), "Employee");
  assert.strictEqual(data.pickRole(["Sales Admin", "Sales Executive"]), "Employee");
  assert.strictEqual(data.pickRole(["Finance Admin", "Manager"]), "Manager");
  assert.strictEqual(data.pickRole(["HR Admin"]), "Admin");
  assert.strictEqual(data.pickRole(["Admin", "Employee"]), "Admin");
  assert.strictEqual(data.pickRole(["SuperAdmin"]), "SuperAdmin");
  assert.strictEqual(data.pickRole(["Receptionist"]), "Employee");
  assert.strictEqual(data.pickRole([]), null);
});
