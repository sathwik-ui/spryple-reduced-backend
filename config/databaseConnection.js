var mysql = require("mysql2");  // supports callbacks in pool.query, you can promisify to promise functionality.
// var mysql = require('mysql2/promise'); // for promise with async and await
//var listOfExistedConnections = [];
 
var dblist = [];
 
var pools = [];
var UNUSED_PERIOD = 60000 * 5; // 5 minutes
var mainpool = null;
 
var global_host = "13.126.254.80"; // static
var hostlist = {
  global: "13.126.254.80", // static
  spryple: "13.126.254.80",
  production: "172.19.2.199", // latest production apk
  pre_production: "43.205.12.16",
  sprypleNew: "13.126.254.80",
};
 
var spryple = {
  host: hostlist.spryple,
  user: "root",
  password: require("./secrets")("DB_PASSWORD"),
  database: "spryple_hrms",
  port: 3306,
  dateStrings: true,
  multipleStatements: true,
  jsonStrings: true,
  tag: "production",
  supportBigNumbers: true,
  bigNumberStrings: true,
  connectionLimit: 10,
};
 
var sprypleNew = {
  host: hostlist.sprypleNew,
  user: "root",
  password: require("./secrets")("DB_PASSWORD"),
  database: "spryple_hrms",
  port: 3306,
  dateStrings: true,
  multipleStatements: true,
  jsonStrings: true,
  tag: "production",
  supportBigNumbers: true,
  bigNumberStrings: true,
  connectionLimit: 10,
};
 
var production = {
  /** AWS - sreeb.spryple.com*/
  host: "172.19.2.199", //latest 16 gb
  user: "root",
  port: 3306,
  password: require("./secrets")("DB_PASSWORD"),
  database: "spryple_hrms",
  dateStrings: true,
  multipleStatements: true,
  jsonStrings: true,
  tag: "production",
  supportBigNumbers: true,
  bigNumberStrings: true,
  connectionLimit: 10,
};
 
var pre_production = {
  /** pre-production*/
  host: "43.205.12.16",
  user: "root",
  port: 3307,
  password: require("./secrets")("DB_PASSWORD"),
  database: "spryple_hrms_production",
  dateStrings: true,
  multipleStatements: true,
  jsonStrings: true,
  tag: "production",
  supportBigNumbers: true,
  bigNumberStrings: true,
  connectionLimit: 10,
};
 
// Also loaded here so helper scripts that require this file alone follow the same setting.
require("dotenv").config({ path: require("path").join(__dirname, "..", "..", "spryple.local.env"), quiet: true });
require("./secrets"); // loads .env
// SPRYPLE_DB picks the settings: qa (default), preprod or production. DB_HOST, DB_PORT and DB_USER replace that server's address.
const db_target = process.env.SPRYPLE_DB || "qa";
const targets = { qa: sprypleNew, preprod: pre_production, production: production };
if (!targets[db_target]) throw new Error("SPRYPLE_DB must be qa, preprod or production, got: " + db_target);
var selected_con = Object.assign({}, targets[db_target]);
if (process.env.DB_HOST) selected_con.host = process.env.DB_HOST;
if (process.env.DB_PORT) selected_con.port = Number(process.env.DB_PORT);
if (process.env.DB_USER) selected_con.user = process.env.DB_USER;
// SPRYPLE_DB_SCHEMA overrides the main schema on the chosen server, e.g. spryple_hrms_production on QA.
if (process.env.SPRYPLE_DB_SCHEMA) selected_con = Object.assign({}, selected_con, { database: process.env.SPRYPLE_DB_SCHEMA });
// selected_con.host = hostlist.sprypleNew;
 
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
      }
      else {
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
      }
      else {
        pools[companyName].lastUsed = Date.now();
      }
 
      pool = pools[companyName];
      res(pool);
    }
    catch (e) {
      console.log('getNewDBConnection', e);
      res(pool);
    }
  });
}
 
