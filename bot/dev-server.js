// Stand-alone sample server for trying SpryBot with no database and no cron jobs:
//   BOT_MOCK=1 node bot/dev-server.js        (port 7421, or PORT)
// POST /commonApi/emp_login {email, companyName} signs a token for a sample person, like the real login does.
process.env.BOT_MOCK = "1";
const express = require("express");
const jwt = require("jsonwebtoken");
const cfg = require("./config");
const { USERS } = require("./data");

const app = express();
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "*");
  res.header("Access-Control-Allow-Methods", "*");
  return req.method === "OPTIONS" ? res.sendStatus(204) : next();
});
app.use(express.json());
app.post("/commonApi/emp_login", (req, res) => {
  const { email, companyName } = req.body || {};
  const [name] = String(email || "").split("@");
  const hit = Object.entries(USERS).find(([k, u]) => k.startsWith(`${companyName}:`) && u.name.toLowerCase() === name.toLowerCase());
  if (!hit) return res.send({ status: false, message: "Invalid userName or password" });
  const id = Number(hit[0].split(":")[1]);
  res.send({ status: true, token: jwt.sign({ id, email, companyName }, cfg.JWT_SECRET, { expiresIn: "24h" }), result: { id, roles: hit[1].roles.map((r) => ({ role_name: r })) } });
});
app.get("/admin", (req, res) => res.sendFile(require("path").join(__dirname, "admin.html"))); // sample admin page
app.use("/botApi", require("../routes/bot"));

const port = Number(process.env.PORT) || 7421;
if (require.main === module) app.listen(port, () => console.log(`SpryBot sample server on http://localhost:${port}`));
module.exports = app;
