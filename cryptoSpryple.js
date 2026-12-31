
// const path = require('path');
// require('dotenv').config({
//   path: process.pkg
//     ? path.join(path.dirname(process.execPath), '.env')
//     : path.resolve(process.cwd(), '.env')
// });
const crypto = require('crypto');
var connection = require('./config/databaseConnection');
var con = connection.switchDatabase();
async function getmainconnection(){
    con = await connection.switchDatabase();
  }
  
getmainconnection();
let spryple_short = connection.getSprypleShortCode();
const ALGORITHM = 'aes-256-cbc';

const ENCRYPTION_KEY = require("./config/secrets")("SPRYPLE_ENCRYPTION_KEY");

// function _decryptEnvSecret(value) {
//   if (!value || !value.startsWith('ENC(')) return value;
//   const masterKey = process.env.ENV_MASTER_KEY;
//   if (!masterKey) throw new Error('ENV_MASTER_KEY is required');
//   const inner = value.slice(4, -1);
//   const [ivHex, encHex] = inner.split(':');
//   const iv = Buffer.from(ivHex, 'hex');
//   const encryptedText = Buffer.from(encHex, 'hex');
//   const decipher = crypto.createDecipheriv(ALGORITHM, Buffer.from(masterKey), iv);
//   let decrypted = decipher.update(encryptedText);
//   decrypted = Buffer.concat([decrypted, decipher.final()]);
//   return decrypted.toString();
// }

// const ENCRYPTION_KEY = _decryptEnvSecret(process.env.SPRYPLE_ENCRYPTION_KEY);
const IV_LENGTH = 16; // For AES
const environment = connection.get_environment();
async function sprypl_encrypt(text) {
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = createCipheriv(ALGORITHM, Buffer.from(ENCRYPTION_KEY), iv);
  let encrypted = cipher.update(text);
  encrypted = Buffer.concat([encrypted, cipher.final()]);
  return iv.toString('hex') + ':' + encrypted.toString('hex');
}

async function sprypl_decrypt(text) {
  const parts = text.split(':');
  const iv = Buffer.from(parts[0], 'hex');
  const encryptedText = Buffer.from(parts[1], 'hex');
  const decipher = createDecipheriv(ALGORITHM, Buffer.from(ENCRYPTION_KEY), iv);
  let decrypted = decipher.update(encryptedText);
  decrypted = Buffer.concat([decrypted, decipher.final()]);
  return decrypted.toString();
}

async function getSprypl_KeyCompany(companyCode = null) {
  if(companyCode && companyCode != ''){
    let spryple_short = connection.getSprypleShortCode();
    if(companyCode !== spryple_short)  
    return crypto.createHash('sha256').update(`${ENCRYPTION_KEY}${companyName}`).digest(); // 32 bytes
    else return ENCRYPTION_KEY;
  } else return ENCRYPTION_KEY;
}

async function company_encrypt(text,companyCode = null) {
  const iv = crypto.randomBytes(IV_LENGTH); 
  let key = await getSprypl_KeyCompany(companyCode);
  const cipher = crypto.createCipheriv(ALGORITHM, Buffer.from(key), iv);
  let encrypted = cipher.update(text);
  encrypted = Buffer.concat([encrypted, cipher.final()]);
  return iv.toString('hex') + ':' + encrypted.toString('hex');
}

async function company_decrypt(text,companyCode = null) {
  if (typeof text !== 'string') {
    (environment !== "PROD")?  console.error('🔐 Decryption error: Input is not a string', text):null;
    return text;
  }else if(text.split(':').length<=1){
     (environment !== "PROD")? console.error('🔐 Decryption error: string is not encrypted', text):null;
    return text;
  }else {
    const parts = text.split(':');
    let spryple_short = connection.getSprypleShortCode();
    let key = await getSprypl_KeyCompany(companyCode);
    const iv = Buffer.from(parts[0], 'hex');
    const encryptedText = Buffer.from(parts[1], 'hex');
    const decipher = crypto.createDecipheriv(ALGORITHM, Buffer.from(key), iv);
    let decrypted = decipher.update(encryptedText);
    decrypted = Buffer.concat([decrypted, decipher.final()]);
    return decrypted.toString();
  }
  
}

// 🔐 Encrypt object key-by-key
async function encryptParams(config, companyCode = null) {
  return new Promise(async function(resolve, reject) {
    let encrypted = {};
    for (const key in config) {
      if (typeof config[key] === 'string') {
        encrypted[key] =await company_encrypt(config[key],companyCode);
      }
    }
    resolve(encrypted);
  });
}

// 🔓 Decrypt object key-by-key and return Firebase JSON
async function decryptParams(encryptedConfig, companyCode = null) {
  let decrypted_result = {success:false,result:null,message:null};
  return new Promise(async function(resolve, reject) {
      try{
        let decrypted = {};
        for (const key in encryptedConfig) {
          decrypted[key] =await company_decrypt(encryptedConfig[key],companyCode);
        }
        decrypted_result.result = decrypted;
        if(decrypted_result.result)
          decrypted_result.success = true;
        resolve(decrypted_result);
      }catch(e){
        decrypted_result.message = e.message;
        console.log(e);
        resolve(decrypted_result);
      }
      
    });
}




module.exports =  { sprypl_encrypt, sprypl_decrypt,company_encrypt,company_decrypt,encryptParams,decryptParams };