function get_global_url() {
  // APP_URL: address of the website, used for links in emails
  if (process.env.APP_URL) return process.env.APP_URL.replace(/\/?(#\/?)?$/, "/#/");
  if (db_target === "preprod") {
    return "http://43.205.12.16:82/#/";
    // return "https://trial.spryple.com/#/";
  }
  if (db_target === "production")
    return "https://sreeb.spryple.com/#/";
  // return "http://103.123.173.50:80/#/";
  else {
    if (selected_con.port === 3306)
      return "http://" + hostlist.global + ":3030/#/";
    if (selected_con.port === 3307)
      return "http://" + hostlist.global + ":8086/#/";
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
        }
        else dbStatus.err = "dbName not found";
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
    return (result);
  }
  catch (error) {
    console.error('company name:', companyName, ' Error getting a database connection:', error);
    result.error = error;
    return (result);
  }
}
 
 
async function logPoolStatus() {
  let total = [];  
  for (var [companyName] of Object.entries(pools)) {  
      total.push({ company: companyName, Connections: pools[companyName]._allConnections.length, Free: pools[companyName]._freeConnections.length, last_used: new Date(pools[companyName].lastUsed).toLocaleString() });
    }
  console.log('current_time: ',new Date().toLocaleString(), ' pool_info: ',{ pools: JSON.stringify(total), pools_total: total.length, dblist_total: dblist ? dblist.length : 0  });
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
 
        })
      }
 
      let con = await switchDatabase(); // Get a connection from the pool
 
      con.query('CALL `get_company_db_name` (?)', [companyName], function (err, results, next) {
 
        if (results && results[0] && results[0].length != 0) {
          res(results[0][0].db_name);
        } else {
          res(null)
        }
      });
    }
    catch (e) {
      res(null);
    } finally { }
  });
}
 
 
async function getAllDatebaseNames() {
  let list = [];
 
  return new Promise(async (res, rej) => {
    try {
      con = await switchDatabase(); // Get a connection from the pool
      con.query('CALL `get_active_database_names_for_pool` (?)', [''], function (err, results, next) {
        if (results && results[0]) {
          list = results[0];
        }
        res(list);
      }); // Execute the query
 
    } catch (error) {
      res(list);
    } finally { }
  });
}
 
 
function getSprypleShortCode() {
  return "spryple_dev";
}
 
function getDumpFilePath() {
  return process.env.DB_SCRIPT_FILE || require("path").join(__dirname, "..", "DB_Script", "database_script.sql");
}
 
async function get_environment() {
  if (db_target === "production") return "PROD";
  else if (db_target === "preprod") return "PREPROD";
  else return "QA";
}
 
function get_aws_keys() {
  if (db_target === "production") {
    return { accessKeyId: require("./secrets")("AWS_ACCESS_KEY_ID_PROD"), secretAccessKey: require("./secrets")("AWS_SECRET_ACCESS_KEY_PROD") } // production
  }
  else if (db_target === "preprod") {
    return { accessKeyId: require("./secrets")("AWS_ACCESS_KEY_ID_PREPROD"), secretAccessKey: require("./secrets")("AWS_SECRET_ACCESS_KEY_PREPROD") }  // pre_production
  }
  else {
    return { accessKeyId: require("./secrets")("AWS_ACCESS_KEY_ID_QA"), secretAccessKey: require("./secrets")("AWS_SECRET_ACCESS_KEY_QA") }  // qa
  }
};
 
 
 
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
  var nodemailer_options = {
      host: "smtp-mail.outlook.com",
      port: 587,
      secure: false, // TLS
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./secrets")("SMTP_PASSWORD"),
      },
      tls: {
        minVersion: "TLSv1.2",
        rejectUnauthorized: false // TEMP FIX
      },
    }
  return nodemailer_options;
}
 
async function setCompanyIsTrackRadiusTime(companyName) {
  if (companyName && pools[companyName]) {
    pools[companyName].isTrackRadiusTime = new Date().toISOString().slice(0, 10);
    return true;
  }
  else return false;
}
 
// function dynamciDataBaseConnection() {
//     let dbcon = {   /** Local */
//       host: "103.44.0.75",
//       user: "spryple_client_user",
//       port: 3306,
//       password: "<removed>",
//       // database: 'spryple_qa',
//       dateStrings: true,
//       multipleStatements: true
//     }
//   if(get_environment() == 'PROD' ){
//      dbcon = {   /** AWS */
//        host: "13.200.87.31",
//        user: "root",
//        port: 3306,
//        password: "<removed>",
//       // database: 'spryple_hrms',
//        dateStrings: true,
//       multipleStatements: true
//     }
//   }
 
//   return mysql.createConnection(dbcon);
// }
 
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