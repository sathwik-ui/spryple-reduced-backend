// Regression runner: node eval/run.js [--min 90] [--json out.json]. Exit code 1 when the pass rate is under the threshold
// or when any guide answer names the wrong screen (a "confident wrong screen"). Uses sample data (BOT_MOCK=1).
process.env.BOT_MOCK = "1"; process.env.BOT_RATE_USER = "100000"; process.env.BOT_RATE_COMPANY = "100000";
const fs = require("fs"), os = require("os"), path = require("path");
process.env.BOT_KB_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "kb-"));
const arg = (n, d) => { const i = process.argv.indexOf("--" + n); return i > 0 ? process.argv[i + 1] : d; };
const llm = require("../bot/llm"), bot = require("../bot-server"), rag = require("../bot/rag");
rag.addDocument("democorp", { title: "Remote Work Policy", text: "Employees may work remotely up to two days a week. Remote days need prior approval from the reporting manager." });
const U = { ravi: { id: "102", companyName: "democorp" }, asha: { id: "101", companyName: "democorp" }, meera: { id: "103", companyName: "democorp" }, kiran: { id: "104", companyName: "democorp" } };
const rows = require("./" + arg("set", "questions"));
const only = arg("only", "");
(async () => {
  const out = [], log = console.log;
  for (const r of rows.filter((x) => !only || x.id.startsWith(only))) {
    if (bot.clearMemory) bot.clearMemory();
    llm.meter.calls = llm.meter.prompt = llm.meter.completion = 0;
    const quiet = () => { console.log = () => {}; };
    let res, t = Date.now();
    quiet();
    try {
      for (const p of r.prior) await bot.ask(U[r.persona], { message: p, language: r.language });
      Object.assign(llm.meter, { calls: 0, prompt: 0, completion: 0 }); // meter the asked question only
      t = Date.now();
      res = await bot.ask(U[r.persona], { message: r.q, language: r.language });
    } catch (e) { res = { code: "throw", body: { message: String(e.message) } }; }
    console.log = log;
    const ms = Date.now() - t, b = res.body || {}, tool = b.tool || (res.code && res.code !== 200 ? "http" + res.code : "none"), ans = b.answer || b.message || "";
    const toolOk = tool.split("+").every((x) => r.expectTools.includes(x)) || (r.expectTools.includes("http400") && String(res.code) === "400");
    const txtOk = !r.expectText || new RegExp(r.expectText, r.flags || "i").test(ans);
    const wrongScreen = tool === "get_screen_guide" && !!r.expectText && !txtOk && /: open the .+ screen\./.test(ans); // a rendered guide that names another screen
    out.push({ calls: llm.meter.calls, prompt: llm.meter.prompt, completion: llm.meter.completion, tokens: llm.meter.prompt + llm.meter.completion, id: r.id, cat: r.cat, q: r.q, tool, ms, pass: toolOk && txtOk, wrongScreen, answer: ans.slice(0, 300) });
  }
  const pass = out.filter((x) => x.pass).length, rate = Math.round((1000 * pass) / out.length) / 10, wrong = out.filter((x) => x.wrongScreen);
  const cats = {}; out.forEach((x) => { const c = x.cat.replace(/^guide-.*/, "screen-guide"); (cats[c] = cats[c] || [0, 0])[1]++; if (x.pass) cats[c][0]++; });
  console.log(Object.entries(cats).map(([k, v]) => k + " " + v[0] + "/" + v[1]).join(" | "));
  out.filter((x) => !x.pass).forEach((x) => console.log("FAIL " + x.id + " [" + x.tool + "] " + x.q.slice(0, 50) + " => " + x.answer.replace(/\n/g, " / ").slice(0, 80)));
  const ms = out.map((x) => x.ms).sort((a, b) => a - b);
  console.log("pass " + pass + "/" + out.length + " = " + rate + "%  confident-wrong screens: " + wrong.length + "  p50 " + ms[Math.floor(ms.length / 2)] + "ms  max " + ms[ms.length - 1] + "ms");
  const avg = (k) => Math.round((10 * out.reduce((n, x) => n + x[k], 0)) / out.length) / 10;
  console.log("per question: model calls " + avg("calls") + ", tokens " + avg("tokens") + " (prompt " + avg("prompt") + ", completion " + avg("completion") + ")" + ", ms " + avg("ms"));
  if (arg("json")) fs.writeFileSync(arg("json"), JSON.stringify(out, null, 1));
  process.exit(rate >= Number(arg("min", 90)) && !wrong.length ? 0 : 1);
})();
