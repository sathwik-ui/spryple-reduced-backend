const path = require('path');
require('dotenv').config({
  path: process.pkg
    ? path.join(path.dirname(process.execPath), '.env')
    : path.resolve(process.cwd(), '.env')
});

var mysql = require("mysql2");
const crypto = require('crypto');

var dblist = [];
var pools = [];
var UNUSED_PERIOD = 60000 * 5; // 5 minutes
var mainpool = null;

// Decrypts values stored as ENC(iv_hex:encrypted_hex) in .env
// Plain-text values are returned as-is.
function _decryptSecret(value) {
  if (!value || !value.startsWith('ENC(')) return value;
  const masterKey = process.env.ENV_MASTER_KEY;
  if (!masterKey) throw new Error('ENV_MASTER_KEY is required to decrypt secrets');
  const inner = value.slice(4, -1);
  const [ivHex, encHex] = inner.split(':');
  const iv = Buffer.from(ivHex, 'hex');
  const encryptedText = Buffer.from(encHex, 'hex');
  const decipher = crypto.createDecipheriv('aes-256-cbc', Buffer.from(masterKey), iv);
  let decrypted = decipher.update(encryptedText);
  decrypted = Buffer.concat([decrypted, decipher.final()]);
  return decrypted.toString();
}

var global_host = process.env.DB_HOST_QA;
var hostlist = {
  global: process.env.DB_HOST_QA,
  spryple: process.env.DB_HOST_QA,
  production: process.env.DB_HOST_PROD,
  pre_production: process.env.DB_HOST_PREPROD,
  sprypleNew: process.env.DB_HOST_QA,
};

var _dbBase = {
  user: process.env.DB_USER,
  password: _decryptSecret(process.env.DB_PASSWORD),
  database: "spryple_hrms",
  dateStrings: true,
  multipleStatements: true,
  jsonStrings: true,
  tag: "production",
  supportBigNumbers: true,
  bigNumberStrings: true,
  connectionLimit: 10,
};

var spryple      = { ..._dbBase, host: hostlist.spryple,        port: parseInt(process.env.DB_PORT_PROD)    || 3306 };
var sprypleNew   = { ..._dbBase, host: hostlist.sprypleNew,     port: parseInt(process.env.DB_PORT_PROD)    || 3306 };
var production   = { ..._dbBase, host: hostlist.production,     port: parseInt(process.env.DB_PORT_PROD)    || 3306 };
var pre_production = { ..._dbBase, host: hostlist.pre_production, port: parseInt(process.env.DB_PORT_PREPROD) || 3307 };

var selected_con = sprypleNew;

async function switchDatabase() {
  return new Promise(async (res, rej) => {
    try {
      if (!mainpool) {
        let mainConString = {
          host: selected_con.host,
          user: selected_con.user,
          password: selected_con.password,
          database: selected_con.database,
          port: selected_con.port,
          dateStrings: selected_con.dateStrings,
          multipleStatements: selected_con.multipleStatements,
          jsonStrings: selected_con.jsonStrings,
          connectionLimit: selected_con.connectionLimit,
          waitForConnections: true,
          queueLimit: 0,
          connectTimeout: 10000
        };
        mainpool = mysql.createPool(mainConString);
        mainpool.lastUsed = Date.now();
      } else {
        mainpool.lastUsed = Date.now();
      }
      res(mainpool);
    } catch (error) {
      console.error('Error getting a database connection:', error);
      res(mainpool);
    }
  });
}

function get_selected_con() {
  return selected_con;
}

async function getNewDBConnection(companyName, dbName) {
  let pool = null;
  return new Promise(async (res, rej) => {
    var connectionParams = {
      host: selected_con.host,
      user: selected_con.user,
      password: selected_con.password,
      database: dbName,
      port: selected_con.port,
      dateStrings: selected_con.dateStrings,
      multipleStatements: selected_con.multipleStatements,
      jsonStrings: selected_con.jsonStrings,
      connectionLimit: selected_con.connectionLimit,
      waitForConnections: true,
      queueLimit: 0,
      connectTimeout: 10000
    };
    try {
      if (!pools[companyName]) {
        pools[companyName] = mysql.createPool(connectionParams);
        pools[companyName].lastUsed = Date.now();
      } else {
        pools[companyName].lastUsed = Date.now();
      }
      pool = pools[companyName];
      res(pool);
    } catch (e) {
      console.log('getNewDBConnection', e);
      res(pool);
    }
  });
}

function get_global_url() {
  if (selected_con.host === hostlist.pre_production) {
    return process.env.URL_PREPROD;
  }
  if (selected_con.host === hostlist.production)
    return process.env.URL_PROD;
  else {
    if (selected_con.port === 3306)
      return process.env.URL_QA_PORT_3306;
    if (selected_con.port === 3307)
      return process.env.URL_QA_PORT_3307;
  }
}

async function checkAndEstablishDBConnection(companyName, getNewConnection = true, dbName = null) {
  let dbStatus = { succes: false };
  if (companyName && companyName != '' && companyName != 'null') {
    dbStatus = await checkExistingDBConnection(companyName);
    if (dbStatus && dbStatus.succes === false) {
      if (getNewConnection) {
        if (!dbName) dbName = await getDatebaseName(companyName);
        if (dbName) {
          dbStatus[companyName] = await getNewDBConnection(companyName, dbName);
          dbStatus.dbName = dbName;
        } else dbStatus.err = "dbName not found";
        let state = await checkExistingDBConnection(companyName);
        dbStatus.succes = (state && state.succes) ? state.succes : dbStatus.succes;
      }
    }
  } else {
    dbStatus.err = "companyName not found";
  }
  return dbStatus;
}

