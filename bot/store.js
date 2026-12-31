// Small per-company file store for SpryBot: usage events, feedback, unanswered questions and settings.
// shortcut: JSON-lines files, fine for one backend process and modest volume; move to a table when the QA database is available.
const fs = require("fs");
const path = require("path");
const cfg = require("./config");

const safe = (c) => /^[A-Za-z0-9_-]{1,64}$/.test(c);
const file = (company, name) => { if (!safe(company)) throw new Error("bad company"); return path.join(cfg.DATA_DIR, `${company}.${name}`); };

function append(company, kind, obj) {
  fs.mkdirSync(cfg.DATA_DIR, { recursive: true });
  fs.appendFileSync(file(company, kind + ".jsonl"), JSON.stringify({ at: new Date().toISOString(), ...obj }) + "\n");
}
function read(company, kind, days = 30) {
  let text;
  try { text = fs.readFileSync(file(company, kind + ".jsonl"), "utf8"); } catch (e) { return []; }
  const since = Date.now() - days * 86400000;
  return text.split("\n").filter(Boolean).map((l) => { try { return JSON.parse(l); } catch (e) { return null; } }).filter((r) => r && Date.parse(r.at) >= since);
}
function settings(company) {
  try { return { enabled: true, ...JSON.parse(fs.readFileSync(file(company, "settings.json"), "utf8")) }; } catch (e) { return { enabled: true }; }
}
function setEnabled(company, enabled) {
  fs.mkdirSync(cfg.DATA_DIR, { recursive: true });
  fs.writeFileSync(file(company, "settings.json"), JSON.stringify({ ...settings(company), enabled: !!enabled }));
}
// Stored question text has emails and long digit runs removed.
const scrub = (t) => String(t).replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, "[email]").replace(/\d{4,}/g, "#").slice(0, 200);

module.exports = { append, read, settings, setEnabled, scrub };
