var bodyParser = require("body-parser");
var express = require("express");
// const helmet = require('helmet');
var app = new express();
var fs = require("fs");
var path = require("path");
var fileUpload = require("express-fileupload");
var nodemailer = require("nodemailer");

var mysql = require("mysql");
const { spawn } = require("child_process");
const jwt = require("jsonwebtoken");
const apiType = "COMMONAPI";
// app.use(helmet());
app.use(
  bodyParser.urlencoded({
    limit: "5mb",
    extended: true,
  })
);
var connection = require("./config/databaseConnection");
var connectionParams = connection.get_selected_con();
const spryple_short = connection.getSprypleShortCode();
const environment = connection.get_environment();
//var dynamicCon = connection.dynamciDataBaseConnection();
// var pdf = require("pdf-creator-node");
// var handlebars = require("handlebars");
var con = connection.switchDatabase();
async function getmainconnection(){
  con = await connection.switchDatabase();
}
getmainconnection();
app.use(bodyParser.json({ limit: "5mb" }));
app.use(fileUpload());
app.all("*", function (req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "*");
  res.header("Access-Control-Allow-Methods", "*");
  return next();
});
const AWS = require("aws-sdk");
const aws_keys = connection.get_aws_keys();
const s3 = new AWS.S3(aws_keys);
var global_url = connection.get_global_url();
const email_templates = require("./email_templates");
const CryptoJS = require("crypto-js");
var saveSuccess = "Data saved successfully.";
var fetchSuccess = "Data fetched successfully.";
var noData = "No data found.";
var noResponse = "there is no response from api call.";
var procedureError = "API call failed.";
var catchError = "Internal server catch error.";
var dbError = "Database Name is missed.";

module.exports = {
  decryptData:decryptData,
  login: login,
  getDatebaseName: getDatebaseName,
  getMastertable: getMastertable,
  getErrorMessages: getErrorMessages,
  setErrorMessages: setErrorMessages,
  getEmployeeInformation: getEmployeeInformation,
  getEmployeeInformationforlogindate: getEmployeeInformationforlogindate,
  editProfile: editProfile,
  forgetpassword: forgetpassword,
  resetpassword: resetpassword,
  changePassword: changePassword,
  errorLogs: errorLogs,
  getCommonSideNavigation: getCommonSideNavigation,
  getActiveEmployeesCount: getActiveEmployeesCount,
  getScreensForSuperAdmin: getScreensForSuperAdmin,
  getListOfYears: getListOfYears,
  compOffEnabled: compOffEnabled,
  setErrorLogs: setErrorLogs,
  execProcedureOnDb: execProcedureOnDb,
  //getAllDataBases: getAllDataBases,
  getFrequentlyAskedQuestions: getFrequentlyAskedQuestions,
  updateEmployeeLoginsForAdmin:updateEmployeeLoginsForAdmin,
  getErrorMessagesforLeave:getErrorMessagesforLeave,
  executeStoredProcedure:executeStoredProcedure,

  /** main-dashboard-apis */
  getNewExitEmployeeCountByMonth: getNewExitEmployeeCountByMonth,
  getDepartmentWiseEmployeeCountByLocation: getDepartmentWiseEmployeeCountByLocation,
  getLocationWiseEmployeeCount: getLocationWiseEmployeeCount,
  getAttendanceEmployeesCountByDate: getAttendanceEmployeesCountByDate,
  getLeavesTypesCountByMonth: getLeavesTypesCountByMonth,
  getDepartmentWiseEmployeeCountByShift: getDepartmentWiseEmployeeCountByShift,
  getDepartmentWiseLeavesCountByMonth: getDepartmentWiseLeavesCountByMonth,
  getDepartmentWiseMonthlySalaries:getDepartmentWiseMonthlySalaries,
  getPendingAndRejectedLeaves: getPendingAndRejectedLeaves,
  execFunctionOnDb:execFunctionOnDb,
  isEmailValid:isEmailValid,
  getFormattedDate:getFormattedDate,
  isExtraHoursSubmissionEnabled

};
/**generate JWT token  */
function generateJWTToken(info) {
  return new Promise((res, rej) => {
    try {
      res(
        jwt.sign({ id: info.id, email: info.email, companyName: info.companyName }, require("./jwtSecret"), {
          expiresIn: "24h",
        })
      );
    } catch (e) {
      rej(e);
    }
  });
}

function getDatebaseName(companyName) {
  return new Promise(async(res, rej) => {
    try {
      let db_name = await connection.getDatebaseName(companyName);
      if(db_name)
          res(db_name);
      else{
      con.query(
        "CALL `get_company_db_name` (?)",
        [companyName],
        function (err, results, next) {
          if (results && results[0] && results[0].length != 0) {
            res(results[0][0].db_name);
          } else {
            res(null);
          }
        }
      );
    }
    } catch (e) {
      rej(e);
    }
  });
}

/**
 * Login
 * @param req
 * @param res
 * @returns {Promise<void>}
 */

async function login(req, res) {
  try {
    var expirydate;
    var subscribedUserCount;
    var activeUserCount;
    var client_Id;
    var dbName = await getDatebaseName(req.body.companyName);
    if (dbName && dbName != null) {
      // var expirydate = '2100-01-01'
      if (req.body.companyName != spryple_short) {
        let subscriptiondata = await getClientSubscriptionDetailsforlogin(
          req.body.companyName
        );
        let actUserCount = await getClientActiveEmployeesCount(
          req.body.companyName
        );
        expirydate = subscriptiondata && subscriptiondata.data && subscriptiondata.data[0] && subscriptiondata.data[0].valid_to ? subscriptiondata.data[0].valid_to : "2100-01-01";
        subscribedUserCount = subscriptiondata && subscriptiondata.data && subscriptiondata.data[0] && subscriptiondata.data[0].user_count ? subscriptiondata.data[0].user_count : 0;
        activeUserCount = actUserCount && actUserCount.data && actUserCount.data[0] && (typeof actUserCount.data[0].active_employees_count !== 'undefined') ? actUserCount.data[0].active_employees_count : 0;
        client_Id = subscriptiondata && subscriptiondata.data && subscriptiondata.data[0] && subscriptiondata.data[0].client_id ? subscriptiondata.data[0].client_id : null;
      } else {
        var expirydate = "2100-01-01";
        }

      var email = req.body.email;
      var password = req.body.password;
      var companyName = req.body.companyName;
      var listOfConnections = {};
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `authenticateuser` (?,?)",
        [email, password],
        async function (err, results, next) {
          var result = results
            ? results[0]
              ? results[0][0]
                ? Object.values(JSON.parse(JSON.stringify(results[0][0])))
                : null
              : null
            : null;
          if (result && result[0] > 0) {
            var info = {
              id: result[0],
              email: email,
              companyName: companyName, // lets /botApi know which company this token belongs to
            };
            var token = await generateJWTToken(info);
            listOfConnections[companyName].query(
              "CALL `getemployeeinformation`(?)",
              [result[0]],
              function (err, results, next) {
                try {
                 
                  if (results && results.length > 0) {
                    var result = JSON.parse(results[0][0].result);
                    res.send({
                      status: true,
                      result,
                      token: token,
                      subscribedUserCount: subscribedUserCount,
                      expirydate: expirydate,
                      activeUserCount: activeUserCount,
                      client_Id: client_Id,
                    });
                  } else {
                    console.log("get employee information-error", err);
                    res.send({ status: false });
                  }
                } catch (e) {
                  console.log("employee_login", e);
                }
              }
            );
          } else {
            res.send({
              status: false,
              message: "Invalid userName or password",
            });
          }
        }
      );
    } else {
      res.send({ status: false, message: "dbnotthere" });
    }
  } catch (e) {
    console.log("employee_login", e);
  }
}

