// POST /botApi/ask   { message, language? }   -> { status, answer, tool, sources }
// POST /botApi/feedback { turn, rating: "up"|"down", comment? }; GET /botApi/report, POST /botApi/settings { enabled }, DELETE /botApi/docs/:id (admin only)
// POST /botApi/docs  { title, text, minRole? } -> admin adds a policy document for their own company
// Who is asking comes only from the signed token (id, email, companyName); the body is never trusted for identity.
const express = require("express");
const jwt = require("jsonwebtoken");
const cfg = require("../bot/config");
const bot = require("../bot-server");

const router = express.Router();
const json = express.json({ limit: "20kb" });
router.use((req, res, next) => (req.body === undefined ? json(req, res, next) : next())); // server.js has already read the body

function verifyBotToken(req, res, next) {
  const header = req.headers.authorization || "";
  if (!header) return res.status(403).send({ status: false, message: "Token is required" });
  jwt.verify(header.replace(/^Bearer\s+/i, ""), cfg.JWT_SECRET, (err, claims) => {
    if (err) return res.status(401).send({ status: false, message: "In-valid Token" });
    // Tokens made before this feature carry no company: sign in again.
    if (!claims.companyName || !/^[A-Za-z0-9_-]{1,64}$/.test(String(claims.companyName)) || !/^\d{1,12}$/.test(String(claims.id))) {
      return res.status(401).send({ status: false, relogin: true, message: "Please sign in again to use SpryBot." });
    }
    req.botSession = { id: String(claims.id), companyName: String(claims.companyName) };
    next();
  });
}

router.post("/ask", verifyBotToken, async (req, res) => {
  const out = await bot.ask(req.botSession, req.body);
  res.status(out.code).send(out.body);
});
router.post("/docs", verifyBotToken, async (req, res) => {
  const out = await bot.addDoc(req.botSession, req.body || {});
  res.status(out.code).send(out.body);
});

router.post("/confirm", verifyBotToken, async (req, res) => {
  const out = await bot.confirm(req.botSession, req.body || {});
  res.status(out.code).send(out.body);
});
router.post("/feedback", verifyBotToken, async (req, res) => {
  const out = await bot.feedback(req.botSession, req.body || {});
  res.status(out.code).send(out.body);
});
router.get("/report", verifyBotToken, async (req, res) => {
  const out = await bot.report(req.botSession);
  res.status(out.code).send(out.body);
});
router.post("/settings", verifyBotToken, async (req, res) => {
  const out = await bot.setEnabled(req.botSession, req.body || {});
  res.status(out.code).send(out.body);
});
router.delete("/docs/:id", verifyBotToken, async (req, res) => {
  const out = await bot.removeDoc(req.botSession, req.params.id);
  res.status(out.code).send(out.body);
});

module.exports = router;
