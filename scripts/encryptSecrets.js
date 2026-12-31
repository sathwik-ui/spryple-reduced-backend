/**
 * Usage: node scripts/encryptSecrets.js
 *
 * Encrypts a plain-text secret using AES-256-CBC and the ENV_MASTER_KEY
 * from your .env file. Paste the ENC(...) output into .env.
 *
 * Example:
 *   PLAIN_SECRET="myPassword123" node scripts/encryptSecrets.js
 */
require('dotenv').config();
const crypto = require('crypto');
const readline = require('readline');

const MASTER_KEY = process.env.ENV_MASTER_KEY;
if (!MASTER_KEY || MASTER_KEY.length !== 32) {
  console.error('ERROR: ENV_MASTER_KEY must be set in .env and be exactly 32 characters.');
  process.exit(1);
}

function encrypt(plainText) {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv('aes-256-cbc', Buffer.from(MASTER_KEY), iv);
  let encrypted = cipher.update(plainText);
  encrypted = Buffer.concat([encrypted, cipher.final()]);
  return 'ENC(' + iv.toString('hex') + ':' + encrypted.toString('hex') + ')';
}

function decrypt(encValue) {
  if (!encValue.startsWith('ENC(')) return encValue;
  const inner = encValue.slice(4, -1);
  const [ivHex, encHex] = inner.split(':');
  const iv = Buffer.from(ivHex, 'hex');
  const encryptedText = Buffer.from(encHex, 'hex');
  const decipher = crypto.createDecipheriv('aes-256-cbc', Buffer.from(MASTER_KEY), iv);
  let decrypted = decipher.update(encryptedText);
  decrypted = Buffer.concat([decrypted, decipher.final()]);
  return decrypted.toString();
}

// If a plain secret is passed via env var, encrypt and exit
if (process.env.PLAIN_SECRET) {
  const result = encrypt(process.env.PLAIN_SECRET);
  console.log('\nEncrypted value:\n');
  console.log(result);
  console.log('\nVerification (decrypt):', decrypt(result));
  process.exit(0);
}

// Otherwise run interactive mode
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question('Enter the plain-text secret to encrypt: ', (input) => {
  const result = encrypt(input.trim());
  console.log('\nEncrypted value (paste into .env):\n');
  console.log(result);
  console.log('\nVerification (decrypt):', decrypt(result));
  rl.close();
});
