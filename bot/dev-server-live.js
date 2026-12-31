// Try-out server on a real TEST database: read-only, limited to the companies and users listed in the file named by BOT_LIVE_USERS
// (a JSON array of { company, id } kept outside the repo). Needs BOT_MOCK unset. Never prints credentials or employee data.
// Run: BOT_LIVE_USERS=<file> BOT_LLM=groq node bot/dev-server-live.js
require("./readonly-guard").install();
const express = require("express");
const jwt = require("jsonwebtoken");
const fs = require("fs");
const cfg = require("./config");
const data = require("./data");

if (cfg.MOCK) throw new Error("live try-out: unset BOT_MOCK");
const wanted = JSON.parse(fs.readFileSync(process.env.BOT_LIVE_USERS, "utf8"));
const allowed = new Set(wanted.map((u) => u.company));
const users = [];
// Menu for the role, from the real menu labels (QA screensmaster export) and the app's routes: same shape as the app's moduleData.
const RID = { Employee: 1, Manager: 2, Admin: 3, SuperAdmin: 4 };
const routeCase = {};
require("./catalogue.json").screens.forEach((s) => { routeCase[s.route.toLowerCase().replace(/^\//, "")] = s.route; });
function moduleData(role, u) {
  const mods = {};
  Object.entries(require("./menu-labels.json").screens).forEach(([k, v]) => {
    if ((RID[v.role] || 1) > RID[role]) return;
    (mods[v.module || "Other"] = mods[v.module || "Other"] || []).push({ routename: routeCase[k] || "/" + k, screen_name: v.name, role_id: RID[v.role] || 1, is_new_screen: 0 });
  });
  const NAME = { 1: "Employee", 2: "Manager", 3: "Admin", 4: "SuperAdmin" };
  return Object.entries(mods).map(([modulename, menu_items], i) => ({
    id: i + 1, modulename, employee_id: u.id, companyName: u.company, iconpath: "", menu_items,
    children: [1, 2, 3, 4].filter((r) => menu_items.some((x) => x.role_id === r)).map((r) => ({ displayName: NAME[r], isOpen: false, subChildren: menu_items.filter((x) => x.role_id === r).map((x) => ({ ...x, functionalities: [] })) })),
  }));
}

const app = express();
// Everything except the bot and the try-out sign-in goes to the app's own backend (default 7375), untouched.
const upstream = new URL(process.env.BOT_UPSTREAM || "http://localhost:7375");
// The real login route only: parsed so login-shim can add the companyName a SUCCESSFUL login was
// itself accepted for (7375 has no companyName-in-token patch yet). Every other route is piped
// through raw, untouched, below.
app.post("/commonApi/emp_login", express.json(), (req, res) => {
  const body = JSON.stringify(req.body || {});
  const up = require("http").request({ hostname: upstream.hostname, port: upstream.port, path: req.url, method: "POST", headers: { ...req.headers, host: upstream.host, "content-type": "application/json", "content-length": Buffer.byteLength(body) } }, (pr) => {
    const chunks = [];
    pr.on("data", (c) => chunks.push(c));
    pr.on("end", () => {
      const raw = Buffer.concat(chunks);
      let out;
      try { out = JSON.parse(raw.toString("utf8")); } catch (e) { res.status(pr.statusCode).send(raw); return; }
      res.status(pr.statusCode).send(require("./login-shim").enrichLoginResponse(req.body && req.body.companyName, out));
    });
  });
  up.on("error", () => res.status(502).send({ status: false, message: "App backend not reachable" }));
  up.end(body);
});
app.use((req, res, next) => {
  if (/^\/(botApi|devUsers|devLogin)(\/|\?|$)/.test(req.url)) return next();
  const up = require("http").request({ hostname: upstream.hostname, port: upstream.port, path: req.url, method: req.method, headers: { ...req.headers, host: upstream.host } }, (pr) => { res.writeHead(pr.statusCode, pr.headers); pr.pipe(res); });
  up.on("error", () => { if (!res.headersSent) res.status(502).send({ status: false, message: "App backend not reachable" }); });
  req.pipe(up);
});
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "*");
  res.header("Access-Control-Allow-Methods", "*");
  return req.method === "OPTIONS" ? res.sendStatus(204) : next();
});
app.use(express.json());
app.get("/devUsers", (req, res) => res.send(users.map((u, i) => ({ key: i, label: u.label }))));
app.post("/devLogin", (req, res) => {
  const u = users[Number(req.body && req.body.key)];
  if (!u) return res.send({ status: false, message: "Unknown try-out user" });
  res.send({ status: true, token: jwt.sign({ id: u.id, email: "tryout@test.invalid", companyName: u.company }, cfg.JWT_SECRET, { expiresIn: "8h" }), result: { id: u.id, roles: [{ role_name: u.role }] }, moduleData: moduleData(u.role, u) });
});
// Only tokens for the listed test companies reach the bot.
app.use("/botApi", (req, res, next) => {
  const t = jwt.decode(req.headers.authorization || "") || {};
  return allowed.has(t.companyName) ? next() : res.status(403).send({ status: false, message: "Not a try-out company." });
});
app.use("/botApi", require("../routes/bot"));

(async () => {
  const count = {};
  for (const w of wanted) {
    const role = data.pickRole(await data.getRoles({ id: String(w.id), companyName: w.company }));
    if (!role) continue;
    count[w.company] = (count[w.company] || 0) + 1;
    users.push({ id: w.id, company: w.company, role, label: `${w.company} · ${role} (test user ${count[w.company]})` });
  }
  const port = Number(process.env.PORT) || 7422;
  app.listen(port, () => console.log(`SpryBot live try-out (read-only) on http://localhost:${port}, ${users.length} test users`));
})();
