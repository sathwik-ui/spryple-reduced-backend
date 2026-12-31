// Keeps the screen guide honest: every screen it names must exist in the menu seed and the Angular routes.
const { test } = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
process.env.BOT_MOCK = "1";
const guide = require("../bot/guide");
const ROLE_ID = { Employee: 1, Manager: 2, Admin: 3 };

// screensmaster rows from the seed script: id, name, route, moduleid, parentrole
const sql = fs.readFileSync(path.join(__dirname, "../DB_Script/database_script.sql"), "utf8");
const seed = [...sql.match(/INSERT INTO `screensmaster` VALUES ([\s\S]*?);\r?\n/)[1].matchAll(/\((\d+),(?:NULL|\d+),'([^']*)','([^']*)',(\d+),(\d+),\d+\)/g)]
  .map((m) => ({ name: m[1 + 1 - 1] && m[2], route: m[3].replace(/\s/g, ""), module: Number(m[4]), role: Number(m[5]) }));
const MODULE_ID = { ems: 1, leave: 2, attendance: 4, payroll: 5, exit: 11 };
const MODULE_NAME = { 1: "Employee Management", 2: "Leave Management", 4: "Attendance Management", 5: "Payroll Management", 11: "Exit Management" };

// Angular routing files, found by looking for the path strings
const appDir = path.join(__dirname, "../../LM/src/app");
const angular = fs.existsSync(appDir);
function routingText(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? [routingText(p)] : /routing.*\.ts$/.test(e.name) ? [fs.readFileSync(p, "utf8")] : [];
  }).join("\n");
}

test("seed script was parsed", () => assert.ok(seed.length > 50));

test("every guide screen matches a screensmaster row (name, route, module, role)", () => {
  const { modules, screens } = guide.menu("main");
  Object.entries(screens).forEach(([id, s]) => {
    const row = seed.find((r) => r.route === s.route && r.name === s.name);
    assert.ok(row, `${id}: '${s.name}' ${s.route} is not in the screensmaster seed`);
    assert.strictEqual(row.role, ROLE_ID[s.role], `${id}: role`);
    assert.strictEqual(row.module, MODULE_ID[s.module], `${id}: module`);
    assert.strictEqual(modules[s.module], MODULE_NAME[row.module], `${id}: module label`);
  });
});

test("every guide route exists in the Angular routing files", { skip: !angular && "frontend not next to the backend" }, () => {
  const text = routingText(appDir);
  Object.entries(guide.menu("main").screens).forEach(([id, s]) => {
    const [top, last] = [s.route.split("/")[1], s.route.split("/").pop()];
    assert.match(text, new RegExp(`path:\\s*['"]${top}['"]`), `${id}: top route ${top}`);
    assert.match(text, new RegExp(`path:\\s*['"]${last}['"]`), `${id}: route ${last}`);
  });
});

test("every task points at a known screen and the screen's role is not above the task's role", () => {
  const { screens } = guide.menu("main");
  guide.data.tasks.forEach((t) => Object.entries(t.roles).forEach(([role, e]) => {
    assert.ok(screens[e.screen], `${t.id}: unknown screen ${e.screen}`);
    assert.strictEqual(screens[e.screen].role, role, `${t.id}: role`);
  }));
  const reduced = guide.menu("reduced");
  Object.keys(guide.data.menus.reduced.screens).forEach((id) => assert.ok(reduced.screens[id], `reduced menu: unknown screen ${id}`));
});

test("the guide names the screen for the user's role", () => {
  const emp = guide.render("apply_leave", "Employee");
  assert.match(emp.text, /Click \*\*Leave Management\*\*/);
  assert.match(emp.text, /Click \*\*Leave Request\*\*/);
  assert.match(guide.render("apply_leave", "Manager").text, /Leave Request/); // a manager is also an employee
  const no = guide.render("approve_attendance", "Employee");
  assert.strictEqual(no.ok, false);
  assert.match(no.text, /not available for your role/);
  assert.match(guide.render("approve_attendance", "Manager").text, /Pending Approvals/);
  assert.match(guide.render("add_holiday", "Admin").text, /Holidays/);
});

test("the reduced menu uses the merged label and the title-bar drop-down", () => {
  const g = guide.render("apply_leave", "Employee", "reduced");
  assert.match(g.text, /Click \*\*Leave Requests\*\*/);
  assert.match(g.text, /drop-down to switch to \*\*Leave Request\*\*/);
});

// The reduced menu must follow the app's merged-screens.ts (same file the title-bar drop-down reads)
const mergedFile = path.join(appDir, "shared/screen-hub/merged-screens.ts");
test("reduced guide labels and routes match merged-screens.ts and the catalogue", { skip: !fs.existsSync(mergedFile) && "reduced-screen app not next to the backend" }, () => {
  const src = fs.readFileSync(mergedFile, "utf8");
  const labels = new Set([...src.matchAll(/label: '([^']+)'/g)].map((m) => m[1]));
  const cat = {};
  require("../bot/catalogue.json").screens.forEach((s) => { cat[s.route.toLowerCase()] = s; });
  Object.entries(guide.menu("reduced").screens).forEach(([id, s]) => {
    const c = cat[s.route.toLowerCase()];
    assert.ok(c, `${id}: ${s.route} is not a routed screen`);
    assert.strictEqual(s.menu || null, c.merged || null, `${id}: merged label`);
    if (s.menu) assert.ok(labels.has(s.menu), `${id}: ${s.menu} is not a merged-screens label`);
  });
  assert.strictEqual(require("../bot/catalogue.json").screens.filter((s) => s.merged).length, [...src.matchAll(/paths: \[([^\]]*)\]/g)].reduce((n, m) => n + [...m[1].matchAll(/'/g)].length / 2, 0), "every merged path is in the catalogue");
});