async function checkExistingDBConnection(companyName) {
  var result = {};
  result.succes = false;
  try {
    if (companyName && companyName != '' && companyName != 'null') {
      if (!pools[companyName]) {
        let dbName = await getDatebaseName(companyName);
        if (dbName) {
          result.dbName = dbName;
          var connectionParams = {
            host: selected_con.host,
            user: selected_con.user,
            password: selected_con.password,
            database: dbName,
            port: selected_con.port,
            dateStrings: selected_con.dateStrings,
            multipleStatements: selected_con.multipleStatements,
            jsonStrings: selected_con.jsonStrings,
            connectionLimit: selected_con.connectionLimit,
            waitForConnections: true,
            queueLimit: 0,
            connectTimeout: 10000
          };
          pools[companyName] = mysql.createPool(connectionParams);
          pools[companyName].lastUsed = Date.now();
        }
      }
      if (pools[companyName]) {
        result[companyName] = pools[companyName];
        if (result[companyName]) {
          result.succes = true;
        }
      }
    } else {
      result.error = "companyName not found";
    }
    return result;
  } catch (error) {
    console.error('company name:', companyName, ' Error getting a database connection:', error);
    result.error = error;
    return result;
  }
}

async function logPoolStatus() {
  let total = [];
  for (var [companyName] of Object.entries(pools)) {
    total.push({ company: companyName, Connections: pools[companyName]._allConnections.length, Free: pools[companyName]._freeConnections.length, last_used: new Date(pools[companyName].lastUsed).toLocaleString() });
  }
  console.log('current_time: ', new Date().toLocaleString(), ' pool_info: ', { pools: JSON.stringify(total), pools_total: total.length, dblist_total: dblist ? dblist.length : 0 });
}

async function getPools() {
  return pools;
}

async function getDatebaseName(companyName) {
  return new Promise(async (res, rej) => {
    if (companyName && companyName == '')
      res(null);
    try {
      if (!(dblist && dblist.length)) {
        dblist = await getAllDatebaseNames();
      }
      if (dblist && dblist.length) {
        dblist.forEach(db => {
          if (db.company_name == companyName) {
            res(db.db_name);
          }
        });
      }
      let con = await switchDatabase();
      con.query('CALL `get_company_db_name` (?)', [companyName], function (err, results, next) {
        if (results && results[0] && results[0].length != 0) {
          res(results[0][0].db_name);
        } else {
          res(null);
        }
      });
    } catch (e) {
      res(null);
    } finally { }
  });
}

async function getAllDatebaseNames() {
  let list = [];
  return new Promise(async (res, rej) => {
    try {
      con = await switchDatabase();
      con.query('CALL `get_active_database_names_for_pool` (?)', [''], function (err, results, next) {
        if (results && results[0]) {
          list = results[0];
        }
        res(list);
      });
    } catch (error) {
      res(list);
    } finally { }
  });
}

function getSprypleShortCode() {
  return "spryple_dev";
}

function getDumpFilePath() {
  return "D:/DB_Scripts/database_script.sql";
}

async function get_environment() {
  if (selected_con.host === hostlist.production) return "PROD";
  else if (selected_con.host === hostlist.pre_production) return "PREPROD";
  else return "QA";
}

function get_aws_keys() {
  if (selected_con.host == hostlist.production) {
    return {
      accessKeyId: _decryptSecret(process.env.AWS_ACCESS_KEY_ID_PROD),
      secretAccessKey: _decryptSecret(process.env.AWS_SECRET_ACCESS_KEY_PROD)
    };
  } else if (selected_con.host == hostlist.pre_production) {
    return {
      accessKeyId: _decryptSecret(process.env.AWS_ACCESS_KEY_ID_PREPROD),
      secretAccessKey: _decryptSecret(process.env.AWS_SECRET_ACCESS_KEY_PREPROD)
    };
  } else {
    return {
      accessKeyId: _decryptSecret(process.env.AWS_ACCESS_KEY_ID_QA),
      secretAccessKey: _decryptSecret(process.env.AWS_SECRET_ACCESS_KEY_QA)
    };
  }
}

async function JsonStringToObject(str) {
  let val = str;
  try {
    if (typeof str == 'string') {
      val = await JSON.parse(str);
      return val;
    } else return str;
  } catch (e) {
    return str;
  }
}

function ObjectToJsonString(obj) {
  let val = obj;
  try {
    if (typeof obj !== 'string') {
      val = JSON.stringify(obj);
      return val;
    } else return obj;
  } catch (e) {
    return obj;
  }
}

async function getSpryple_mail_options() {
  return {
    host: process.env.SMTP_HOST || "smtp-mail.outlook.com",
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: _decryptSecret(process.env.SMTP_PASSWORD),
    },
    tls: {
      minVersion: "TLSv1.2",
      rejectUnauthorized: false
    },
  };
}

async function setCompanyIsTrackRadiusTime(companyName) {
  if (companyName && pools[companyName]) {
    pools[companyName].isTrackRadiusTime = new Date().toISOString().slice(0, 10);
    return true;
  } else return false;
}

module.exports = {
  switchDatabase,
  getNewDBConnection,
  getPools,
  checkAndEstablishDBConnection,
  get_global_url,
  get_selected_con,
  getSprypleShortCode,
  getDumpFilePath,
  get_environment,
  get_aws_keys,
  checkExistingDBConnection,
  getDatebaseName,
  JsonStringToObject,
  ObjectToJsonString,
  logPoolStatus,
  getAllDatebaseNames,
  getSpryple_mail_options,
  setCompanyIsTrackRadiusTime
};
