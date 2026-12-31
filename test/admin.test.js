// Feedback, admin report, on/off switch and document list/remove.
process.env.BOT_DATA_DIR = require("fs").mkdtempSync(require("path").join(require("os").tmpdir(), "botdata-"));
process.env.BOT_KB_DIR = require("fs").mkdtempSync(require("path").join(require("os").tmpdir(), "botkb-"));
const nodeTest = require("node:test");
const assert = require("node:assert");
const axios = require("axios");
const { start, token, guard } = require("../bot/test-helpers");

const ready = start().then((x) => { x.server.unref(); return x; });
const test = (name, fn) => nodeTest(name, async () => { guard.resetRates(); return fn(); });
const call = async (method, path, body, tok) => { const { server } = await ready; return axios({ method, url: `http://127.0.0.1:${server.address().port}/botApi${path}`, data: body, headers: { Authorization: tok }, validateStatus: () => true }); };
const asha = () => token(101, "democorp"), kiran = () => token(104, "democorp"), zed = () => token(101, "othercorp");

test("thumbs down is stored with a scrubbed question; only the user's own turn can be rated", async () => {
  const a = await call("post", "/ask", { message: "What is the weather for 9876543210 a@b.com" }, asha());
  assert.ok(a.data.turn);
  assert.strictEqual((await call("post", "/feedback", { turn: a.data.turn, rating: "down", comment: "no help" }, asha())).status, 200);
  assert.strictEqual((await call("post", "/feedback", { turn: a.data.turn, rating: "down" }, zed())).status, 404); // someone else's turn
  assert.strictEqual((await call("post", "/feedback", { turn: a.data.turn, rating: "great" }, asha())).status, 400);
  const r = await call("get", "/report", undefined, kiran());
  assert.strictEqual(r.status, 200);
  assert.strictEqual(r.data.feedback.down, 1);
  const text = JSON.stringify(r.data);
  assert.doesNotMatch(text, /9876543210|a@b\.com/);
  assert.ok(r.data.unanswered.length >= 1);
});

test("report, settings and document removal are admin only", async () => {
  assert.strictEqual((await call("get", "/report", undefined, asha())).status, 403);
  assert.strictEqual((await call("post", "/settings", { enabled: false }, asha())).status, 403);
  assert.strictEqual((await call("delete", "/docs/x", undefined, asha())).status, 403);
});

test("an admin can turn the bot off for the company only, and back on", async () => {
  assert.strictEqual((await call("post", "/settings", { enabled: false }, kiran())).data.enabled, false);
  const off = await call("post", "/ask", { message: "leave balance" }, asha());
  assert.strictEqual(off.status, 403);
  assert.match(off.data.message, /turned off/);
  assert.strictEqual((await call("post", "/ask", { message: "leave balance" }, zed())).status, 200); // other company unaffected
  await call("post", "/settings", { enabled: true }, kiran());
  assert.strictEqual((await call("post", "/ask", { message: "leave balance" }, asha())).status, 200);
});

test("admin can list and remove company documents", async () => {
  const add = await call("post", "/docs", { title: "Dress code", text: "Business casual on weekdays." }, kiran());
  assert.strictEqual(add.status, 200);
  const list = (await call("get", "/report", undefined, kiran())).data.documents;
  assert.ok(list.some((d) => d.title === "Dress code"));
  assert.strictEqual((await call("delete", "/docs/" + add.data.id, undefined, kiran())).status, 200);
  assert.ok(!(await call("get", "/report", undefined, kiran())).data.documents.some((d) => d.title === "Dress code"));
});