/**
 * getMastertable is generic procedure
 * @param req(tName,page, size)
 * @param res
 * @returns {Promise<void>}
 */
async function getMastertable(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);

    let companyName = req.params.companyName;
    let listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      var tName = req.params.tableName;
      if (req.params.status == "null") {
        listOfConnections[companyName].query(
          "CALL `getmastertable` (?,?,?,?)",
          [tName, null, req.params.page, req.params.size],
          function (err, result, fields) {
            if (result && result.length > 0) {
              if (tName == "holidaysmaster") {
                for (let i = 0; i < result[0].length; i++) {
                  let hDate = new Date(result[0][i].Date);
                  result[0][i].Date =
                    hDate.getFullYear() +
                    "-" +
                    ("0" + (hDate.getMonth() + 1)).slice(-2) +
                    "-" +
                    ("0" + hDate.getDate()).slice(-2);
                }
                res.send({ data: result[0], status: true });
              } else {
                res.send({ data: result[0], status: true });
              }
            } else {
              res.send({ status: false });
            }
          }
        );
      } else {
        listOfConnections[companyName].query(
          "CALL `getmastertable` (?,?,?,?)",
          [tName, req.params.status, req.params.page, req.params.size],
          function (err, result, fields) {
            if (result && result.length > 0) {
              if (tName == "holidaysmaster") {
                for (let i = 0; i < result[0].length; i++) {
                  let hDate = new Date(result[0][i].Date);
                  result[0][i].Date =
                    hDate.getFullYear() +
                    "-" +
                    ("0" + (hDate.getMonth() + 1)).slice(-2) +
                    "-" +
                    ("0" + hDate.getDate()).slice(-2);
                }
                res.send({ data: result[0], status: true });
              } else {
                res.send({ data: result[0], status: true });
              }
            } else {
              res.send({ status: false });
            }
          }
        );
      }
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    console.log("getMastertable :", e);
  }
}

/**Error messages
 * @errorCode
 * @page
 * @size
 * */
