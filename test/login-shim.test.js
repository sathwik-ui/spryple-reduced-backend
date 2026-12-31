const { test } = require("node:test");
const assert = require("node:assert");
const jwt = require("jsonwebtoken");
process.env.BOT_MOCK = "1";
const cfg = require("../bot/config");
const { enrichLoginResponse } = require("../bot/login-shim");

const bareToken = jwt.sign({ id: 1, email: "a@x.test" }, cfg.JWT_SECRET, { expiresIn: "24h" }); // no companyName, like 7375's real login

test("a successful login with no companyName claim gets the request's company added", () => {
  const out = enrichLoginResponse("commonqa", { status: true, token: bareToken, result: { id: 1 } });
  const claims = jwt.verify(out.token, cfg.JWT_SECRET);
  assert.strictEqual(claims.companyName, "commonqa");
  assert.strictEqual(claims.id, 1);
  assert.strictEqual(out.result.id, 1); // the rest of the response is untouched
});

test("a failed login is returned unchanged", () => {
  const body = { status: false, message: "Invalid userName or password" };
  assert.strictEqual(enrichLoginResponse("commonqa", body), body);
});

test("a token this process cannot verify is left alone", () => {
  const forged = jwt.sign({ id: 1, email: "a@x.test" }, "not-the-real-secret");
  const out = enrichLoginResponse("commonqa", { status: true, token: forged });
  assert.strictEqual(out.token, forged);
});

test("a token that already carries a companyName is never overwritten", () => {
  const withCompany = jwt.sign({ id: 1, email: "a@x.test", companyName: "already" }, cfg.JWT_SECRET);
  const out = enrichLoginResponse("commonqa", { status: true, token: withCompany });
  assert.strictEqual(out.token, withCompany);
});

test("an unusable company name (wrong shape) is not added", () => {
  const out = enrichLoginResponse("not a valid company!!", { status: true, token: bareToken });
  assert.strictEqual(out.token, bareToken);
});

test("routes/bot.js still trusts only the token's own companyName claim, never the request body", () => {
  delete require.cache[require.resolve("../routes/bot.js")];
  const src = require("fs").readFileSync(require.resolve("../routes/bot.js"), "utf8");
  assert.ok(!/req\.body\.companyName/.test(src), "a later /botApi request's body must never supply the company");
});
