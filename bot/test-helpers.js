// Tests call the real router over HTTP with sample data and no model.
process.env.BOT_MOCK = "1";
process.env.BOT_LLM = "stub";
const axios = require("axios");
const jwt = require("jsonwebtoken");
const cfg = require("./config");
const guard = require("./guard");

async function start() {
  const server = require("./dev-server").listen(0);
  await new Promise((r) => server.once("listening", r));
  const base = `http://127.0.0.1:${server.address().port}/botApi`;
  const post = (path, body, token) => axios.post(base + path, body, { headers: token ? { Authorization: token } : {}, validateStatus: () => true });
  return { server, post };
}
const token = (id, companyName, extra = {}) => jwt.sign({ id, email: "x@y.z", ...(companyName ? { companyName } : {}), ...extra }, cfg.JWT_SECRET, { expiresIn: "1h" });
module.exports = { start, token, guard, cfg };