async function getErrorMessages(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);

    let companyName = req.params.companyName;
    let listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      let errorCode;
      if (req.params.errorCode == "null") {
        errorCode = "";
      } else {
        errorCode = req.params.errorCode;
      }
      listOfConnections[companyName].query(
        "CALL `geterrormessages` (?,?,?)",
        [errorCode, req.params.page, req.params.size],
        function (err, result, fields) {
          if (result && result.length > 0) {
            res.send({ data: result[0], status: true });
          } else {
            res.send({ status: false });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    console.log("geterrormessages :", e);
  }
}

/**
 * setErrorMessages is used to inserted error messages
 * @param req
 * @param res
 * @returns {Promise<void>}
 */
async function setErrorMessages(req, res) {
  try {
    let dbName = await getDatebaseName(req.body[0].companyName);

    let companyName = req.body[0].companyName;
    let listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `seterrormessages` (?)",
        [JSON.stringify(req.body)],
        function (err, result, fields) {
          if (err) {
            res.send({
              status: false,
              message: "Unable to update leave error messages",
            });
          } else {
            res.send({
              status: true,
              message: "Messages updated successfully",
            });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    console.log("seterrormessages :", e);
  }
}

async function getEmployeeInformation(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);

    let companyName = req.params.companyName;
    let listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `getemployeemaster` (?)",
        [req.params.Id],
        function (err, result, fields) {
          if (result && result.length > 0) {
            // res.send({data: JSON.parse(result[0][0].result), status: true});
            res.send({ data: result[0], status: true });
          } else {
            res.send({ status: false });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    console.log("getEmployeeInformation :", e);
  }
}
async function getEmployeeInformationforlogindate(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);

    let companyName = req.params.companyName;
    let listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `getemployeeinformation` (?)",
        [req.params.Id],
        function (err, result, fields) {
          if (result && result.length > 0) {
            res.send({ data: JSON.parse(result[0][0].result), status: true });
            // res.send({data: result[0], status: true});
          } else {
            res.send({ status: false });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    console.log("getEmployeeInformation :", e);
  }
}

async function editProfile(req, res) {
  try {
    let dbName = await getDatebaseName(req.body.companyName);

    let companyName = req.body.companyName;
    let listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `edit_profile` (?,?,?,?,?,?,?,?,?,?,?)",
        [
          req.body.id,
          req.body.firstName,
          req.body.middlename,
          req.body.lastName,
          req.body.email,
          req.body.contact,
          req.body.address,
          req.body.cityId,
          req.body.stateId,
          req.body.zipCode,
          req.body.countryId,
        ],
        function (err, result, fields) {
          if (err) {
            res.send({ status: false });
          } else {
            res.send({ status: true, leaveStatus: req.body.leaveStatus });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    console.log("editProfile :", e);
  }
}

/**verify email for forget password */
async function forgetpassword(req, res, next) {
  let email = req.params.email;
  try {
    let dbName = await getDatebaseName(req.params.companyName);

    let companyName = req.params.companyName;
    let listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `getemployeestatus`(?)",
        [email],
        function (err, result) {
          let data = result[0][0];
          if (data === undefined) {
            res.send({ status: false, message: "notvalid" });
          } else if (data.status == 1) {
            let id = data.id;
            let login = data.login;
            const message = email;
            var transporter = nodemailer.createTransport({
              host: "smtp-mail.outlook.com", // hostname
              secureConnection: false, // TLS requires secureConnection to be false
              port: 587, // port for secure SMTP
              tls: {
                ciphers: "SSLv3",
              },
              auth: {
                user: "no-reply@spryple.com",
                pass: require("./config/secrets")("SMTP_PASSWORD"),
              },
            });
            var token = Buffer.from(
              JSON.stringify({
                companyName: req.params.companyName,
                id: id,
                email: login,
                date: new Date(),
              })
            ).toString("base64");

            var url = global_url + "ResetPassword/" + token;

            var html = `<html>
                    <head>
                    <title>HRMS ResetPassword</title></head>
                    <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
                    <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
                    <p style="color:black">Hello!,</p>
                    <p style="color:black">You recently requested to reset the password to your HRMS account<b></b></p>
                    <p style="color:black"> To set a new password, click here.</p>
                    <p style="color:black"> <a href="${url}" >${url}</a></p>
                    <p style="color:black"> Didn’t request a password change? Ignore this email.</p>
                    <p style="color:black">Thank You!</p>
                    <p style="color:black">Human Resources Team.</p>
                    <hr style="border: 0; border-top: 3px double #8c8c8c"/>
                    </div></body>
                    </html> `;
            var mailOptions = {
              from: "no-reply@spryple.com",
              to: email,
              subject: "Reset Password",
              html: html,
            };
            transporter.sendMail(mailOptions, function (error, info) {
              if (error) {
                res.send({
                  status: false,
                  message: "reset password successfully",
                });
              } else {
                res.send({
                  status: true,
                  message: "reset password successfully",
                });
              }
            });
          }
        }
      );
    } else {
      res.send({ status: false, message: "datanotthere" });
    }
  } catch (e) {
    console.log("forgetpassword", e);
  }
}

/**reset password */
async function resetpassword(req, res, next) {
  let id = req.body.empid;
  let email = req.body.email;
  let password = req.body.newpassword;
  try {
    let dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      // listOfConnections[companyName].query('CALL `validatelastpasswordmatch` (?,?,?,?)',[id,email,null,password],function(err,results,next){
      //     var result = Object.values(JSON.parse(JSON.stringify(results[0][0])))
      //     if(result[0]==0){
      //         listOfConnections[companyName].query('CALL `setemployeelogin`(?,?,?,?,?)',[id, email, password,'Active','N'],function(err,result){
      //             if(err){
      //                 console.log(err)
      //             }
      //             else{
      //                 let results =[0]
      //                 res.send({ status: true, message: 'reset password successfully' })
      //             }
      //         })
      //     }
      //     else if(result[0]==-1){
      //         res.send(result)
      //     }
      //     else{
      //         res.send(result)
      //     }
      // });

      listOfConnections[companyName].query(
        "CALL `setemployeelogin`(?,?,?,?,?)",
        [id, email, password, "Active", "N"],
        function (err, result) {
          if (err) {
            res.send({ status: false, message: "Unable to reset password" });
          } else if (result[0][0].successstate == 0) {
            res.send({ status: true, message: "Reset password successfully" });
          } else {
            res.send({
              status: false,
              message:
                "This password has already been used. Please choose a different one.",
            });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    console.log("resetpassword", e);
  }
}

/**Change Password */
async function changePassword(req, res) {
  let oldpassword = req.body.oldPassword;
  let newpassword = req.body.newPassword;
  let id = req.body.empId;
  let login = req.body.email;
  try {
    let dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `validatelastpasswordmatch` (?,?,?,?)",
        [id, login, oldpassword, newpassword],
        function (err, results, next) {
         if(err){
          console.log("validatelastpasswordmatch-error--", err);
         } else{
          var result = Object.values(JSON.parse(JSON.stringify(results[0][0])));
          if (result[0] == 0) {
            listOfConnections[companyName].query(
              "CALL `setemployeelogin`(?,?,?,?,?)",
              [id, login, newpassword, "Active", "N"],
              function (err, result) {
           
                if (err) {
                  console.log("setemployeelogin-error--", err);
                } else {
                  let results = [0];
                  res.send(results);
                }
              }
            );
          } else if (result[0] == -1) {
            res.send(result);
          } else {
            res.send(result);
          }
        }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    console.log("changepassword", e);
  }
}

/** error logs */
function errorLogs(errorLogArray) {
  return new Promise(async (res, rej) => {
    try {
      let companyName = errorLogArray[6];
      let dbName = errorLogArray[7];
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `set_error_logs` (?,?,?,?,?,?)",
        [
          errorLogArray[0],
          errorLogArray[1],
          errorLogArray[2],
          JSON.stringify(errorLogArray[3]),
          errorLogArray[4],
          errorLogArray[5],
        ],
        function (err, result, fields) {
          if (result) {
            res({ status: true });
          } else {
            res({ status: false });
          }
        }
      );
    } catch (e) {
      rej(e);
    }
  });
}



async function getActiveEmployeesCount(req, res) {
  try {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    var listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `get_active_employees_count` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message:'API call failed' });
            setErrorLogs( apiType,"get_active_employees_count","GET",req.params,err.sqlMessage,null,companyName);

          } else if (result && result.length > 0) {
            res.send({ data: result[0], status: true });
          } else {
            res.status(200).send({ status: false , message: 'No data found' });
          }
        }
      );
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs( apiType,"get_active_employees_count","GET",req.params,e.message,null,companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**get Client Subscription Details for login */
function getClientSubscriptionDetailsforlogin(companyName) {
  return new Promise((res, rej) => {
    try {
      let listOfConnections = {};
      if (true) {
        //     listOfConnections= connection.checkExistingDBConnection(companyName)
        // if(!listOfConnections.succes) {
        //     listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
        // }
        con.query(
          "CALL `get_client_subscription_details` (?)",
          [companyName],
          function (err, result, fields) {
            if(err) console.log("get_client_subscription_details-errr", err);
            if (result && result.length > 0) {
              res({ data: result[0] });
            } else {
              res({ data: [] });
            }
          }
        );
      }
    } catch (e) {
      console.log("getClientSubscriptionDetails :", e);
    }
  });
}

async function getScreensForSuperAdmin(req, res) {
  let companyName = req.body.companyName || "";
  try {
    let dbName = await getDatebaseName(req.body.companyName);
    let self = "Employee";
    // For errorlog
    let errorLogArray = [];
    errorLogArray.push("COMMONAPI");
    errorLogArray.push("getScreensForSuperAdmin");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));

    var listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `get_screens_for_super_admin` (?)",
        [req.body.empid],
        async function (err, result, fields) {
          if (err) {
             res.send({ status: false, message: "unableToGetData" });
             setErrorLogs( apiType,"get_screens_for_super_admin","POST",req.body,err.sqlMessage,null,companyName);
          } else {
            if (result && result.length > 0) {
              for (let i = 0; i < result[0].length; i++) {
                result[0][i].displayStatus = false;
                result[0][i].parentRoles = [];
                result[0][i].children = [];
                if (result[0][i].menu_items) {
                  result[0][i].menu_items = JSON.parse(result[0][i].menu_items);
                  result[0][i].parentRoles = result[0][i].menu_items
                    .map((v) => v.role_name)
                    .filter(
                      (value, index, self) => self.indexOf(value) === index
                    );

                  for (let pr = 0; pr < result[0][i].parentRoles.length; pr++) {
                    result[0][i].children[pr] = {
                      displayName: result[0][i].parentRoles[pr],
                      isOpen: !!(
                        result[0][i].parentRoles[pr] === self ||
                        result[0][i].parentRoles[pr] === "SuperAdmin"
                      ),
                      subChildren: [],
                    };
                    for (let j = 0; j < result[0][i].menu_items.length; j++) {
                      if (
                        result[0][i].parentRoles[pr] ===
                        result[0][i].menu_items[j].role_name
                      ) {
                        result[0][i].menu_items[j].functionalities = result[0][
                          i
                        ].menu_items[j].functionalities
                          ? JSON.parse(
                              result[0][i].menu_items[j].functionalities
                            )
                          : {};
                        result[0][i].children[pr].subChildren.push(
                          result[0][i].menu_items[j]
                        );
                      }
                    }
                  }
                } else result[0][i].menu_items = {};
              }

              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs( apiType,"get_screens_for_super_admin","POST",req.body,e.message,null,companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}


/** get list of years */
async function getListOfYears(req, res) {
  try {
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
    var listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `get_years_for_product_admin_dashboard` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message:'API call failed' });
            setErrorLogs( apiType,"get_years_for_product_admin_dashboard","GET",req.params,err.sqlMessage,null,companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false , message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs( apiType,"get_years_for_product_admin_dashboard","GET",req.params,e.message,null,companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

/**getMonthWiseClientsCountByYear */
function getClientActiveEmployeesCount(companyName) {
  return new Promise(async (res, rej) => {
    try {
      let dbName = await getDatebaseName(companyName);
      if(!dbName){
        // Ensure we always resolve with a safe default to avoid callers throwing when DB is unreachable
        return res({ data: [] });
      }
      var listOfConnections = {};
      if (dbName) {
        listOfConnections = connection.checkExistingDBConnection(companyName);
        if (!listOfConnections.succes) {
          listOfConnections[companyName] = await connection.getNewDBConnection(
            companyName,
            dbName
          );
        }
        listOfConnections[companyName].query(
          "CALL `get_active_employees_count` ()",
          [],
          function (err, result, fields) {
            if (err) {
              console.log("get_active_employees_count-error", err);
              return res({ data: [] });
            }
            if (result && result.length > 0) {
              return res({ data: result[0] });
            } else {
              return res({ data: [] });
            }
          }
        );
      }
    } catch (e) {
      console.log("getClientSubscriptionDetails :", e);
      // Always resolve with a safe default so callers do not throw
      return res({ data: [] });
    }
  });
}


async function compOffEnabled(dbCon, companyName,employee_id = 0) {
  return new Promise((res, rej) => {
    try {
      dbCon[companyName].query(
        "CALL `is_comp_off_enabled`  (?)", [employee_id],
        async function (err, results, next) {
          if (err)
            setErrorLogs(apiType,"compOffEnabled","GET",{}," (" + err.errno + ") " + err.sqlMessage,
              null,   companyName, dbCon   );
          if (results && results[0] && results[0][0])
            res(
              results[0][0].comp_off_enabled
                ? results[0][0].comp_off_enabled
                : 0
            );
          else res(null);
        }
      );
    } catch (e) {
      console.log("catch e", e);
      rej(e);
    }
  });
}

async function setErrorLogs(
  moduleName,
  functionName,
  requestMethod,
  requestParams,
  response,
  statusVal,
  companyName,
  dbCon = null
) {
  try {
    if (!companyName || companyName === "") return;
    if(!(functionName == 'getCrmImageCapturedAsync' && connectionParams.tag !== 'production'))
      console.log( "setErrorLogs",moduleName, functionName, requestMethod, requestParams, response, statusVal, companyName );
    if (!dbCon)
      dbCon = await connection.checkAndEstablishDBConnection(companyName, true);
    if (dbCon && !dbCon.succes) {
      console.log("setErrorLogs dbCon", dbCon, {
        companyName: companyName,
        dbName: dbCon &&  dbCon.dbName ? dbCon.dbName:'',
        module: moduleName,
        function: functionName,
        response: response,
      });
    } else {
      dbCon[companyName].query(
        "CALL `set_error_logs` (?,?,?,?,?,?)",
        [
          moduleName,
          functionName,
          requestMethod,
          typeof requestParams === "object"
            ? JSON.stringify(requestParams)
            : requestParams,
          typeof response === "object" ? JSON.stringify(response) : response,
          statusVal,
        ],
        async function (err, result, fields) {
          if (err)
            console.log(err, {
              companyName: companyName,
              dbName:dbCon && dbCon.dbName? dbCon.dbName:null,
              module: moduleName,
              function: functionName,
              response: response,
            });
          return { status: result ? true : false };
        }
      );
    }
  } catch (e) {
    console.log(e, {
      companyName: companyName,
      dbName:dbCon && dbCon.dbName? dbCon.dbName:null,
      module: moduleName,
      function: functionName,
      response: response,
    });
    return e;
  }
}

async function getCommonSideNavigation(req, res) {
  let companyName = req.body.companyName || "";
  let empid = req.body.empid
 
  try {
    let params = req.body ? { empid: req.body.empid } : {};
    let compOff = await execProcedureOnDb( "is_comp_off_enabled",{ employee_id:  (req.body && req.body.empid)? req.body.empid:0 }, companyName  );

    let is_comp_off_enabled = compOff && compOff.result && compOff.result[0] && compOff.result[0].comp_off_enabled === 0 ? 0 : 1;

    let self = "Employee";
    let results = req.body.companyName == 'spryple_dev' ? await execProcedureOnDb(
      "get_screens_for_employee",
      params,
      companyName
    ) : await execProcedureOnDb(
      "get_screens_for_employee_ml",
      params,
      companyName
    )
    let isolated_results = await execProcedureOnDb("get_crm_isolated_screens_for_employee", params, companyName);

    if (results.err) {
      res.send({ status: false, message: results.err });
    } else if (results.result) {
      let result = results.result;
      if (result && result.length > 0) {
        for (let i = 0; i < result.length; i++) {
          result[i].displayStatus = false;
          result[i].parentRoles = [];
          result[i].children = [];
          if (i === 0) {
            result[i].companyName = companyName;
            result[i].employee_id = req.body.empid;
          }
          if (result[i].menu_items) {
            result[i].menu_items = JSON.parse(result[i].menu_items);
           
            if ( isolated_results && isolated_results.result && isolated_results.result[0].module_id === result[i].id ) {
              if (isolated_results.result[0].menu_items) {
                let isolated_menu_items = JSON.parse(isolated_results.result[0].menu_items );

                for (let j = 0; j < isolated_menu_items.length; j++) {
                  result[i].menu_items.push(isolated_menu_items[j]);
                }
              }
            }

            result[i].parentRoles = result[i].menu_items.map((v) => v.role_name).filter((value, index, self) => self.indexOf(value) === index);
            for (let pr = 0; pr < result[i].parentRoles.length; pr++) {
              result[i].children[pr] = {
                displayName: result[i].parentRoles[pr],
                isOpen: !!( result[i].parentRoles[pr] === self ||  result[i].parentRoles[pr] === "SuperAdmin" ),
                subChildren: [],
              };
              result[i].menu_items.sort((a, b) => a.menu_order - b.menu_order);
              for (let j = 0; j < result[i].menu_items.length; j++) {
                if ( result[i].parentRoles[pr] ===  result[i].menu_items[j].role_name) {
                  result[i].menu_items[j].status = 1;
                  result[i].menu_items[j].functionalities = result[i].menu_items[j].functionalities ? JSON.parse(result[i].menu_items[j].functionalities) : {};
                  if ( result[i].menu_items[j].routename.toString().toLowerCase().includes("compoff") ) {
                    result[i].menu_items[j].status = is_comp_off_enabled;
                  }
                  result[i].children[pr].subChildren.push(result[i].menu_items[j]);
                }
              }
            }
          } else result[i].menu_items = {};
        }
        res.send({data: result,compOffEnabled: is_comp_off_enabled, status: true,  });
      }
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    await setErrorLogs( apiType, "getCommonSideNavigation", "GET", req.body, e.message, null, companyName,  null  );
    res.send({ status: false, Message: e.message });
  }
}

async function execProcedureOnDb( procedure_name, userInput,companyName = null,requestMethod = "GET",resultsArray = 0) {
  let paramsString = "";
  let count = 0;
  let paramsArray = [];
  let dbCon = null,
    response = { status: true };
  try {
    if (userInput && userInput.companyName) {
      if (!companyName)  companyName =  userInput && userInput.companyName ? userInput.companyName : null;
          delete userInput.companyName;
    }

    if (companyName) {
      dbCon = await connection.checkAndEstablishDBConnection(companyName, true);
      if (dbCon && !dbCon.succes) {
        setErrorLogs( apiType, procedure_name, requestMethod, userInput ? userInput : {}, dbCon, null, companyName, dbCon );
        return { status: false, err: "dbName not found" };
      } else {
        dbName = dbCon && dbCon.dbName? dbCon.dbName:null;
        if (typeof userInput == "object") {
          for (let key in userInput) {
            if (key !== "companyName") {
              paramsString = paramsString + (count === 0 ? "(" : "") + (count > 0 ? "," : "") + "?";
              if (Array.isArray(userInput[key])) {
                paramsArray.push(JSON.stringify(userInput[key][1]));
              } else paramsArray.push(userInput[key]);
              count++;
            }
          }
          paramsString = paramsString + (paramsString && paramsString.toString().length ? ")" : "");
        }
        if (typeof userInput == "string") {
          paramsString = "(?)";
          paramsArray.push(userInput);
        }
        let data = await execProcedureOnDbPromise(procedure_name, paramsString, paramsArray, companyName, requestMethod, dbCon );
        if (data) {
          if (data.err) {
            response.err = data.err;
            response.status = false;
            setErrorLogs(apiType, procedure_name,  requestMethod, userInput ? JSON.stringify(userInput) : {}, response, null, companyName, dbCon);
            response.message = "Unable to get Data.";           
          }
          if (data.results) {
            if(resultsArray) response.result =  data.results ? data.results : null;
              else response.result =  data.results && data.results[0] ? data.results[0] : null;
          }
        } else {
          response.status = false;
          response.err = "Connection Error.";
        }
      }
    } else {
      response.status = false;
      response.err = "companyName not found";
    }
    return response;
  } catch (e) {
    setErrorLogs( apiType, procedure_name,requestMethod,userInput ? JSON.stringify(userInput) : {}, e.message, null, companyName, dbCon );
    console.log(e.message);
    response.err = e.message;
    return response;
  }
}


function execProcedureOnDbPromise(procedure_name, paramsString, paramsArray, companyName, requestMethod, dbCon) {
  let conn = null;
  return new Promise((res, rej) => {
    try {
    if (!dbCon || !dbCon[companyName] || typeof dbCon[companyName].getConnection !== "function") {      
      setErrorLogs( apiType, "execProcedureOnDbPromise-" + procedure_name, requestMethod, paramsArray ? JSON.stringify(paramsArray) : {}, "Invalid DB pool", null,companyName,dbCon );
     res({ err: new Error("Invalid DB pool"), results: null });
    }
    // (environment !== "PROD")?  console.log( new Date(),  "CALL `" + procedure_name + "` " + paramsString, paramsArray ):null;    

    dbCon[companyName].getConnection((getErr, connection) => {
      if (getErr) {
        setErrorLogs( apiType, "execProcedureOnDbPromise-" + procedure_name,requestMethod,paramsArray ? JSON.stringify(paramsArray) : {}, getErr, null, companyName, dbCon );
        return rej(getErr);
      }
      conn = connection;
      let starttime = new Date();
      conn.query( "CALL `" + procedure_name + "` " + paramsString, paramsArray, (err, results) => {        
           let processtime = ((new Date() - starttime)/1000).toFixed(2);
           if(processtime > 5)
              console.log(new Date(),' Process time in database: ',processtime,' seconds.','(',companyName,' - ',procedure_name,')');
           
          if (err) {
            setErrorLogs( apiType,  "execProcedureOnDbPromise-" + procedure_name, requestMethod, paramsArray ? JSON.stringify(paramsArray) : {}, err,  null, companyName, dbCon );
            // Fatal connection → destroy it
            if (err.fatal) {   try {     conn.destroy();  conn = null;  console.log('connection destroyed ');   } catch (e) {  console.log('Error in connection: ',e);  }     }             
          }    
          res({ err: err, results: results });
        }
      );
    });
   
      // dbCon[companyName].query(  "CALL `" + procedure_name + "` " + paramsString,  paramsArray, async function (err, results, next) {
      //     if (err) {
      //       console.log(err);
      //       if (err.code && err.code == "PROTOCOL_ENQUEUE_AFTER_FATAL_ERROR") {
      //         console.log("err.code ", err.code);
      //       }
      //       console.log( new Date(), "  CALL `" + procedure_name + "` " + paramsString, paramsArray, "  companyName:", companyName );
      //       setErrorLogs( apiType,  "execProcedureOnDbPromise-" + procedure_name, requestMethod, paramsArray ? JSON.stringify(paramsArray) : {}, err, null, companyName,  dbCon );
      //     }
      //     res({ err: err, results: results });
      //   }
      // );
    } catch (e) {
      console.log(  new Date(),"  CALL `" + procedure_name + "` " + paramsString, paramsArray, "  companyName:",  companyName  );
      console.log("catch e", e);
      rej(e);
    }
  }).finally(() => {
    // ✅ finally runs AFTER resolve/reject
    if (conn) {   
      try {   
        conn.release();  } 
      catch (e) {  
          console.error("conn.release failed", e);   
      }  
      }
  });
} 
 
// async function getAllDataBases(req, res) {
//   let dbName = await getDatebaseName("spryple_dev");
//   let companyName = "spryple_dev";
//   try {
//     var listOfConnections = {};
//     if (dbName) {
//       listOfConnections = connection.checkExistingDBConnection(companyName);
//       if (!listOfConnections.succes) {
//         listOfConnections[companyName] = await connection.getNewDBConnection(
//           companyName,
//           dbName
//         );
//       }
//       listOfConnections[companyName].query(
//         "CALL `get_all_database_names` ()",
//         async function (err, result, fields) {
//           if (err) {
//             // console.log({message:'Unable to get data',status: 400 ,data:[]})
//             let errorLogArray = {
//               service: "Common Script API",
//               function: "getAllDataBases",
//               method: "GET",
//               request: "",
//               response: e.message,
//               companyName: companyName,
//               dbName: dbName,
//             };
//             //console.log(errorLogArray);
//             res.send({
//               message: "Error in getting data",
//               status: 400,
//               data: errorLogArray,
//             });
//           } else if (result && result[0] && result.length > 0) {
//             //console.log("length",result[0].length);
//             //console.log({message:'Getting data successfully',status: 200 ,data: result[0] });
//             result[0].forEach(async (element) => {
//               console.log("Element", element.db_name);
//               await newSqlCustomScript(element.db_name);
//             });
//             res.send({
//               message: "Getting data successfully",
//               status: 200,
//               data: result[0],
//             });
//           } else {
//             res.send({ message: "Unable to get data", status: 400, data: [] });
//           }
//         }
//       );
//     } else {
//       console.log({
//         status: 400,
//         message: "Database Name is missed",
//         data: [],
//       });
//     }
//   } catch (e) {
//     let errorLogArray = {
//       service: "Common Script API",
//       function: "getAllDataBases",
//       method: "GET",
//       request: "",
//       response: e.message,
//       companyName: companyName,
//       dbName: dbName,
//     };
//     console.log(errorLogArray);
//   }
// }
// function newSqlCustomScript(dbName) {
//   var data = [];
//   var path = "patch.sql";
//   dynamicCon.changeUser({ database: dbName }, function (err) {
//     if (err) throw err;
//     var callback = function (arg) {
//       var query = arg.replace(
//         /{{[ ]{0,2}([a-zA-Z0-9\.\_\-]*)[ ]{0,2}}}/g,
//         function (str, mch) {
//           return data[mch];
//         }
//       );
//       query = query
//         .toString()
//         .replace(/DELIMITER ;?;/gm, "")
//         .replace(/;;/gm, ";");
//       dynamicCon.query(query, function (err, rows) {
//         if (!err) {
//           console.log("Script Run successfully on " + dbName);
//           let message = "Script Run successfully on " + dbName;
//           return message;
//         } else {
//           console.log({ error: err, databaseName: dbName });
//           message = { error: err, databaseName: dbName };
//           return message;
//         }
//       });
//     };

//     fs.readFile(path, "utf8", function (err, data) {
//       if (!err) {
//         console.log("scdcs");
//         callback(data);
//       } else {
//         callback(err);
//       }
//     });
//   });
// }


async function getFrequentlyAskedQuestions(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
    let companyName = dbName;
    var listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `get_frequently_asked_questions` (?,?)",
        [req.body.module_id_value, req.body.role_id_value],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message:'API call failed' });
            setErrorLogs( apiType,"get_frequently_asked_questions","POST",req.body,err.sqlMessage,null,companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false , message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs( apiType,"get_frequently_asked_questions","POST",req.body,e.message,null,companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}


/** update Employee Logins For Admin */
async function updateEmployeeLoginsForAdmin(req, res) {
  try {
    let dbName = await getDatebaseName(req.body.companyCode);
    let companyName = req.body.companyCode;
    let employee_id_value = req.body.empid;
    let user_name_value = req.body.username;
    let password_value = req.body.password;
    let statusType = req.body.type;
    let empMail = req.body.empEmail;
    var listOfConnections = {};

   if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `update_employee_logins_for_admin` (?,?,?)",[employee_id_value, user_name_value, password_value],

        async function (err, result, fields) {
          if (err) {
            setErrorLogs( apiType,"update_employee_logins_for_admin","POST",req.body,err.sqlMessage,null,companyName);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0][0] });
            
              if(empMail !=null && empMail !=''){
                if(statusType == 'username'){
                  email_templates.sendEmailToEmployeeAboutUserNameReset(req.body);
                
                } else if(statusType == 'password') {
                  email_templates.sendEmailToEmployeeAboutPasswordReset(req.body);
               
                } else if(statusType == 'both'){
                  email_templates.sendEmailToEmployeeAboutBothReset(req.body);
                }
              }

            } else {
              res.send({ status: false, data: [] });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }

  } catch (e) {
    setErrorLogs( apiType,"update_employee_logins_for_admin","POST",req.body, e.message,null,companyName);
  }
}

async function getErrorMessagesforLeave(req, res) {
  try {
    let dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    var listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `geterrormessages` (?,?,?)",
        [req.body.code, req.body.pagenumber, req.body.pagesize],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message:'API call failed' });
            setErrorLogs( apiType,"geterrormessages","POST",req.body,err.sqlMessage,null,companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.send({ status: false, data: [] });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs( apiType,"geterrormessages","POST",req.body,e.message,null,companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}



async function executeStoredProcedure(req, procedureName, params,method) {
  try {
    let companyName  = req.companyName;
    let dbName = await getDatebaseName(companyName);

    if (!dbName) {
      throw new Error("Database Name is missing");
    }

    let listOfConnections = connection.checkExistingDBConnection(companyName);
    if (!listOfConnections.succes) {
      listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
    }

    return new Promise((resolve, reject) => {
      listOfConnections[companyName].query(
        `CALL \`${procedureName}\` (${params.map(() => "?").join(",")})`,
        params,
        async function (err, result) {
          if (err) {
            setErrorLogs(apiType, procedureName, method, req, err.sqlMessage, null, companyName);
            return reject({status: false, message: "API call failed" });
          }
          resolve(result);
        }
      );
    });
  } catch (e) {
    let { companyName } = req.companyName;
    setErrorLogs(apiType, procedureName, method, req, e.message, null, companyName);
    throw { status: false, message: "Internal server procedure error" };
  }
}


function decryptData(encryptedData) {
  const secretKey = "a3fcb1234b5c6d789e0f12a3b4567890a3fcb1234b5c6d789e0f12a3b4567890"; // Should be the same as in Angular
  const bytes = CryptoJS.AES.decrypt(encryptedData, secretKey);
  const decryptedData = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
  return decryptedData;
}

/*** maindashboard api's */

/**getNewExitEmployeeCountByMonth */
async function getNewExitEmployeeCountByMonth(req, res) {
    try {
        let  dbName = await getDatebaseName(req.params.companyName);
        let companyName = req.params.companyName;
        let listOfConnections = {};
        if(dbName) {
            listOfConnections= connection.checkExistingDBConnection(companyName)
        if(!listOfConnections.succes) {
            listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
        }
            listOfConnections[companyName].query("CALL `get_new_exit_employee_count_by_month` (?)", [req.params.date],
                function (err, result, fields) {
            if(result && result.length > 0){
                res.send({data: result[0], status: true});
            }else{
              res.status(200).send({ status: false , message: noData });
            }
        });

    }else {
            res.send({status: false,Message:'Database Name is missed'})
    } }
    catch (e) {
        console.log('getNewExitEmployeeCountByMonth :',e)

    }

}

/**get Department Wise Employee Count By Location */
async function getDepartmentWiseEmployeeCountByLocation(req, res) {
    try {
        let  dbName = await getDatebaseName(req.params.companyName);
        let companyName = req.params.companyName;
        let listOfConnections = {};
        if(dbName) {
            listOfConnections= connection.checkExistingDBConnection(companyName)
        if(!listOfConnections.succes) {
            listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
        }
            listOfConnections[companyName].query("CALL `get_department_wise_employee_count_by_location` (?)", [req.params.deptId],
                function (err, result, fields) {
            if(result && result.length > 0){
                res.send({data: result[0], status: true});
            }else{
              res.status(200).send({ status: false , message: noData });
            }
        });

    }else {
            res.send({status: false,Message:'Database Name is missed'})
    } }
    catch (e) {
        console.log('getDepartmentWiseEmployeeCountByLocation :',e)

    }

}

/**get Location Wise Employee Count */
async function getLocationWiseEmployeeCount(req,res) {
    let  dbName = await getDatebaseName(req.params.companyName);
        let companyName = req.params.companyName;
    try {
        let listOfConnections = {};
        if(dbName) {
            listOfConnections= connection.checkExistingDBConnection(companyName)
        if(!listOfConnections.succes) {
            listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
        }
            listOfConnections[companyName].query("CALL `get_location_wise_employee_count` ()", [],
            function (err, result, fields) {
            if(result && result.length > 0){
                res.send({data: result[0], status: true});
            }else{
              res.status(200).send({ status: false , message: noData });
            }
        });

    }else {
            res.send({status: false,Message:'Database Name is missed'})
    } }
    catch (e) {
        console.log('getLocationWiseEmployeeCount :',e)

    }

}

/**get Attendance Employees Count By Date */
async function getAttendanceEmployeesCountByDate(req, res) {
    try {
        let  dbName = await getDatebaseName(req.params.companyName);
        let companyName = req.params.companyName;
        let listOfConnections = {};
        if(dbName) {
            listOfConnections= connection.checkExistingDBConnection(companyName)
        if(!listOfConnections.succes) {
            listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
        }
            listOfConnections[companyName].query("CALL `get_attendance_employees_count_by_date` (?)", [req.params.date],
                function (err, result, fields) {
            if(result && result.length > 0){
                res.send({data: result[0], status: true});
            }else{
              res.status(200).send({ status: false , message: noData });
            }
        });

    }else {
            res.send({status: false,Message:'Database Name is missed'})
    } }
    catch (e) {
        console.log('getAttendanceEmployeesCountByDate :',e)

    }

}

/**get Leaves Types Count By Month */
async function getLeavesTypesCountByMonth(req, res) {
    try {
        let  dbName = await getDatebaseName(req.params.companyName);
        let companyName = req.params.companyName;
        let listOfConnections = {};
        if(dbName) {
            listOfConnections= connection.checkExistingDBConnection(companyName)
        if(!listOfConnections.succes) {
            listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
        }
            listOfConnections[companyName].query("CALL `get_leave_requests_count_by_date` (?)", [req.params.date],
                function (err, result, fields) {
            if(result && result.length > 0){
                res.send({data: result[0], status: true});
            }else{
              res.status(200).send({ status: false , message: noData });
            }
        });

    }else {
            res.send({status: false,Message:'Database Name is missed'})
    } }
    catch (e) {
        console.log('getLeavesTypesCountByMonth :',e)

    }

}

/**get Department Wise Employee Count By Shift */
async function getDepartmentWiseEmployeeCountByShift(req, res) {
    try {
        let  dbName = await getDatebaseName(req.params.companyName);
        let companyName = req.params.companyName;
        let listOfConnections = {};
        if(dbName) {
            listOfConnections= connection.checkExistingDBConnection(companyName)
        if(!listOfConnections.succes) {
            listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
        }
            listOfConnections[companyName].query("CALL `get_department_wise_employee_count_by_shift` (?)", [req.params.shiftId],
                function (err, result, fields) {
            if(result && result.length > 0){
                res.send({data: result[0], status: true});
            }else{
              res.status(200).send({ status: false , message: noData });
            }
        });

    }else {
            res.send({status: false,Message:'Database Name is missed'})
    } }
    catch (e) {
        console.log('getDepartmentWiseEmployeeCountByShift :',e)

    }

}

/**get Department Wise Leaves Count By Month */
async function getDepartmentWiseLeavesCountByMonth(req, res) {
    try {
        let  dbName = await getDatebaseName(req.params.companyName);
        let companyName = req.params.companyName;
        let listOfConnections = {};
        if(dbName) {
            listOfConnections= connection.checkExistingDBConnection(companyName)
        if(!listOfConnections.succes) {
            listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
        }
            listOfConnections[companyName].query("CALL `get_department_wise_leaves_count_by_month` (?)", [req.params.date],
                function (err, result, fields) {
            if(result && result.length > 0){
                res.send({data: result[0], status: true});
            }else{
              res.status(200).send({ status: false , message: noData });
            }
        });

    }else {
            res.send({status: false,Message:'Database Name is missed'})
    } }
    catch (e) {
        console.log('getDepartmentWiseLeavesCountByMonth :',e)

    }

}

/**get Department Wise Monthly Salaries */
async function getDepartmentWiseMonthlySalaries(req, res) {
    try {
        let  dbName = await getDatebaseName(req.params.companyName);
        let companyName = req.params.companyName;
        let listOfConnections = {};
        if(dbName) {
            listOfConnections= connection.checkExistingDBConnection(companyName)
        if(!listOfConnections.succes) {
            listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
        }
            listOfConnections[companyName].query("CALL `get_department_wise_monthly_salaries` (?)", [req.params.date],
                function (err, result, fields) {
                    if(err){
                      res.status(500).send({ status: false, message:procedureError });
                      setErrorLogs( apiType,"get_department_wise_monthly_salaries","GET",req.params,err.sqlMessage,null,companyName);
                    }else{
                        if(result && result.length > 0){
                            res.send({data: result[0], status: true});
                        }else{
                          res.status(200).send({ status: false , message: noData });
                        }
                    }
                   
        });

    }else {
            res.send({status: false,Message:'Database Name is missed'})
    } }
    catch (e) {
        console.log('get_department_wise_monthly_salaries :',e)

    }

}
/**get Leaves Types Count By Month */
async function getPendingAndRejectedLeaves(req, res) {
    try {
        let  dbName = await getDatebaseName(req.params.companyName);
        let companyName = req.params.companyName;
        let listOfConnections = {};
        if(dbName) {
            listOfConnections= connection.checkExistingDBConnection(companyName)
        if(!listOfConnections.succes) {
            listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
        }
            listOfConnections[companyName].query("CALL `get_pending_and_rejected_leaves` ()",
                function (err, result, fields) {
             if(result && result.length > 0){
                res.send({data: result[0], status: true});
            }else{
              res.status(200).send({ status: false , message: noData });
            }
        });

    }else {
            res.send({status: false,Message:dbError})
    } }
    catch (e) {
        console.log('getPendingAndRejectedLeaves :',e)

    }

}


/**************** new merging code *******************/

async function execFunctionOnDb(  function_name, userInput,  companyName = null) {
  let paramsArray = [];
  let dbCon = null, response = { status: true };
  try {
    if (userInput && userInput.companyName) {
      if (!companyName)   companyName = userInput && userInput.companyName ? userInput.companyName : null;
        delete userInput.companyName;
    }

    if (companyName) {
      dbCon = await connection.checkAndEstablishDBConnection(companyName, true);
      if (dbCon && !dbCon.succes) {
        setErrorLogs(apiType, function_name, "GET", userInput ? userInput : {},dbCon, null, companyName, dbCon );
        return { status: false, err: "dbName not found" };
      } else {
        dbName = dbCon && dbCon.dbName? dbCon.dbName:null;
        if (typeof userInput == "object") {
          for (let key in userInput) {
             (key !== "companyName") ? ((Array.isArray(userInput[key])) ? paramsArray.push(JSON.stringify(userInput[key][1])): paramsArray.push(userInput[key])):null;
            }
          }
      }

        if (typeof userInput == "string") {
          paramsArray.push(userInput);
        }
        let data = await execFunctionOnDbPromise(function_name,  paramsArray, companyName, dbCon);
        if (data) {
          if (data.err) {
            response.err = data.err;
            response.status = false;
            setErrorLogs(apiType, function_name, "GET", userInput ? JSON.stringify(userInput) : {},  response, null, companyName, dbCon);
            response.message = "Unable to get Data.";           
          }
          if (data.results) {
            response.result =  data.results && data.results[0] ? data.results[0] : null;
          }
        } else {
          response.status = false;
          response.err = "Connection Error.";
        }
      }
     else {
      response.status = false;
      response.err = "companyName not found";
    }
    return response;
  } catch (e) {
    setErrorLogs(apiType, procedure_name, "GET", userInput ? JSON.stringify(userInput) : {}, e.message,null,companyName, dbCon);
    console.log(e.message);
    response.err = e.message;
    return response;
  }
}

function execFunctionOnDbPromise(  function_name, paramsArray,  companyName, dbCon = null) {
  return new Promise((res, rej) => {
    try {       
      dbCon[companyName].query( `SELECT \`${function_name}\`(${paramsArray.map(() => '?').join(', ')}) AS result`,  paramsArray,  async function (err, results, next) {
          if (err) {
            console.log(err);
            setErrorLogs(apiType, "execFunctionOnDbPromise-" + function_name,'GET',JSON.stringify(paramsArray||[]), err,null, companyName,dbCon);
          }
          res({ err: err, results: results });
        });
    } catch (e) {      
      console.log("catch e", e);
      rej(e);
    }
  });
}


async function isEmailValid(email) {
  let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(email)) return false;

  let domain = email.split('@')[1];
  return new Promise((resolve) => {
    dns.resolveMx(domain, (err, addresses) => {
      resolve(!err && addresses && addresses.length > 0);
    });
  });
}
async function getFormattedDate(date = null){
  let currentDate = date ? (new Date(date)):(new Date());
  // Extract date and time components
  let year = currentDate.getFullYear();
  let month = String(currentDate.getMonth() + 1).padStart(2, '0'); // Months are zero-based
  let day = String(currentDate.getDate()).padStart(2, '0');
  let hours = String(currentDate.getHours()).padStart(2, '0');
  let minutes = String(currentDate.getMinutes()).padStart(2, '0');
  let seconds = String(currentDate.getSeconds()).padStart(2, '0');
  // Create a formatted string without timezone information
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}


async function executeProcedure({
  req,
  res,
  companyName,
  procedure,
  parameters,
  procedureName,
  methodType,
  apiType
}) {
  try {
    const dbName = await getDatebaseName(companyName);

    if (!dbName) {
      res.status(400).send({ status: false, message: 'Database Name is missing' });
      return { success: false };
    }

    let listOfConnections = connection.checkExistingDBConnection(companyName);
    if (!listOfConnections.succes) {
      listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
    }

    const dbConn = listOfConnections[companyName];

    return new Promise((resolve) => {
      dbConn.query(`CALL ${procedure}`, parameters, (err, result) => {
        if (err) {
               if (methodType == 'POST') {
            setErrorLogs(apiType, procedureName, methodType, req.body, err.sqlMessage, null, companyName);
          } else {
            setErrorLogs(apiType, procedureName, methodType, req.params, err.sqlMessage, null, companyName);
          }
          res.status(500).send({ status: false, message: procedure_error });
          return resolve({ success: false });
        }

        return resolve({ success: true, result });
      });
    });

  } catch (error) {
    setErrorLogs(apiType, procedureName, methodType, req.body, error.message, null, companyName);
    res.status(500).send({ status: false, message: catch_error });
    return { success: false };
  }
}

async function isExtraHoursSubmissionEnabled(req, res) {
  try {
    const companyName = req.params.companyName;
    const value = req.params;
    const parameters = [];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'is_extra_hours_submission_enabled()',
      parameters,
      procedureName: 'is_extra_hours_submission_enabled',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "is_extra_hours_submission_enabled", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }

}
