// Builds bot/catalogue.json: every routed screen of the Angular app with its menu path, role, field labels and buttons.
// Run from the backend folder after the frontend changes:  node scripts/build-catalogue.js [path-to-LM]
// Sources: the *-routing.module.ts files (routes), each screen's .html (title, mat-labels, buttons), the screensmaster seed
// (real menu names and roles where the seed has the route), screen-reduction-wip merged-screens.ts (reduced menu).
const fs = require("fs"), path = require("path"), cp = require("child_process");
const LM = path.resolve(process.argv[2] || path.join(__dirname, "..", "..", "LM"));
const APP = path.join(LM, "src", "app");
const PREFIX = { Admin: "admin", Attendance: "attendance", Payroll: "payroll", Reports: "reports", LeaveManagement: "leaves", Asset: "assets", ems: "ems", Reimbursement: "reimbursement", Crm: "crm", Claims: "claims", timesheet: "timesheet", learning: "learning" };
const MODULE_NAME = { admin: "Admin", attendance: "Attendance Management", payroll: "Payroll Management", reports: "Reports", leaves: "Leave Management", assets: "Asset Management", ems: "Employee Management", reimbursement: "Reimbursement", crm: "CRM", claims: "Claims Management", timesheet: "Timesheet Management", learning: "Learning Management" };
const human = (p) => p.split("/").pop().replace(/[-_]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").replace(/(summary|detail|detailed|current day|daily|monthly)(report)/gi, "$1 $2").replace(/\s+/g, " ").trim().replace(/(^|\s)([a-z])/g, (m, a, c) => a + c.toUpperCase());
const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "").split("\n").filter((l) => !/^\s*\/\//.test(l)).map((l) => l.replace(/\/\/.*$/, "")).join("\n");
const roleOf = (p) => (/(^|\/)(Manager|Mgr)/i.test(p) || /Manager$/.test(p) ? "Manager" : /(^|\/)(Admin|Finance|FInance|HR|hr-)/i.test(p) || /^Admin/.test(p.split("/").pop()) ? "Admin" : /(^|\/)(User|Employee|Emp|My)/i.test(p) ? "Employee" : /approv|behalf|pending/i.test(p) ? "Manager" : /master|configur|setup/i.test(p) ? "Admin" : "Any");

// real menu rows from the seed (name + route + role)
const sql = fs.readFileSync(path.join(__dirname, "..", "DB_Script", "database_script.sql"), "utf8");
const seed = {};
[...sql.match(/INSERT INTO `screensmaster` VALUES ([\s\S]*?);\r?\n/)[1].matchAll(/\((\d+),(?:NULL|\d+),'([^']*)','([^']*)',(\d+),(\d+),\d+\)/g)]
  .forEach((m) => { seed[m[3].replace(/\s/g, "").toLowerCase()] = { name: m[2], role: { 1: "Employee", 2: "Manager", 3: "Admin" }[m[5]] }; });

// reduced menu groups: read from the LM folder being built (it is the reduced-screen branch there), else from the branch
let merged = {}, dropNames = {};
try {
  const f = path.join(APP, "shared", "screen-hub", "merged-screens.ts");
  const g = fs.existsSync(f) ? fs.readFileSync(f, "utf8") : cp.execSync("git show screen-reduction-wip:LM/src/app/shared/screen-hub/merged-screens.ts", { cwd: path.join(LM, ".."), stdio: ["ignore", "pipe", "ignore"] }).toString();
  [...g.matchAll(/\{ label: '([^']+)'[^}]*?base: '([^']+)', paths: \[([^\]]*)\]/g)].forEach((m) => [...m[3].matchAll(/'([^']+)'/g)].forEach((p) => { merged[(m[2] + p[1]).replace(/\/+/g, "/").toLowerCase()] = m[1]; }));
  [...g.matchAll(/'(\/[^']+)':\s*'([^']+)'/g)].forEach((m) => { dropNames[m[1].toLowerCase()] = m[2]; }); // SCREEN_NAMES: drop-down names where two entries share a menu name
} catch (e) { console.warn("reduced menu not read:", e.message); }

function templateInfo(file, cls) {
  try {
    const ts = fs.readFileSync(file, "utf8"), t = /templateUrl:\s*['"]([^'"]+)['"]/.exec(ts);
    if (!t) return {};
    const html = fs.readFileSync(path.join(path.dirname(file), t[1]), "utf8").replace(/<!--[\s\S]*?-->/g, "");
    const clean = (s) => s.replace(/<[^>]+>/g, " ").replace(/\b[a-z]+(?:_[a-z]+)+\b/g, " ").replace(/\s+/g, " ").trim();
    const ok = (s) => s && s.length < 60 && !/[{}$]|\|/.test(s) && /[A-Za-z]{3}/.test(s) && !/^[a-z_]+$/.test(s); // lowercase words are Material icon names
    const uniq = (a) => [...new Set(a.filter(ok))];
    const title = uniq([...html.matchAll(/<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/g)].map((m) => clean(m[1])))[0];
    return {
      title,
      fields: uniq([...html.matchAll(/<mat-label[^>]*>([\s\S]*?)<\/mat-label>/g)].map((m) => clean(m[1]))).slice(0, 14),
      buttons: uniq([...html.matchAll(/<button[^>]*>([\s\S]*?)<\/button>/g)].map((m) => clean(m[1]))).slice(0, 8),
    };
  } catch (e) { return {}; }
}

const routing = fs.readdirSync(path.join(APP, "modules")).filter((d) => fs.existsSync(path.join(APP, "modules", d, d + "-routing.module.ts")) || fs.readdirSync(path.join(APP, "modules", d)).some((f) => /routing/.test(f)));
const screens = {};
Object.entries(PREFIX).forEach(([prefix, mod]) => {
  const dir = path.join(APP, "modules", mod);
  if (!fs.existsSync(dir)) return;
  fs.readdirSync(dir).filter((f) => /routing\.module\.ts$/.test(f)).forEach((f) => {
    const src = strip(fs.readFileSync(path.join(dir, f), "utf8"));
    const imp = {};
    [...src.matchAll(/import\s*\{\s*(\w+)\s*\}\s*from\s*['"]([^'"]+)['"]/g)].forEach((m) => { imp[m[1]] = m[2]; });
    [...src.matchAll(/path:\s*['"]([^'"]*)['"]\s*,\s*component:\s*(\w+)/g)].forEach((m) => {
      const p = m[1];
      if (!p || p.includes(":") || p === "**") return;
      const route = "/" + prefix + "/" + p;
      const key = route.toLowerCase();
      if (screens[key]) return;
      let file = imp[m[2]];
      file = file && (file.startsWith("src/") ? path.join(LM, file) : path.resolve(dir, file));
      const info = file && fs.existsSync(file + ".ts") ? templateInfo(file + ".ts", m[2]) : {};
      const s = seed[key.replace(/\s/g, "")];
      const roleName = s ? s.role : roleOf(p);
      screens[key] = {
        id: key.slice(1).replace(/[^a-z0-9]+/g, "_"), module: mod, moduleName: MODULE_NAME[mod], route, role: roleName,
        name: s ? s.name : human(p), title: info.title || null, seeded: !!s, merged: merged[key] || null,
        fields: info.fields || [], buttons: info.buttons || [],
      };
    });
  });
});
// Real menu labels (exported from the QA screensmaster table): the label, module and role a user sees in the menu win over the derived ones.
const MENU = fs.existsSync(path.join(__dirname, "..", "bot", "menu-labels.json")) ? JSON.parse(fs.readFileSync(path.join(__dirname, "..", "bot", "menu-labels.json"), "utf8")).screens : {};
Object.values(screens).forEach((s) => {
  const m = MENU[s.route.toLowerCase().replace(/^\/+|\/+$/g, "")];
  s.inMenu = !!m;
  if (m) { s.title = s.title || s.name; s.name = (s.merged && dropNames[s.route.toLowerCase()]) || m.name; s.role = m.role; if (m.module) s.moduleName = m.module; }
});
Object.values(screens).forEach((s) => { if (s.merged && dropNames[s.route.toLowerCase()]) s.name = dropNames[s.route.toLowerCase()]; });
// Routes the bot must not link to (their guard or component does not work when opened from a link): see bot/not-linkable.json
const NO_LINK = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "bot", "not-linkable.json"), "utf8")).routes.map((r) => r.toLowerCase());
Object.keys(screens).forEach((k) => { if (NO_LINK.includes(screens[k].route.toLowerCase())) delete screens[k]; });
const out = { generated: "from LM routing modules, templates and screensmaster seed", count: Object.keys(screens).length, screens: Object.values(screens) };
fs.writeFileSync(path.join(__dirname, "..", "bot", "catalogue.json"), JSON.stringify(out, null, 1));
const by = {}; out.screens.forEach((s) => { by[s.module] = (by[s.module] || 0) + 1; });
console.log("screens", out.count, JSON.stringify(by), "seeded", out.screens.filter((s) => s.seeded).length, "merged", out.screens.filter((s) => s.merged).length, "with fields", out.screens.filter((s) => s.fields.length).length);
