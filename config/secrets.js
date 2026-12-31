// Passwords and keys. They come from .env (see .env.example) or the server's environment, never from the code.
// Values may be plain, or ENC(iv:encrypted) made with scripts/encryptSecrets.js and ENV_MASTER_KEY.
require("dotenv").config({ path: require("path").join(__dirname, "..", ".env"), quiet: true });
const crypto = require("crypto");

module.exports = function secret(name) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set. Add it to .env (see .env.example).`);
  if (!value.startsWith("ENC(")) return value;
  const key = process.env.ENV_MASTER_KEY;
  if (!key) throw new Error("ENV_MASTER_KEY is required to decrypt " + name);
  const [iv, data] = value.slice(4, -1).split(":");
  const d = crypto.createDecipheriv("aes-256-cbc", Buffer.from(key), Buffer.from(iv, "hex"));
  return d.update(data, "hex", "utf8") + d.final("utf8");
};
