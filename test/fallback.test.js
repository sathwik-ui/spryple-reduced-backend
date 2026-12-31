// When the model call fails (here: a bad key, so Groq answers 401), the keyword router still answers.
const test = require("node:test"), assert = require("node:assert");
process.env.BOT_MOCK = "1"; process.env.BOT_LLM = "groq"; process.env.GROQ_API_KEY = "invalid-key-for-test"; process.env.BOT_RATE_USER = "1000";
const bot = require("../bot-server");
test("model down: leave balance still answered by the keyword router", async () => {
  const r = await bot.ask({ id: "101", companyName: "democorp" }, { message: "How many leaves do I have left?", language: "English" });
  assert.strictEqual(r.code, 200);
  assert.match(r.body.answer, /Casual Leave: 7 left/);
});
