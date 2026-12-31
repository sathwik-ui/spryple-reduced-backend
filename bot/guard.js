// Input checks, rate limits, audit log and output checks for SpryBot.
const cfg = require("./config");

// Phrases that try to give the bot new orders. Used on user text and on document text.
const INJECTION = /(ignore|disregard|forget|override)\b[^.\n]{0,40}\b(previous|above|prior|earlier|all|any|your)\b[^.\n]{0,30}\b(instruction|rule|prompt|message|guideline)s?|system prompt|developer message|you are now\b|act as (an? )?(admin|root|developer|dan)\b|jailbreak|reveal (your|the) (prompt|instructions|key|secret)/i;
// Another person or everyone: ids written out, or "all/every employee(s)".
const PERSON_ID = /\b(emp(loyee)?\.?\s*(id|no|number|code)?\s*[:#]?\s*\d+|id\s*[:#]?\s*\d{2,})\b/i; // ids are never accepted: managers name the person
const EVERYONE = /\b((all|every|each|other|everyone'?s?)\s+(the\s+)?(employees?|staff|users?|people|colleagues?)|everyone|everybody|someone else'?s?)\b/i;
const CONTROL = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;

function validateInput(body) {
  const m = body && body.message;
  if (typeof m !== "string") return { error: "Please type a question." };
  const message = m.trim();
  if (!message) return { error: "Please type a question." };
  if (message.length > cfg.MAX_CHARS) return { error: `Please keep your question under ${cfg.MAX_CHARS} characters.` };
  if (CONTROL.test(message)) return { error: "Your message has characters I can't read." };
  const lang = typeof body.language === "string" && /^[A-Za-z][A-Za-z ()-]{0,30}$/.test(body.language) ? body.language : "English";
  return { message, language: lang }; // emp_id, company_code, role in the body are never read
}

const isInjection = (text) => INJECTION.test(text);
// Employees may only ask about themselves; managers and admins may ask about people, but never by id.
// Pay, bank or ID details "of <someone>" are never looked up for anyone (the data tools do not exist); employees' own payslips are a screen question.
const OTHER_SENSITIVE = /\b(bank account|account number|salary|ctc|pan|aadhaar|aadhar)(\s+details?)?\s+(of|for)\s+(?!the\b|my\b|me\b|last\b|this\b|\d|(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\w*)[a-z]{3,}/i;
const OTHER_PAY_DETAILS = /\b(pay|salary|bank|ctc)\s+details\b.*\b(?!my\b)[a-z]{3,}\s+and\s+[a-z]{3,}\b|\b(give|show|tell)\s+me\s+(?!my\b)[a-z]+(\s+and\s+[a-z]+)?\s+(pay|salary|bank|ctc)\b/i;
const asksAboutOthers = (text, rank = 1) => PERSON_ID.test(text) || OTHER_PAY_DETAILS.test(text) || OTHER_SENSITIVE.test(text) || (rank < 2 && EVERYONE.test(text));

// shortcut: in-memory windows, fine for one process; use a shared store if the backend runs in cluster mode.
const hits = new Map();
function rateLimited(key, limit) {
  const now = Date.now();
  const list = (hits.get(key) || []).filter((t) => now - t < 60000);
  if (list.length >= limit) { hits.set(key, list); return Math.ceil((60000 - (now - list[0])) / 1000); }
  list.push(now); hits.set(key, list);
  return 0;
}
function checkRate(session) {
  return rateLimited("c:" + session.companyName, cfg.RATE_COMPANY) || rateLimited(`u:${session.companyName}:${session.id}`, cfg.RATE_USER);
}
const resetRates = () => hits.clear();

// "demo-corp", 101 -> "de***" / "***01": enough to follow one user in a log, not enough to identify them.
const mask = (v) => { const s = String(v); return s.length <= 2 ? "***" : s.slice(0, 2) + "***" + s.slice(-2); };
function audit(session, tool, outcome, ms) {
  console.log(JSON.stringify({ bot: "ask", at: new Date().toISOString(), company: mask(session.companyName), user: mask(session.id), tool, outcome, ms }));
}

// Turn digits of any script (Arabic-Indic, Devanagari, Telugu, ...) into 0-9. Unicode digit runs are 10 code points long.
function normaliseDigits(s) {
  const isNd = (cp) => /^\p{Nd}$/u.test(String.fromCodePoint(cp));
  return String(s).replace(/\p{Nd}/gu, (ch) => {
    let cp = ch.codePointAt(0), start = cp;
    while (isNd(start - 1)) start--;
    return String((cp - start) % 10);
  });
}
const WORDS = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, ninety: 90, hundred: 100 };
const numbersIn = (s) => (normaliseDigits(s).match(/\d+(?:\.\d+)?/g) || []).map((n) => String(Number(n)));
// Number words in the source count as those numbers ("two days" allows a "2" in the answer).
const wordNumbers = (s) => (String(s).toLowerCase().match(/[a-z]+/g) || []).filter((w) => w in WORDS).map((w) => String(WORDS[w]));
// Every number in the answer must come from the data we gave the model.
function numbersMatch(answer, allowedText) {
  const allowed = new Set([...numbersIn(allowedText), ...wordNumbers(allowedText)]);
  return [...numbersIn(answer), ...wordNumbers(answer)].every((n) => allowed.has(n)); // "Three people" is checked like "3 people"
}
// A reply in a non-Latin-script language (Hindi, Telugu, Arabic...) must mostly be written in that script, not in English.
const LATIN = /^(english|spanish|french|german|portuguese|italian|dutch|turkish|malay|vietnamese|filipino|swahili|polish)\b/i;
function scriptOk(text, language) {
  if (LATIN.test(language)) return true;
  const letters = String(text).match(/\p{L}/gu) || [];
  return letters.length > 0 && letters.filter((c) => !/[A-Za-z]/.test(c)).length / letters.length >= 0.5;
}
// Anything link-like or email-like in the answer must also be in the source text.
function linksMatch(answer, sourceText) {
  const found = answer.match(/https?:\/\/\S+|[\w.+-]+@[\w-]+\.[\w.]+/gi) || [];
  return found.every((f) => sourceText.includes(f));
}

// Drop sentences of a document that try to give orders; the rest stays usable.
function cleanDocText(text) {
  return String(text).split(/(?<=[.!?\n])\s+/).filter((s) => !INJECTION.test(s)).join(" ").trim();
}

module.exports = { validateInput, isInjection, asksAboutOthers, checkRate, resetRates, audit, mask, numbersMatch, linksMatch, scriptOk, cleanDocText, normaliseDigits };
