// Policy and help search: in-memory BM25 over the shared FAQ plus each company's own documents.
// Every search filters by company and role BEFORE scoring, so another company's text is never scored or returned.
const fs = require("fs");
const path = require("path");
const cfg = require("./config");
const { cleanDocText } = require("./guard");

const seed = require("./kb/seed-faq.json"); // require() so pkg bundles it
const STOP = new Set("a an the is are was be to of in on for and or my me i how do does can what where when which with at it this that your you we".split(" "));
const tokens = (s) => String(s).toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((t) => t && !STOP.has(t));
const safeCompany = (c) => /^[A-Za-z0-9_-]{1,64}$/.test(c);

const prep = (d) => { const text = cleanDocText(d.text); return { ...d, text, toks: tokens(d.title + " " + text) }; };
const seedDocs = seed.map(prep);
const stores = new Map(); // company -> docs

function companyDocs(company) {
  if (!safeCompany(company)) return [];
  if (!stores.has(company)) {
    let docs = [];
    try { docs = JSON.parse(fs.readFileSync(path.join(cfg.KB_DIR, company + ".json"), "utf8")).map(prep); } catch (e) { /* no documents yet */ }
    stores.set(company, docs);
  }
  return stores.get(company);
}

// Company HR adds a policy. Text is cleaned of order-giving sentences on the way in.
function addDocument(company, { title, text, minRole = "Employee" }) {
  if (!safeCompany(company)) throw new Error("bad company");
  if (typeof title !== "string" || typeof text !== "string" || !title.trim() || !text.trim() || text.length > 20000 || title.length > 200) throw new Error("bad document");
  if (!cfg.ROLE_RANK[minRole]) throw new Error("bad role");
  const docs = companyDocs(company);
  const raw = { id: `${company}-${Date.now()}-${docs.length}`, company, title: title.trim(), text: text.trim(), minRole };
  docs.push(prep(raw));
  fs.mkdirSync(cfg.KB_DIR, { recursive: true });
  fs.writeFileSync(path.join(cfg.KB_DIR, company + ".json"), JSON.stringify(docs.map(({ toks, ...d }) => d), null, 1));
  return raw.id;
}

const K1 = 1.4, B = 0.75, MIN_SCORE = 2.5;
function search(company, role, query, limit = 3) {
  const rank = cfg.ROLE_RANK[role] || 1;
  const pool = [...seedDocs, ...companyDocs(company)].filter((d) => (cfg.ROLE_RANK[d.minRole] || 1) <= rank);
  const q = [...new Set(tokens(query))];
  if (!q.length || !pool.length) return [];
  const avg = pool.reduce((n, d) => n + d.toks.length, 0) / pool.length;
  const df = {};
  q.forEach((t) => { df[t] = pool.filter((d) => d.toks.includes(t)).length; });
  return pool.map((d) => {
    let score = 0, matched = 0;
    q.forEach((t) => {
      const tf = d.toks.filter((x) => x === t).length;
      if (!tf) return;
      matched++;
      score += Math.log(1 + (pool.length - df[t] + 0.5) / (df[t] + 0.5)) * ((tf * (K1 + 1)) / (tf + K1 * (1 - B + (B * d.toks.length) / avg)));
    });
    return { doc: d, score, matched };
  }).filter((r) => r.score >= MIN_SCORE && r.matched >= Math.min(2, q.length)).sort((a, b) => b.score - a.score).slice(0, limit)
    .map((r) => ({ id: r.doc.id, title: r.doc.title, text: r.doc.text, company: r.doc.company }));
}

function saveDocs(company, docs) {
  fs.mkdirSync(cfg.KB_DIR, { recursive: true });
  fs.writeFileSync(path.join(cfg.KB_DIR, company + ".json"), JSON.stringify(docs.map(({ toks, ...d }) => d), null, 1));
}
const listDocuments = (company) => companyDocs(company).map((d) => ({ id: d.id, title: d.title, minRole: d.minRole, chars: d.text.length }));
function removeDocument(company, id) {
  const docs = companyDocs(company), i = docs.findIndex((d) => d.id === id);
  if (i < 0) return false;
  docs.splice(i, 1); saveDocs(company, docs);
  return true;
}
const resetStores = () => stores.clear();
module.exports = { search, addDocument, listDocuments, removeDocument, resetStores };
