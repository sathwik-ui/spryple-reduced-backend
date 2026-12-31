// SpryBot settings. Read from env on every access so tests can change them.
const env = process.env;
const num = (v, d) => (Number.isFinite(Number(v)) && Number(v) > 0 ? Number(v) : d);

module.exports = {
  get JWT_SECRET() { return require("../jwtSecret"); },
  ROLE_RANK: { Employee: 1, Manager: 2, Admin: 3, SuperAdmin: 4 },
  get MOCK() { return env.BOT_MOCK === "1"; }, // sample data instead of the company database
  get LLM() { return env.BOT_LLM || (env.GROQ_API_KEY ? "groq" : "stub"); }, // groq | stub (keyword router, no AI)
  get GROQ_KEY() { return env.GROQ_API_KEY; }, // env only, never in a file
  get ROUTER_MODEL() { return env.BOT_ROUTER_MODEL || env.BOT_MODEL || "openai/gpt-oss-120b"; }, // picks the tool; may be a smaller, faster model
  get MODEL() { return env.BOT_MODEL || "openai/gpt-oss-120b"; },
  get MENU_VERSION() { return env.BOT_MENU_VERSION || "main"; },
  get ACTIONS() { return env.BOT_ACTIONS === "1" && env.BOT_MOCK === "1"; }, // confirmed actions: sample data only
  get DATA_DIR() { return env.BOT_DATA_DIR || require("path").join(__dirname, "data-store"); }, // usage, feedback, settings (never committed)
  get KB_DIR() { return env.BOT_KB_DIR || require("path").join(__dirname, "kb", "store"); },
  get MAX_CHARS() { return num(env.BOT_MAX_CHARS, 500); },
  get RATE_USER() { return num(env.BOT_RATE_USER, 10); }, // requests per minute per user
  get RATE_COMPANY() { return num(env.BOT_RATE_COMPANY, 100); }, // requests per minute per company
};
