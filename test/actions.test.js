process.env.BOT_ACTIONS = "1";
const nodeTest = require("node:test");
const assert = require("node:assert");
const { start, token, guard } = require("../bot/test-helpers");

const ready = start().then((x) => { x.server.unref(); return x; });
const test = (name, fn) => nodeTest(name, async () => { guard.resetRates(); return fn(); });
const post = async (p, b, t) => (await ready).post(p, b, t);
const asha = () => token(101, "democorp"), ravi = () => token(102, "democorp");

test("apply leave: asking only prepares; nothing changes until the user confirms; one use", async () => {
  const a = await post("/ask", { message: "apply sick leave for tomorrow" }, asha());
  assert.match(a.data.answer, /Nothing is changed until you confirm/);
  assert.ok(a.data.confirm);
  assert.match((await post("/ask", { message: "sick leave balance" }, asha())).data.answer, /4\.5 left/); // unchanged
  assert.strictEqual((await post("/confirm", { id: a.data.confirm, ok: true }, ravi())).status, 404); // not another user's
  const done = await post("/confirm", { id: a.data.confirm, ok: true }, asha());
  assert.match(done.data.answer, /Sick Leave left: 3\.5/);
  assert.match((await post("/ask", { message: "sick leave balance" }, asha())).data.answer, /3\.5 left/);
  assert.strictEqual((await post("/confirm", { id: a.data.confirm, ok: true }, asha())).status, 404); // single use
});

test("cancel changes nothing; questions about applying are guides, not actions; no balance means no prompt", async () => {
  const a = await post("/ask", { message: "take casual leave on tomorrow" }, asha());
  assert.match((await post("/confirm", { id: a.data.confirm, ok: false }, asha())).data.answer, /haven't changed/);
  assert.match((await post("/ask", { message: "casual leave balance" }, asha())).data.answer, /7 left/);
  const q = await post("/ask", { message: "how do I apply for leave tomorrow" }, asha());
  assert.ok(!q.data.confirm);
  const past = await post("/ask", { message: "apply casual leave for 2020-01-01" }, asha());
  assert.match(past.data.answer, /already passed/);
  assert.ok(!past.data.confirm);
});
