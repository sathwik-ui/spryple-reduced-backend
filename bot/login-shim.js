// Local-setup-only shim: 7375 (the main backend folder) does not yet carry the companyName-in-token
// patch that ai-bot-v1 added to common-server.js, so its emp_login tokens have no companyName claim
// and the bot refuses them ("please sign in again"). This adds the companyName that very login
// request was itself accepted for, by 7375's own successful authentication check - never a later
// request's company, never a failed login, never a token this process cannot verify.
// Production should use the common-server.js patch instead of this proxy shim; see verification/ai-bot/DECISIONS.md.
const jwt = require("jsonwebtoken");
const cfg = require("./config");

function enrichLoginResponse(requestCompanyName, upstreamBody) {
  if (!upstreamBody || upstreamBody.status !== true || typeof upstreamBody.token !== "string") return upstreamBody; // only a successful login
  let claims;
  try { claims = jwt.verify(upstreamBody.token, cfg.JWT_SECRET); } catch (e) { return upstreamBody; } // not signed with our secret: leave it, don't guess
  if (claims.companyName) return upstreamBody; // already carries one (e.g. a patched backend): never overwrite
  const companyName = String(requestCompanyName || "");
  if (!/^[A-Za-z0-9_-]{1,64}$/.test(companyName)) return upstreamBody; // nothing safe to add
  const token = jwt.sign({ id: claims.id, email: claims.email, companyName }, cfg.JWT_SECRET, { expiresIn: "24h" });
  return { ...upstreamBody, token };
}

module.exports = { enrichLoginResponse };
