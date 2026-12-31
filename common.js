var bodyParser = require("body-parser");
var express = require("express");
var app = new express();
var fs = require("fs");
var path = require("path");
var fileUpload = require("express-fileupload");
var nodemailer = require("nodemailer");
var dns = require('dns');
var mysql = require("mysql");
const { spawn } = require("child_process");
const jwt = require("jsonwebtoken");
var readline = require("readline");
const apiType = "COMMONAPI";
app.use(
  bodyParser.urlencoded({
    limit: "5mb",
    extended: true,
  })
);
var connection = require("./config/databaseConnection");
var connectionParams = connection.get_selected_con();
const spryple_short = connection.getSprypleShortCode();
//var dynamicCon = connection.dynamciDataBaseConnection();
// var pdf = require("pdf-creator-node");
// var handlebars = require("handlebars");
const environment = connection.get_environment();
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
var con_params = connection.get_selected_con();
module.exports = {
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
  getMinUserForPlan: getMinUserForPlan,
  getAllModules: getAllModules,
  Validateemail: Validateemail,
  setSprypleClient: setSprypleClient,
  setPlanDetails: setPlanDetails,
  getUnmappedPlans: getUnmappedPlans,
  getSpryplePlanCostDetails: getSpryplePlanCostDetails,
  contactUsFormMail: contactUsFormMail,
  getPayments: getPayments,
  getSprypleClients: getSprypleClients,
  addUsers: addUsers,
  getRenewalDetails: getRenewalDetails,
  getClientPlanDetails: getClientPlanDetails,
  getUsers: getUsers,
  enableRenewButton: enableRenewButton,
  renewUsers: renewUsers,
  addUsersDisplayInfo: addUsersDisplayInfo,
  renewUsersDisplayInformation: renewUsersDisplayInformation,
  getClientPaymentDetails: getClientPaymentDetails,
  changeClientPlan: changeClientPlan,
  getClientDetails: getClientDetails,
  agreement: agreement,
  getUnverifiedSprypleClient: getUnverifiedSprypleClient,
  getSpryplePlanDetailsById: getSpryplePlanDetailsById,
  getSprypleClientDetailsByClientId: getSprypleClientDetailsByClientId,
  getPaymentsDetailsByClientId: getPaymentsDetailsByClientId,
  getPaymentInvoiceDataByPaymentid: getPaymentInvoiceDataByPaymentid,
  getAllSprypleClientDetails: getAllSprypleClientDetails,
  getSprypleActivationsCountByMonth: getSprypleActivationsCountByMonth,
  getSprypleActivationsCountByYear: getSprypleActivationsCountByYear,
  getSprypleClientsStatusWiseCount: getSprypleClientsStatusWiseCount,
  getRevenueByMonth: getRevenueByMonth,
  setSprypleClientPlanPayment: setSprypleClientPlanPayment,
  getYearWiseClientsCount: getYearWiseClientsCount,
  getMonthWiseClientsCountByYear: getMonthWiseClientsCountByYear,
  getClientSubscriptionDetails: getClientSubscriptionDetails,
  getActiveEmployeesCount: getActiveEmployeesCount,
  getScreensForSuperAdmin: getScreensForSuperAdmin,
  paymentFailedMail: paymentFailedMail,
  getActiveModules: getActiveModules,
  renewUsersDisplayInformationAmount: renewUsersDisplayInformationAmount,
  resumeSubscriptionDisplayInfo: resumeSubscriptionDisplayInfo,
  resumeSubscription: resumeSubscription,
  subscriptionRenewalReminder: subscriptionRenewalReminder,
  addUserSubscriptionEmail: addUserSubscriptionEmail,
  subscriptionRenewalEmail: subscriptionRenewalEmail,
  getListOfYears: getListOfYears,
  getSpryplePlansForConfiguration: getSpryplePlansForConfiguration,
  getSpryplePlanDetailsByPlanId: getSpryplePlanDetailsByPlanId,
  compOffEnabled: compOffEnabled,
  setErrorLogs: setErrorLogs,
  execProcedureOnDb: execProcedureOnDb,
  //getAllDataBases: getAllDataBases,
  //newSqlCustomScript: newSqlCustomScript,
  getFrequentlyAskedQuestions: getFrequentlyAskedQuestions,
  updateEmployeeLoginsForAdmin:updateEmployeeLoginsForAdmin,
  getErrorMessagesforLeave:getErrorMessagesforLeave,
  execFunctionOnDb:execFunctionOnDb,
  isEmailValid:isEmailValid,
  getFormattedDate:getFormattedDate
};
/**generate JWT token  */
function generateJWTToken(info) {
  return new Promise((res, rej) => {
    try {
      res(
        jwt.sign({ id: info.id, email: info.email }, require("./jwtSecret"), {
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
        expirydate = subscriptiondata.data[0].valid_to;
        subscribedUserCount = subscriptiondata.data[0].user_count;
        activeUserCount = actUserCount.data[0].active_employees_count;
        client_Id = subscriptiondata.data[0].client_id;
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
/*get All Modules*/
async function getAllModules(req, res) {
  try {
    if (true) {
      con.query(
        "CALL `getmastertable` (?,?,?,?)",
        ["modulesmaster", null, 0, 0],
        async function (err, result, next) {
          if (result && result.length > 0) {
            res.send({ data: result[0], status: true });
          } else {
            res.send({ status: false });
          }
        }
      );
    } else {
      res.send({ status: false, message: "Database Name is missed" });
    }
  } catch (e) {
    console.log("setSpryplePlan", e);
  }
}
/**getMinUserForPlan for plan details */
async function getMinUserForPlan(req, res) {
  try {
    // let  dbName = await getDatebaseName('spryple_hrms');
    // let companyName = 'spryple_hrms';
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
    let listOfConnections = {};
    if (true) {
      //     listOfConnections= connection.checkExistingDBConnection(companyName)
      // if(!listOfConnections.succes) {
      //     listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
      // }
      con.query(
        "CALL `get_min_user_for_plan` (?)",
        [req.params.planid],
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
    console.log("getEmployeeInformation :", e);
  }
}

async function Validateemail(req, res) {
  let companyCode = req.body.company_code_value;
  let email = req.body.company_email_value;
  // let companyName = 'spryple_hrms';
  // let  dbName = await getDatebaseName('spryple_hrms');
  let validatecompanycode = await validateCompanyCode(companyCode, email);
  if (validatecompanycode) {
    try {
      if (true) {
        con.query(
          "CALL `set_unverified_spryple_client` (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
          [
            req.body.company_name_value,
            req.body.company_code_value,
            req.body.company_size_value,
            req.body.number_of_users_value,
            req.body.plan_id_value,
            req.body.industry_type_pm,
            req.body.industry_type_value_pm,
            req.body.mobile_number_value,
            req.body.company_email_value,
            req.body.contact_name_value,
            req.body.company_address1_value,
            req.body.company_address2_value,
            req.body.country_id_value,
            req.body.state_id_value,
            req.body.city_id_value,
            req.body.pincode_value,
            req.body.gst_number_value,
            req.body.agree_to_terms_and_conditions_value,
            req.body.steps_completed_value,
            req.body.id_value,
            req.body.created_by_value,
          ],
          function (err, result, fields) {
            if (err) {
              res.send({ status: false, message: "Unable to add " });
            } else {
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
                  companycode: companyCode,
                  email: email,
                  Planid: 1,
                  PlanName: "Standard Plan",
                  Date: new Date(),
                })
              ).toString("base64");
              /**Local */
              var url = global_url + "sign-up/" + token;
              /**QA */
              var html = `<html>
        <head>
        <title>Candidate Form</title></head>
        <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
        <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
        <p style="color:black">Dear Customer,</p>
        <p style="color:black">We are excited to have you sign up with Spryple and are looking forward to work with you. Click on the link below to complete your registration process. Please fill your details and submit the form.<b></b></p>
        <p style="color:black"> <a href="${url}" >${url} </a></p>   
        <p style="color:black"> <b>Note : </b>This link is valid only for 24 hours. Company short code is assigned on a first-come-first-serve basis and you may lose your short code once the link is expired. </p>
        <p style="color:black"> If you experience any issues when accessing the above link, please reach out to <b>contact@devorks.com</b>  </p>  
        <p style="color:black">Thank you!<br>Sales Team</p>
      
      
        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
        </div></body>
        </html> `;
              var mailOptions = {
                from: "no-reply@spryple.com",
                to: email,
                subject: "Welcome to Spryple",
                html: html,
              };
              transporter.sendMail(mailOptions, function (error, info) {
   
                if (error) {
                  console.log("validate email error--", error);
                  res.send({
                    status: false,
                    message: "Please enter a valid Email.",
                  });
                } else {
                  res.send({
                    status: true,
                    message:
                      "A link is sent to your email. Please use this link to proceed with adding your details and purchase of the application.",
                  });
                }
              });
            }
          }
        );
      }
    } catch (e) {
      console.log("employee_login", e);
    }
  } else {
    res.send({ status: false, message: "company code already exists." });
  }
}
/** client signup  */
async function setSprypleClient(req, res) {
  try {
    // var companyName = 'spryple_hrms';
    // let  dbName = await getDatebaseName('spryple_hrms');
    if (true) {
      con.query(
        "CALL `set_unverified_spryple_client` (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
        [
          req.body.company_name_value,
          req.body.company_code_value,
          req.body.company_size_value,
          req.body.number_of_users_value,
          req.body.plan_id_value,
          req.body.industry_type_pm,
          req.body.industry_type_value_pm,
          req.body.mobile_number_value,
          req.body.company_email_value,
          req.body.contact_name_value,
          req.body.company_address1_value,
          req.body.company_address2_value,
          req.body.country_id_value,
          req.body.state_id_value,
          req.body.city_id_value,
          req.body.pincode_value,
          req.body.gst_number_value,
          req.body.agree_to_terms_and_conditions_value,
          req.body.steps_completed_value,
          req.body.id_value,
          req.body.created_by_value,
        ],
        function (err, result, fields) {
          if (err) {
            console.log("set_unverified_spryple_client-error", err);
            res.send({ status: false });
          } else {
            res.send({ status: true });

            //     var transporter = nodemailer.createTransport({
            //         host: "smtp-mail.outlook.com", // hostname
            //         secureConnection: false, // TLS requires secureConnection to be false
            //         port: 587, // port for secure SMTP
            //         tls: {
            //             ciphers: 'SSLv3'
            //         },
            //         auth: {
            //             user: 'no-reply@spryple.com',
            //             pass: "<removed>"
            //         }
            //     });
            //     var token = (Buffer.from(JSON.stringify({ companycode:companyCode, email: toEmail}))).toString('base64')
            //     /**Local */
            //     var url = 'http://localhost:4200/#/Admin/upgrade-plan/' + token;

            // <head>
            // <title>Candidate Form</title></head>
            // <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
            // <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
            // <p style="color:black">Dear Customer,</p>
            // <p style="color:black">"We are excited to have you sign up with Spryple and are looking forward to work with you.Click on the link below,choose your plan and take subscription."<b></b></p>
            // <p style="color:black"> <a href="${url}" >${url} </a></p>
            // <p style="color:black"> If you experience any issues when accessing the above link, please reach out <b>hr@sreebtech.com</b>  </p>
            // <p style="color:black">Thank you!</p>
            // <p style="color:black">Spryple Team.</p>
            // <hr style="border: 0; border-top: 3px double #8c8c8c"/>
            // </div></body>
            // </html> `;
            //     var mailOptions = {
            //         from: 'no-reply@spryple.com',
            //         to: toEmail,
            //         subject: 'Subscription plan options',
            //         html: html
            //     };
            //    transporter.sendMail(mailOptions, function (error, info) {
            //         if (error) {
            //             res.send({ status: false ,message:"Please enter a valid Email."});
            //         }
            //         else {
            //             res.send({ status: true,message: "Verified your email.Please check your mail." });
            //         }
            //    });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    console.log("setSprypleClient :", e);
  }
}
/**setPlanDetails */
async function setPlanDetails(req, res) {
  try {
    if (true) {
      con.query(
        "CALL `set_plan_details` (?,?,?,?,?,?,?)",
        [
          req.body.plan_id_value,
          req.body.lower_range_value,
          req.body.upper_range_value,
          req.body.cost_per_user_monthly,
          req.body.cost_per_user_yearly,
          req.body.created_by_value,
          req.body.id_value,
        ],

        function (err, result, fields) {
       
          if (err) {
            console.log("set_plan_details-err--", err);
            res.send({ status: false, message: "Unable to add " });
          } else {
            res.send({ status: true, message: "inserted" });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    console.log("setPlanDetails", e);
  }
}

async function getUnmappedPlans(req, res) {
  try {
    // let  dbName = await getDatebaseName('spryple_hrms');
    // let companyName = 'spryple_hrms';
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;

    let listOfConnections = {};
    if (true) {
      con.query("CALL `get_unmapped_plans` ()", function (err, result, fields) {
        if (result && result.length > 0) {
          res.send({ data: result[0], status: true });
        } else {
          res.send({ status: false });
        }
      });
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    console.log("getEmployeeInformation :", e);
  }
}

async function getSpryplePlanCostDetails(req, res) {
  try {
    // let  dbName = await getDatebaseName('spryple_hrms');

    // let companyName = 'spryple_hrms';
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
    let listOfConnections = {};
    if (true) {
      con.query(
        "CALL `get_spryple_plan_cost_details` ()",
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
    console.log("getEmployeeInformation :", e);
  }
}

// validate_company_code
function validateCompanyCode(companycode, email) {
  return new Promise((res, rej) => {
    try {
      con.query(
        "CALL `validate_company_code` (?)",
        [companycode],
        function (err, results, next) {
         // console.log("data base exists--",results[0])
          if (err) {
            res(false);
          } else if (results[0][0].validity == 0) {
            res(true);
          } else {
            res(false);
          }
        }
      );
    } catch (e) {
      rej(e);
    }
  });
}

function contactUsFormMail(mailData, res) {
  let value = mailData.body;
  try {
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
    var html = `<html>
        <head>
        <title>Contact Form</title></head>
        <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
        <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
      
        <p style="color:black">${value.name},</p>
        <p style="color:black">${value.phone},</p>
        <p style="color:black">${value.email},</p>
        <p style="color:black">${value.message},</p>
  
        <p style="color:black">Thanks,</p>
        <p style="color:black">Spryple Mailer Team.</p>
        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
        </div>
        </body>
        </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: "contact@spryple.com",
      subject: "Contact us form details",
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        res.send({ status: false, message: "Failed To Sent  Mail" });
      } else {
        res.send({ status: true, message: "Mail Sent Successfully" });
      }
    });
  } catch (e) {
    res.send({ status: false, message: e.message });
  }
}

/** get subscription payment methods */
async function getPayments(req, res) {
  try {
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
    let listOfConnections = {};
    if (true) {
      con.query("CALL `get_payments` ()", function (err, result, fields) {
        if (result && result.length > 0) {
          res.send({ data: result[0], status: true });
        } else {
          res.send({ status: false });
        }
      });
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    console.log("getPayments :", e);
  }
}

/** get subscriptioned spryple clients */
async function getSprypleClients(req, res) {
  try {
    // let  dbName = await getDatebaseName('spryple_hrms');
    // let companyName = 'spryple_hrms';
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
    let listOfConnections = {};
    if (true) {
      con.query(
        "CALL `get_spryple_clients` ()",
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
    console.log("getSprypleClients :", e);
  }
}

/** post additional users */
async function addUsers(req, res) {
  try {
    let data = req.body;
    // var companyName = 'spryple_hrms';
    // let  dbName = await getDatebaseName('spryple_hrms');
    var companyName = spryple_short;
    let dbName = await getDatebaseName(spryple_short);
    let listOfConnections = {};
    if (true) {
      //     listOfConnections= connection.checkExistingDBConnection(companyName)
      // if(!listOfConnections.succes) {
      //     listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
      // }
      con.query(
        "CALL `add_users` (?,?,?,?,?,?,?,?)",
        [
          req.body.client_plan_detail_id_value,
          req.body.valid_to_value,
          req.body.user_count_value,
          req.body.created_by_value,
          req.body.payment_reference_number_value,
          req.body.payment_date_value,
          req.body.payment_status_value,
          req.body.duration_flag,
        ],
        function (err, result, fields) {


          if (err) {
            console.log("add_users-err", err);
            res.send({ status: false, message: "Unable to add " });
          } else {
              res.send({ status: true, message: "inserted" });
            if (data.customerEmail != null || data.customerEmail != "") {
              addUserSubscriptionEmail(data);
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    console.log("addUsers", e);
  }
}

/**get renewal details */
async function getRenewalDetails(req, res) {
  try {
    // let  dbName = await getDatebaseName('spryple_hrms');
    // let companyName = 'spryple_hrms';
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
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
        "CALL `get_renewal_details` (?)",
        [req.params.client_id_value],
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
    console.log("getRenewalDetails :", e);
  }
}

/**get client plan details */
async function getClientPlanDetails(req, res) {
  try {
    // let  dbName = await getDatebaseName('spryple_hrms');
    // let companyName = 'spryple_hrms';
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
    let listOfConnections = {};
    if (true) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `get_client_plan_details` (?)",
        [Number(req.body.client_id_value)],
        function (err, result, fields) {
          console.log("get_client_plan_details-error--", err);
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
    console.log("getClientPlanDetails :", e);
  }
}

async function getUsers(req, res) {
  try {
    if (true) {
      con.query(
        "CALL `get_users` (?)",
        [req.params.id],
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
    console.log("getUsers :", e);
  }
}

async function enableRenewButton(req, res) {
  try {
    // var companyName = 'spryple_hrms';
    // let  dbName = await getDatebaseName('spryple_hrms');
    var companyName = spryple_short;
    let dbName = await getDatebaseName(spryple_short);
    let listOfConnections = {};
    if (true) {
      //     listOfConnections= connection.checkExistingDBConnection(companyName)
      // if(!listOfConnections.succes) {
      //     listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
      // }
      //    con.query("CALL `enable_renew_button` (?)",[req.body.date], function (err, result, fields) {
      //        console.log("err",err);
      //        console.log("result",result[0].length)
      //         if(err){
      //             res.send({status:false,data:[]})

      //         }else if(result[0].length>0){
      //             res.send({status:true,data:result[0]})
      //         }
      //     });
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    console.log("setPlanDetails", e);
  }
}

/**renewUsers for after renewal payment done. */
async function renewUsers(req, res) {
  let data = req.body;
  try {
    var companyName = spryple_short;
    let dbName = await getDatebaseName(spryple_short);
    let listOfConnections = {};
    if (true) {
      //     listOfConnections= connection.checkExistingDBConnection(companyName)
      // if(!listOfConnections.succes) {
      //     listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
      // }
      con.query(
        "CALL `renew_users` (?,?,?,?,?,?,?,?)",
        [
          req.body.client_plan_detail_id_value,
          req.body.user_count_value,
          req.body.valid_to_value,
          req.body.renew_type,
          req.body.created_by_value,
          req.body.payment_reference_number_value,
          req.body.payment_date_value,
          req.body.payment_status_value,
        ],
        function (err, result, fields) {
      
          if (err) {
            console.log("renew_users-error--", err);
            res.send({ status: false, message: "Unable to add " });
          } else {
            res.send({ status: true, message: "inserted" });
            if (data.customerEmail != null || data.customerEmail != "") {
              subscriptionRenewalEmail(data);
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    console.log("addUsers", e);
  }
}
/**This API integrated for client add employees middile of subscription time amount details*/
async function addUsersDisplayInfo(req, res) {
  try {
    // var companyName = 'spryple_hrms';
    // let  dbName = await getDatebaseName('spryple_hrms');
    var companyName = spryple_short;
    let dbName = await getDatebaseName(spryple_short);
    let listOfConnections = {};
    if (true) {
      //     listOfConnections= connection.checkExistingDBConnection(companyName)
      // if(!listOfConnections.succes) {
      //     listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
      // }
      con.query(
        "CALL `add_users_display_info` (?,?,?,?)",
        [
          req.body.client_plan_detail_id_value,
          req.body.valid_to_value,
          req.body.user_count_value,
          req.body.duration_flag,
        ],
        function (err, result, fields) {
          if (err) {
            res.send({ status: false, data: [] });
          } else {
            res.send({ status: true, data: result[0] });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    console.log("addUsersDisplayInfo", e);
  }
}
/**This API integrated for client renewing time amount and validate display*/
async function renewUsersDisplayInformation(req, res) {
  try {
    // var companyName = 'spryple_hrms';
    // let  dbName = await getDatebaseName('spryple_hrms');
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
    let listOfConnections = {};
    if (true) {
      //     listOfConnections= connection.checkExistingDBConnection(companyName)
      // if(!listOfConnections.succes) {
      //     listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
      // }
      con.query(
        "CALL `renew_users_display_information` (?,?,?,?)",
        [
          req.body.client_renewal_detail_id_value,
          req.body.user_count_value,
          req.body.valid_to_value,
          req.body.duration_flag,
        ],
        function (err, result, fields) {

          if (err) {
            console.log("renew_users_display_information-error--", err);
            res.send({ status: false, data: [] });
          } else {
            res.send({ status: true, data: result[0] });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    console.log("addUsersDisplayInfo", e);
  }
}
/**This API integrated for client renewing time amount and validate display*/
async function renewUsersDisplayInformationAmount(req, res) {
  try {
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
    let listOfConnections = {};
    if (true) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `renew_users_cost_information` (?,?)",
        [req.body.client_plan_detail_id_value, req.body.user_count_value],
        function (err, result, fields) {
    
          if (err) {
            console.log("renew_users_cost_information-err-", err);
            res.send({ status: false, data: [] });
          } else {
            res.send({ status: true, data: result[0] });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    console.log("addUsersDisplayInfo", e);
  }
}

/**This API integrated for client */
async function resumeSubscriptionDisplayInfo(req, res) {
  try {
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
    let listOfConnections = {};
    if (true) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `resume_subscription_display_info` (?,?,?,?)",
        [
          req.body.client_plan_detail_id,
          req.body.valid_to,
          req.body.user_count,
          req.body.duration_flag,
        ],
        function (err, result, fields) {
          console.log("resume_subscription_display_info-err-", err);
          // console.log("resume_subscription_display_info-ress-",result)
          if (err) {
            res.send({ status: false, data: [] });
          } else {
            res.send({ status: true, data: result[0] });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    console.log("addUsersDisplayInfo", e);
  }
}
/**resume_subscription */
async function resumeSubscription(req, res) {
  try {
    var dbName = await getDatebaseName(spryple_short);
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
        "CALL `resume_subscription` (?,?,?,?,?,?,?,?,?)",
        [
          req.body.client_plan_detail_id_value,
          req.body.user_count_value,
          req.body.amount_value,
          req.body.valid_from_value,
          req.body.valid_to_value,
          req.body.created_by_value,
          req.body.payment_reference_number_value,
          req.body.payment_date_value,
          req.body.payment_status_value,
        ],
        function (err, result, fields) {
          if (err) {
            console.log("resume_subscription-error-", err);
            res.send({ status: false, message: "Unable to add " });
          } else {
            res.send({ status: true, message: "inserted" });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    console.log("resumeSubscription", e);
  }
}

/**This API integrated for client side payment details */
async function getClientPaymentDetails(req, res) {
  try {
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
    let listOfConnections = {};
    if (true) {
      //     listOfConnections= connection.checkExistingDBConnection(companyName)
      // if(!listOfConnections.succes) {
      //     listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
      // }
      con.query(
        "CALL `get_payment_details` (?)",
        [req.params.clientid],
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
    console.log("getClientPaymentDetails :", e);
  }
}
/**This API integrated for client add employees middile of subscription time amount details*/
async function changeClientPlan(req, res) {
  try {
    // var companyName = 'spryple_hrms';
    // let  dbName = await getDatebaseName('spryple_hrms');
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
    let listOfConnections = {};
    if (true) {
      //     listOfConnections= connection.checkExistingDBConnection(companyName)
      // if(!listOfConnections.succes) {
      //     listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
      // }
      con.query(
        "CALL `change_client_plan` (?,?,?)",
        [
          req.body.client_id_value,
          req.body.plan_id_value,
          req.body.created_by_value,
        ],
        function (err, result, fields) {
          if (err) {
            res.send({ status: false });
          } else {
            res.send({ status: true });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    console.log("changeClientPlan", e);
  }
}
/**This API integrated for client side payment details */
async function getClientDetails(req, res) {
  try {
    // let  dbName = await getDatebaseName(req.params.companyName);
    // let companyName = req.params.companyName;
    // let  dbName = await getDatebaseName('spryple_hrms');
    // let companyName = 'spryple_hrms';
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
    let listOfConnections = {};
    if (true) {
      //     listOfConnections= connection.checkExistingDBConnection(companyName)
      // if(!listOfConnections.succes) {
      //     listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
      // }
      con.query(
        "CALL `get_client_details` (?)",
        [req.params.clientid],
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
    console.log("getClientDetails :", e);
  }
}

async function agreement(req, res) {
  /**  ------- For AWS Document Upload -----*/
  if (connectionParams.tag === "production") {
    try {
      folderName = req.body.filepath;
      let data = JSON.parse(JSON.stringify(folderName));
      var imageData = {};
      var flag = false;
      const params = {
        Bucket: data, // pass your bucket name
        Key: req.body.filename,
      };

      s3.getObject(params, function (err, data) {
        if (err) {
          flag = false;
        } else {
          flag = true;
          imageData.image = data.Body;
        }
        imageData.success = flag;
        res.send(imageData);
      });
    } catch (e) {
      console.log("getProfileImage", e);
    }
  }
  /**For Local Document Upload */
  if (connectionParams.tag !== "production") {
    try {
      var folderName = "D:/Spryple/Spryple/AGREEMENT/SaaS-Agreement.pdf";
      var fileName = "SaaS-Agreement.pdf";
      var imageData = {};
      var flag = false;
      fs.readFile(folderName, async function (err, result) {
        if (err) {
          flag = false;
        } else {
          flag = true;
          imageData.image = result;
        }
        imageData.success = flag;
        res.send(imageData);
      });
    } catch (e) {
      let companyName = spryple_short;
      let dbName = await getDatebaseName(companyName);
      let errorLogArray = [];
      errorLogArray.push("LMSAPI");
      errorLogArray.push("getProfileImage");
      errorLogArray.push("get");
      errorLogArray.push("");
      errorLogArray.push(err);
      errorLogArray.push(null);
      errorLogArray.push(companyName);
      errorLogArray.push(dbName);
      errorLogs(errorLogArray);
    }
  }
}

// getUnverifiedSprypleClient
async function getUnverifiedSprypleClient(req, res) {
  try {
    // let  dbName = await getDatebaseName('spryple_hrms');
    // let companyName = 'spryple_hrms';
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
    let listOfConnections = {};
    if (true) {
      //     listOfConnections= connection.checkExistingDBConnection(companyName)
      // if(!listOfConnections.succes) {
      //     listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
      // }
      con.query(
        "CALL `get_unverified_spryple_client` (?)",
        [req.body.companycode],
        function (err, result, fields) {
          console.log("get_unverified_spryple_client--error--", err);
          console.log("get_unverified_spryple_client--ress--", result[0]);
          if (result) {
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
    console.log("get_unverified_spryple_client :", e);
  }
}

/**GET Plan Details by plan Id and client Id*/
async function getSpryplePlanDetailsById(req, res) {
  try {
    // let  dbName = await getDatebaseName('spryple_hrms');
    // let companyName = 'spryple_hrms';
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
    let listOfConnections = {};
    if (dbName) {
      //     listOfConnections= connection.checkExistingDBConnection(companyName)
      // if(!listOfConnections.succes) {
      //     listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
      // }
      con.query(
        "CALL `get_spryple_plan_details_byId` (?,?)",
        [req.body.plan_id_value, req.body.client_id_value],
        function (err, result, fields) {
          if (result && result[0].length > 0) {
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
    console.log("getSpryplePlanDetailsById :", e);
  }
}

/**Get Client Details By ClientId*/
async function getSprypleClientDetailsByClientId(req, res) {
  try {
    // let  dbName = await getDatebaseName('spryple_hrms');
    // let companyName = 'spryple_hrms';
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
    let listOfConnections = {};
    if (true) {
      //     listOfConnections= connection.checkExistingDBConnection(companyName)
      // if(!listOfConnections.succes) {
      //     listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
      // }
      con.query(
        "CALL `get_spryple_client_details_client_id` (?)",
        [req.params.clientId],
        function (err, result, fields) {
          if (result && result[0].length > 0) {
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
    console.log("getSprypleClientDetailsByClientId :", e);
  }
}

/**get client payments details by Id */
async function getPaymentsDetailsByClientId(req, res) {
  try {
    // let  dbName = await getDatebaseName('spryple_hrms');
    // let companyName = 'spryple_hrms';
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
    let listOfConnections = {};
    if (true) {
      //     listOfConnections= connection.checkExistingDBConnection(companyName)
      // if(!listOfConnections.succes) {
      //     listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
      // }
      con.query(
        "CALL `get_payments_details_client_id` (?)",
        [req.params.clientid],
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
    console.log("getPaymentsDetailsByClientId :", e);
  }
}

/**get client invoice history by payment Id */
async function getPaymentInvoiceDataByPaymentid(req, res) {
  try {
    // let  dbName = await getDatebaseName('spryple_hrms');
    // let companyName = 'spryple_hrms';

    con.query(
      "CALL `get_payment_invoice_paymentid` (?)",
      [req.params.clientid],
      function (err, result, fields) {
        if (result && result.length > 0) {
          res.send({ data: result[0], status: true });
        } else {
          res.send({ status: false });
        }
      }
    );
  } catch (e) {
    console.log("getPaymentInvoiceDataByPaymentid :", e);
  }
}

/**get all clients details */
async function getAllSprypleClientDetails(req, res) {
  try {
    // let  dbName = await getDatebaseName('spryple_hrms');
    // let companyName = 'spryple_hrms';
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
    let listOfConnections = {};
    if (true) {
      //     listOfConnections= connection.checkExistingDBConnection(companyName)
      // if(!listOfConnections.succes) {
      //     listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
      // }
      con.query(
        "CALL `get_spryple_client_details` ()",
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
    console.log("getAllSprypleClientDetails :", e);
  }
}

/**get spryple Activations Count By Month */
async function getSprypleActivationsCountByMonth(req, res) {
  try {
    // let  dbName = await getDatebaseName('spryple_hrms');
    // let companyName = 'spryple_hrms';
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
    let listOfConnections = {};
    if (true) {
      //     listOfConnections= connection.checkExistingDBConnection(companyName)
      // if(!listOfConnections.succes) {
      //     listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
      // }
      con.query(
        "CALL `get_activations_count_by_month` (?)",
        [req.params.date],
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
    console.log("getSprypleActivationsCountByMonth :", e);
  }
}

/**get spryple Activations Count By year */
async function getSprypleActivationsCountByYear(req, res) {
  try {
    // let  dbName = await getDatebaseName('spryple_hrms');
    // let companyName = 'spryple_hrms';
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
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
        "CALL `get_activations_count_by_year` (?)",
        [req.params.date],
        function (err, result, fields) {
          console.log("errr-", err);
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
    console.log("getSprypleActivationsCountByYear :", e);
  }
}

/**get Spryple Clients Status Wise Count */
async function getSprypleClientsStatusWiseCount(req, res) {
  try {
    // let  dbName = await getDatebaseName('spryple_hrms');
    // let companyName = 'spryple_hrms';
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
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
        "CALL `get_clients_status_wise_count` ()",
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
    console.log("getSprypleClientsStatusWiseCount :", e);
  }
}

/**get spryple revenue By month */
async function getRevenueByMonth(req, res) {
  try {
    // let  dbName = await getDatebaseName('spryple_hrms');
    // let companyName = 'spryple_hrms';
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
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
        "CALL `get_revenue_by_month` (?)",
        [req.params.date],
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
    console.log("getRevenueByMonth :", e);
  }
}

// set Spryple Client Plan Payment

async function setSprypleClientPlanPayment(req, res) {
  var mailData = req.body;
  var companycodevalue = req.body.company_code_value;
  var plan_id_value = req.body.plan_id_value;
  try {
    con.query(
      "CALL `set_spryple_client_plan_payment` (?,?,?,?,?,?,?,?)",
      [
        req.body.client_id_value,
        req.body.company_code_value,
        req.body.valid_from_date,
        req.body.valid_to_date,
        req.body.plan_id_value,
        req.body.number_of_users_value,
        req.body.paid_amount,
        req.body.transaction_number,
      ],
      async function (err, result, fields) {
        if (err) {
          console.log("set Spryple Client Plan Payment error -", err);
          res.send({ status: false });
        } else {
          let Payment = paymentStatusMail(mailData);
         // console.log("payment Status Mail-execution-completed");

          let dbName = await createClientDatabase(companycodevalue);
       //   console.log("create Client Database-execution-completed");

          if (dbName.status) {
            if(con_params.tag === 'production'){
            //  console.log("prod connection for common script");
                let insertClientMasterData = await newfullscriptrun(dbName.data, companycodevalue,plan_id_value);
           
              } else {
           //     console.log("local connection for common script");
                let insertClientMasterData = await newfullscriptrun(dbName.data, companycodevalue,plan_id_value);
              //  let insertClientMasterData = await InsertClientMasterData(dbName.data);
               
              //   if (insertClientMasterData) {
              //    let datacreateClientCredentials = await createClientCredentials( companycodevalue, plan_id_value);
              //    console.log("create Client Credentials-execution-completed");
              //    }
            } 
           
          }
        }
      }
    );
  } catch (e) {
    console.log("setSprypleClient :", e);
  }
}
async function generatePaymentInvoicePDF(data) {
  let options = {
    format: "A4",
    orientation: "portrait",
    border: "10mm",
    // header: {
    //     height: "15mm",
    //     contents: '<div style="text-align: center;">INVOICE </div>'
    // },
    footer: {
      height: "28mm",
      contents: {
        // first: 'Cover page',
        // 2: 'Second page', // Any page number is working. 1-based index
        default:
          '<span style="color: #444;">{{page}}</span>/<span>{{pages}}</span>', // fallback value
        // last: 'Last Page'
      },
    },
  };
  const template = `
    <!DOCTYPE html>
    <html>
    
    <body style="font-family:'Segoe UI',sans-serif">
        <table style="border: Black solid 1px; width: 100%; margin: 0 auto">
            <tbody>
                <tr>
                    <td>
                        <table style="margin-bottom: 0px" class="table" align="center">
                            <tbody>
                                <tr>
                                    <td style="width: 1%" align="center">
                                        <label style="font-style: normal;
                            font-size: 25px;
                            margin-left: -50px;
                          ">Devorks Solutions</label>
                                    </td>
                                </tr>
                                <tr>
                                    <td align="center" style="width: 70%">
                                        <span style="font-size: small"><label id="OpHospitalAddress"
                                                style="font-style: normal; font-size: 17px">Suite 303, Modern Profound Tech
                                                Park, White Field Road, Kondapur, Hyderabad - 500084.
                                                <br />
                                            </label>
                                        </span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </td>
                </tr>
                <tr style="height: 15px">
                    <td>
                        <table style="
                    border-bottom: Black solid 1px;
                    border-top: Black solid 1px;
                    width: 100%;
                    margin: 0 auto;">
                            <tbody>
                                <tr>
                                    <td style="text-align: center; font-size: 18px">
                                        Invoice Receipt
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </td>
                </tr>
                <tr>
                    <td>
                        <table style="width: 100%">
                            <tbody>
                                <tr style="width: 100%; padding-top: 24px">
                                    <td style="width: 10%; text-align: left">
                                        <span style="font-size: 12px">InvoiceDate :</span>
                                    </td>
                                    <td style="width: 40%; text-align: left">
                                        <span style="font-size: 12px"> ${data.valid_from_date}</span>
                                    </td>
                                    <td style="width: 10%; text-align: left">
                                        <span style="font-size: 12px">CompanyName :</span>
                                    </td>
                                    <td style="width: 60%; text-align: left">
                                        <span style="font-size: 12px"> ${data.company_name}</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="width: 10%; text-align: left">
                                        <span style="font-size: 12px">Due Date :</span>
                                    </td>
                                    <td style="width: 40%; text-align: left">
                                        <span style="font-size: 12px"> ${data.valid_to_date}</span>
                                    </td>
                                    <td style="width: 10%; text-align: left">
                                        <span style="font-size: 12px">Billing Address :</span>
                                    </td>
                                    <td style="width: 40%; text-align: left">
                                        <span style="font-size: 12px"> ${data.company_address} </span>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="width: 10%; text-align: left">
                                        <span style="font-size: 12px">InvoiceNumber :</span>
                                    </td>
                                    <td style="width: 40%; text-align: left">
                                        <span style="font-size: 12px"> ${data.transaction_number}</span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </td>
                </tr>
                <tr>
                    <td>
                        <table class="table" style="width: 100%; font-size: 12px;
                    border-top: Black solid 1px;
                    width: 100%;
                    margin: 0 auto;">
                            <tbody>
                                <tr style="
                          font-style: normal;
                          width: 100%;
                          border: Black solid 1px;
                        ">
                                    <th style="text-align: left">Date</th>
                                    <th style="text-align: left">Plan</th>
                                    <th style="text-align: left">Users</th>
                                    <th style="text-align: left">Cost Per User(₹)</th>
                                    <th style="text-align: left">Total(₹)</th>
                                </tr>
                                <tr>
                                    <td style="text-align: left">${data.valid_from_date}</td>
                                    <td style="text-align: left">${data.plan_name}</td>
                                    <td style="text-align: left">${data.number_of_users_value}</td>
                                    <td style="text-align: left">${data.paid_amount}</td>
                                    <td style="text-align: left">${data.paid_amount}</td>
                                </tr>
                                <tr>
                                    <td></td>
                                </tr>
                                <tr>
                                    <td></td>
                                </tr>
                                <tr>
                                    <td></td>
                                </tr>
                            </tbody>
                        </table>
                    </td>
                </tr>
            </tbody>
        </table>
    
    </body>
    </html>       
    `;
  let document = {
    html: template,
    data: {
      Invoicedata: data,
      // users:users
    },
    type: "buffer",
  };
  return await pdf.create(document, options);

  // })
}

/**getYearWiseClientsCount */
async function getYearWiseClientsCount(req, res) {
  try {
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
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
        "CALL `get_year_wise_clients_count` ()",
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
    console.log("getYearWiseClientsCount :", e);
  }
}

/**getMonthWiseClientsCountByYear */
async function getMonthWiseClientsCountByYear(req, res) {
  //console.log("req--", req.params.date);
  try {
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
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
        "CALL `get_month_wise_clients_count_by_year` (?)",
        [req.params.date],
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
    console.log("getMonthWiseClientsCountByYear :", e);
  }
}

/**getMonthWiseClientsCountByYear */
async function getClientSubscriptionDetails(req, res) {
  let dbName = await getDatebaseName(req.params.companyName);
  let companyName = req.params.companyName;
  try {
    let listOfConnections = {};
    if (true) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      con.query(
        "CALL `get_client_subscription_details` (?)",
        [req.params.companyName],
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
    console.log("getClientSubscriptionDetails :", e);
  }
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
            res.send({ status: false });
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getActiveEmployeesCount");
            errorLogArray.push("GET");
            errorLogArray.push();
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
          } else if (result && result.length > 0) {
            res.send({ data: result[0], status: true });
          } else {
            res.send({ status: false });
          }
        }
      );
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getActiveEmployeesCount");
    errorLogArray.push("GET");
    errorLogArray.push();
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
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
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs = await errorLogs(errorLogArray);
            res.send({ status: false, message: "unableToGetData" });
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
    let dbName = await getDatebaseName(req.body.companyName);
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName || "");
    errorLogArray.push(dbName || "");
    errorLogs = await errorLogs(errorLogArray);
  }
}

function createClientDatabase(companyName) {
  return new Promise((res, rej) => {
    try {
      con.query(
        "CALL `create_client_database` (?)",
        [companyName],
        function (err, result, next) {
          console.log("Database creation failed--", err);
          if (err) {
            res(false);
          } else {
            res({ status: true, data: result[0][0].database_name });
          }
        }
      );
    } catch (e) {
      rej(e);
    }
    console.log("create_client_database-execute -1");
  });
}


function InsertClientMasterData(dbName) {
  return new Promise(async (res, rej) => {
    var con_params = connectionParams;
    var con = mysql.createConnection(con_params);
    con.connect(function (err) {
      console.log("Insert Client Master Data error--", err);
      if (err) throw err;
       // Path to the MySQL dump file
      const dumpFilePath = connection.getDumpFilePath();
      // Read the dump file
      const dumpFile = fs.readFileSync(dumpFilePath, "utf8");
      // console.log("SQL Script Preview:", dumpFile.substring(0, 1500));
      // Use spawn to execute the MySQL command-line tool
      var mysqlcon =
        process.env.MYSQL_CLIENT || "mysql"; // the mysql command line client
      const mysqlProcess = spawn(mysqlcon, [
        `--host=${connectionParams.host}`,
        `--user=${connectionParams.user}`,
        `--password=${connectionParams.password}`,
        `--port=${connectionParams.port}`,
        `${dbName}`,
      ]);

      mysqlProcess.stdin.write(dumpFile);
      mysqlProcess.stdin.end();
      
      mysqlProcess.stdout.on("data", (data) => {
        console.log(`MySQL stdout: ${data.toString()}`);
      });
      
      mysqlProcess.stderr.on("data", (data) => {
        console.error(`MySQL stderr: ${data.toString()}`);
      });
      
      mysqlProcess.on("error", (error) => {
        console.error(`MySQL spawn error: ${error.message}`);
      });
      
      mysqlProcess.on("close", (code) => {
        console.log(`MySQL process exited with code: ${code}`);
        if (code !== 0) {
          console.error(`SQL script execution failed with exit code: ${code}`);
          rej(false);
        } else {
      //    console.log("SQL script executed successfully.");
          res(true);
        }
      });
    });
 //   console.log("Insert Client Master Data proced-end-");
  });
}

function createClientCredentials(companyName,plan_id_value) {
 // console.log("create Client Credentials-execute-start -", companyName,plan_id_value);
  return new Promise(async (res, rej) => {
    try {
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
          "CALL `create_client_credentials` (?)",
          [companyName],
          function (err, results, next) {
          //  console.log("create credentails failure case--", err);
          //  console.log("create credentails success--", results[0]);
            if (err) {
              res(false);
            } else {
              configureModulesAfterPayment(companyName,plan_id_value);
              sendEmailToSuperAdminCredentials(results[1][0], companyName);
            }
          }
        );
      }
    } catch (e) {
      rej(e);
    }
  });
}

// create_client_credentials

async function paymentStatusMail(mailData) {
  let fdate =
    (new Date(mailData.valid_from_date).getDate() < 10
      ? "0" + new Date(mailData.valid_from_date).getDate()
      : new Date(mailData.valid_from_date).getDate()) +
    "-" +
    (new Date(mailData.valid_from_date).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.valid_from_date).getMonth() + 1)
      : new Date(mailData.valid_from_date).getMonth() + 1) +
    "-" +
    new Date(mailData.valid_from_date).getFullYear();
  // const pdfBuffer = await generatePaymentInvoicePDF(mailData);

  return new Promise(async (res, rej) => {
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
    var html = `<html>
        <head>
        <title>Candidate Form</title></head>
        <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
        <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
        <p style="color:black">Dear Customer,</p>
        <p style="color:black">This is to acknowledge that we have received the payment of INR <b>${mailData.paid_amount}</b>   against our invoice number <b>${mailData.transaction_number}</b> on <b>${fdate}</b>. Thanks for the payment towards Spryple subscription.<b></b></p> 
        <p style="color:black"> Please find the attached invoice <b>#${mailData.transaction_number}</b>. If you have any questions reach out to <b>contact@devorks.com</b>  </p>  
        <p style="color:black"> <b>Note : </b>Please check your email for super admin credentials. If you fail to get reach out to <b>contact@spryple.com</b></p>
        <p style="color:black">Thank you, <br>Sales Manager.</p>
        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
        </div></body>
        </html> `;
    var mailOptions = {
      from: "no-reply@spryple.com",
      to: mailData.company_email_value,
      subject: "Welcome to Spryple!",
      html: html,
      // ,            attachments: [
      //     {
      //       filename: 'Invoice.pdf',
      //       content: pdfBuffer,
      //     },
      //   ],
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        res({ status: false });
      } else {
        res({ status: true });
        console.log("Payment Mail send successfully");
      }
    });
  //  console.log("paymentStatusMail-execute -1");
  });
}

function sendEmailToSuperAdminCredentials(mailData, companycodde) {
 // console.log("send Email To Super Admin Credentials--", mailData);
  try {
    let email = mailData.login;
    let password = mailData.password_string;
    let companycode = companycodde;

    let url = global_url + "Login";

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
    var html = `<html>
           <head>
           <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
           <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
         
           <p style="color:black">Dear Customer,</p>
           
           
   
          <p style="color:black">Welcome to Spryple, Please login to Spryple by using login credentials as given below.</p>
           <p style="color:black"> <a href="${url}" >${url} </a></p>   
                      
           <p style="color:black">Your login credentials:</p>
           <p style="color:black"><b>Company Code: </b>${companycode}</p>
           <p style="color:black"><b>Username: </b>${email}</p>
           <p style="color:black"><b>Password: </b>${password}</p>
           <p style="color:black">If you experience any issues while login to your account, reach out to us at <b>contact@spryple.com</b> </p>
           
           <p style="color:black">Thanks,<br>Sales Team.</p>
           <hr style="border: 0; border-top: 3px double #8c8c8c"/>
           </div></body>
           </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      subject: "Welcome to Spryple!",
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("unabele to send mail regarding credentilas");
      } else {
        console.log("Credentilas Mail sent successfully.");
      }
    });
  } catch (e) {
    console.log("sendEmailToAdminAboutNewHire :", e);
  }
}

//    paymentFiledMail
function paymentFailedMail(req, res) {
  let mailData = req.body;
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
  var html = `<html>
        <head>
        <title>Candidate Form</title></head>
        <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
        <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
        <p style="color:black">Dear Customer,</p>
        <p style="color:black">Your payment towards Spryple subscription failed. Please access the link below and complete payment transaction in 24 hours of time.</p> 
        <p style="color:black">Thank you, <br>Sales Manager.</p>
        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
        </div></body>
        </html> `;
  var mailOptions = {
    from: "no-reply@spryple.com",
    to: mailData.company_email_value,
    subject: "Payment Fail",
    html: html,
  };
  transporter.sendMail(mailOptions, function (error, info) {
    if (error) {
      res({ status: false });
    } else {
      res({ status: true });
    }
  });
}

/**get Active Modules */
async function getActiveModules(req, res) {
  try {
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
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
        "CALL `get_active_modules` ()",
        [],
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
    console.log("getActiveModules :", e);
  }
}

/** subscription renewal alert */
async function subscriptionRenewalReminder(mailData) {
  let fdate =
    (new Date(mailData.valid_from_date).getDate() < 10
      ? "0" + new Date(mailData.valid_from_date).getDate()
      : new Date(mailData.valid_from_date).getDate()) +
    "-" +
    (new Date(mailData.valid_from_date).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.valid_from_date).getMonth() + 1)
      : new Date(mailData.valid_from_date).getMonth() + 1) +
    "-" +
    new Date(mailData.valid_from_date).getFullYear();
  return new Promise(async (res, rej) => {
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
    var html = `<html>
        <head>
        <title>Subscription Renewal Notification</title></head>
        <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
        <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
        <p style="color:black">Dear Customer --Customer Name--,</p>
        <p style="color:black">We greatly appreciate for your continued support and trust in SPRYPLE. 
        Your subscription is about to expire on [Expiration Date], and we wanted to remind you to renew 
        it so you can continue enjoying the benefits and features.</p> 

        <p style="color:black">We understand how important SPRYPLE is to you, and we're committed to 
        providing you with an exceptional experience. If you have any questions or need assistance 
        with the renewal process, please don't hesitate to contact our customer support team at 
        contact@spryple.com.</p>  

        <p style="color:black">Thank you again for being a valued member of the SPRYPLE community. 
        We look forward to serving you for another subscription term and beyond.</p>

        <p style="color:black">Best Regards</p>
        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
        </div></body>
        </html> `;
    var mailOptions = {
      from: "no-reply@spryple.com",
      to: mailData.company_email_value,
      subject: "Renew Your Subscription for SPRYPLE",
      html: html,
      // ,            attachments: [
      //     {
      //       filename: 'Invoice.pdf',
      //       content: pdfBuffer,
      //     },
      //   ],
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        res({ status: false });
        console.log("Failed To Sent  Mail", error);
      } else {
        res({ status: true });
      //  console.log("Mail Sent Successfully");
      }
    });
  });
}

/** add extar users in subscription  */
async function addUserSubscriptionEmail(mailData) {
  let value = mailData;
  return new Promise(async (res, rej) => {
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
    var html = `<html>
        <head>
        <title>Add New Users</title></head>
        <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
        <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">

        <p style="color:black">Dear ${value.customerName},</p>

        <p style="color:black">
        We're delighted to inform you that a required set of users have been successfully added to 
        your existing plan. With this addition, you can now extend the benefits of SPRYPLE to 
        more members of your team or organization. The validity date remains the same for all the users.
        </p> 

        <p style="color:black">Here are the details: </p>
        <p style="color:black">Existing Users: ${value.existUsers}</p>
        <p style="color:black">New Users:${value.newUsers} </p>
        <p style="color:black">Total Users:${value.totalUsers} </p>


        <p style="color:black">We're excited to see how your team benefits from this expanded access.
           If you have any feedback or suggestions, or if you encounter any issues, 
           please don't hesitate to reach out to us at contact@spryple.com 
        </p>  

        <p style="color:black">Thank you for choosing SPRYPLE to support your team's success. 
           We're dedicated to providing you and your team with the best experience possible.
        </p>

        <p style="color:black">Thanks</p>
        <p style="color:black">Sales Manager </p>
        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
        </div></body>
        </html> `;
    var mailOptions = {
      from: "no-reply@spryple.com",
      to: value.customerEmail,
      subject: "New Users Added Successfully to Your Plan  ",
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        res({ status: false });
        console.log("Failed To Sent  Mail", error);
      } else {
        res({ status: true });
      //  console.log("Mail Sent Successfully");
      }
    });
  });
}

/** renewal subscription email */
async function subscriptionRenewalEmail(mailData) {
  let value = mailData;
  let date =
    (new Date(value.payment_date_value).getDate() < 10
      ? "0" + new Date(value.payment_date_value).getDate()
      : new Date(value.payment_date_value).getDate()) +
    "-" +
    (new Date(value.payment_date_value).getMonth() + 1 < 10
      ? "0" + (new Date(value.payment_date_value).getMonth() + 1)
      : new Date(value.payment_date_value).getMonth() + 1) +
    "-" +
    new Date(value.payment_date_value).getFullYear();

 // console.log("val--", value);
  return new Promise(async (res, rej) => {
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
    var html = `<html>
        <head>
        <title>Subscription Renewal</title></head>
        <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
        <div style="margin-left: 5%; margin-right: 5%; border: 1px solid #7A7A7A; padding: 40px; ">

        <p style="color:black">Dear ${value.customerName},</p>

        <p style="color:black">We're excited to inform you that your renewal payment for <b>SPRYPLE</b> has been successfully processed.   
        This is to acknowledge that we have received the payment of Rs <b>${value.paidAmount}/- </b> against our invoice number <b>${value.payment_reference_number_value}</b> on 
        <b>${date}</b>.Valid upto:<b>${value.expiryDate}</b></p> 

        <p style="color:black">Your renewed subscription gives you uninterrupted access to all the amazing 
        features and benefits that <b>SPRYPLE </b> has to offer. Thank you for choosing to continue your 
        subscription with us! </p>  

        <p style="color:black">If you have any questions, reach out contact@devorks.com.</p>

        <p style="color:black">Thanks</p>
        <p style="color:black">Sales Manager </p>
        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
        </div></body>
        </html> `;
    var mailOptions = {
      from: "no-reply@spryple.com",
      to: value.customerEmail,
      subject:
        "Your Renewal Payment is Successful! Get Ready to Enjoy SPRYPLE ",
      html: html,
      // ,            attachments: [
      //     {
      //       filename: 'Invoice.pdf',
      //       content: pdfBuffer,
      //     },
      //   ],
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        res({ status: false });
        console.log("Failed To Sent  Mail", error);
      } else {
        res({ status: true });
        console.log("Mail Sent Successfully");
      }
    });
  });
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
            let errorLogArray = [];
            errorLogArray.push("COMMONAPI");
            errorLogArray.push("getListOfYears");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs = errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    let dbName = await getDatebaseName(spryple_short);
    let companyName = spryple_short;
    let errorLogArray = [];
    errorLogArray.push("COMMONAPI");
    errorLogArray.push("getListOfYears");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**getMonthWiseClientsCountByYear */
function getClientActiveEmployeesCount(companyName) {
  return new Promise(async (res, rej) => {
    try {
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
          function (err, result, fields) {
            if(err) console.log("get_active_employees_count-error", err);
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

/**get Spryple Plans For Configuration */
async function getSpryplePlansForConfiguration(req, res) {
  try {
    var dbName = await getDatebaseName(spryple_short);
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
        "CALL `get_spryple_plans_for_configuration` ()",
        [],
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
    console.log("getSpryplePlansForConfiguration :", e);
  }
}

/**get Spryple Plan Details By Plan Id */
async function getSpryplePlanDetailsByPlanId(req, res) {
  try {
    var dbName = await getDatebaseName(spryple_short);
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
        "CALL `get_spryple_plan_details_by_plan_id` (?)",
        [req.body.plan_id_value],
        async function (err, result, fields) {
       //   console.log("get Spryple Plan Details By PlanId -err--", err);
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("SUBSCRIPTIONAPI");
            errorLogArray.push("getSpryplePlanDetailsByPlanId");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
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
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("SUBSCRIPTIONAPI");
    errorLogArray.push("getSpryplePlanDetailsByPlanId");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function compOffEnabled(dbCon, companyName,employee_id = 0) {
  return new Promise((res, rej) => {
    try {
      dbCon[companyName].query(
        "CALL `is_comp_off_enabled` (?)", [employee_id],
        async function (err, results, next) {
          if (err)
            setErrorLogs(
              apiType,
              "compOffEnabled",
              "GET",
              {},
              " (" + err.errno + ") " + err.sqlMessage,
              null,
              companyName,
              dbCon
            );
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
  try {
    let params = req.body ? { empid: req.body.empid } : {};
    let compOff = await execProcedureOnDb(
      "is_comp_off_enabled",
      { employee_id:  (req.body && req.body.empid)? req.body.empid:0 },
      companyName
    );

    let is_comp_off_enabled =
      compOff &&
      compOff.result &&
      compOff.result[0] &&
      compOff.result[0].comp_off_enabled === 0
        ? 0
        : 1;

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
    let isolated_results = await execProcedureOnDb(
      "get_crm_isolated_screens_for_employee",
      params,
      companyName
    );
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
            if (
              isolated_results &&
              isolated_results.result &&
              isolated_results.result[0].module_id === result[i].id
            ) {
              if (isolated_results.result[0].menu_items) {
                let isolated_menu_items = JSON.parse(
                  isolated_results.result[0].menu_items
                );

                for (let j = 0; j < isolated_menu_items.length; j++) {
                  result[i].menu_items.push(isolated_menu_items[j]);
                }
              }
            }

            result[i].parentRoles = result[i].menu_items
              .map((v) => v.role_name)
              .filter((value, index, self) => self.indexOf(value) === index);
            for (let pr = 0; pr < result[i].parentRoles.length; pr++) {
              result[i].children[pr] = {
                displayName: result[i].parentRoles[pr],
                isOpen: !!(
                  result[i].parentRoles[pr] === self ||
                  result[i].parentRoles[pr] === "SuperAdmin"
                ),
                subChildren: [],
              };
              for (let j = 0; j < result[i].menu_items.length; j++) {
                if (
                  result[i].parentRoles[pr] ===
                  result[i].menu_items[j].role_name
                ) {
                  result[i].menu_items[j].status = 1;
                  result[i].menu_items[j].functionalities = result[i]
                    .menu_items[j].functionalities
                    ? JSON.parse(result[i].menu_items[j].functionalities)
                    : {};
                  if (
                    result[i].menu_items[j].routename
                      .toString()
                      .toLowerCase()
                      .includes("compoff")
                  ) {
                    result[i].menu_items[j].status = is_comp_off_enabled;
                  }
                  result[i].children[pr].subChildren.push(
                    result[i].menu_items[j]
                  );
                }
              }
            }
          } else result[i].menu_items = {};
        }
        res.send({
          data: result,
          compOffEnabled: is_comp_off_enabled,
          status: true,
        });
      }
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    await setErrorLogs(
      apiType,
      "getCommonSideNavigation",
      "GET",
      req.body,
      e.message,
      null,
      companyName,
      null
    );
    res.send({ status: false, Message: e.message });
  }
}

async function execProcedureOnDb(
  procedure_name,
  userInput,
  companyName = null,
  requestMethod = "GET"
) {
  let paramsString = "";
  let count = 0;
  let paramsArray = [];
  let dbCon = null,
    response = { status: true };
  try {
    if (userInput && userInput.companyName) {
      if (!companyName)
        companyName =
          userInput && userInput.companyName ? userInput.companyName : null;
      delete userInput.companyName;
    }

    if (companyName) {
      dbCon = await connection.checkAndEstablishDBConnection(companyName, true);
      if (dbCon && !dbCon.succes) {
        setErrorLogs(
          apiType,
          procedure_name,
          requestMethod,
          userInput ? userInput : {},
          dbCon,
          null,
          companyName,
          dbCon
        );
        return { status: false, err: "dbName not found" };
      } else {
        dbName = dbCon && dbCon.dbName? dbCon.dbName:null;
        if (typeof userInput == "object") {
          for (let key in userInput) {
            if (key !== "companyName") {
              paramsString =
                paramsString +
                (count === 0 ? "(" : "") +
                (count > 0 ? "," : "") +
                "?";
              if (Array.isArray(userInput[key])) {
                paramsArray.push(JSON.stringify(userInput[key][1]));
              } else paramsArray.push(userInput[key]);
              count++;
            }
          }
          paramsString =
            paramsString +
            (paramsString && paramsString.toString().length ? ")" : "");
        }
        if (typeof userInput == "string") {
          paramsString = "(?)";
          paramsArray.push(userInput);
        }
        let data = await execProcedureOnDbPromise(
          procedure_name,
          paramsString,
          paramsArray,
          companyName,
          requestMethod,
          dbCon
        );
        if (data) {
          if (data.err) {
            response.err = data.err;
            response.status = false;
            setErrorLogs(
              apiType,
              procedure_name,
              requestMethod,
              userInput ? JSON.stringify(userInput) : {},
              response,
              null,
              companyName,
              dbCon
            );
            response.message = "Unable to get Data.";
           
          }
          if (data.results) {
            response.result =
              data.results && data.results[0] ? data.results[0] : null;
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
    setErrorLogs(
      apiType,
      procedure_name,
      requestMethod,
      userInput ? JSON.stringify(userInput) : {},
      e.message,
      null,
      companyName,
      dbCon
    );
    console.log(e.message);
    response.err = e.message;
    return response;
  }
}

function execProcedureOnDbPromise(
  procedure_name,
  paramsString,
  paramsArray,
  companyName,
  requestMethod,
  dbCon = null
) {
  return new Promise((res, rej) => {
    try {
      (environment !== 'PROD')?console.log(new Date(),"CALL `" + procedure_name + "` " + paramsString,paramsArray):null;
      dbCon[companyName].query(
        "CALL `" + procedure_name + "` " + paramsString,
        paramsArray,
        async function (err, results, next) {
          if (err) {
            console.log(err);
            if (err.code && err.code == "PROTOCOL_ENQUEUE_AFTER_FATAL_ERROR") {
              console.log("err.code ", err.code);
            }
            // console.log(
            //   new Date(),
            //   "  CALL `" + procedure_name + "` " + paramsString,
            //   paramsArray,
            //   "  companyName:",
            //   companyName
            // );
            setErrorLogs(
              apiType,
              "execProcedureOnDbPromise-" + procedure_name,
              requestMethod,
              paramsArray ? JSON.stringify(paramsArray) : {},
              err,
              null,
              companyName,
              dbCon
            );
          }
          res({ err: err, results: results });
        }
      );
    } catch (e) {
      console.log(
        new Date(),
        "  CALL `" + procedure_name + "` " + paramsString,
        paramsArray,
        "  companyName:",
        companyName
      );
      console.log("catch e", e);
      rej(e);
    }
  });
}


/**get Spryple Plan Details By Plan Id */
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
          console.log("get_frequently_asked_questions-error", err);
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("FAQ");
            errorLogArray.push("getFrequentlyAskedQuestions");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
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
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("FAQ");
    errorLogArray.push("getFrequentlyAskedQuestions");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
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
            console.log("updateEmployeeLoginsForAdmin-errorr--", err);
            setErrorLogs( apiType,"updateEmployeeLoginsForAdmin","POST",req.body,err.sqlMessage,null,companyName);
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
    setErrorLogs( apiType,"updateEmployeeLoginsForAdmin","POST",req.body, e.message,null,companyName);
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
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getEMSMessages");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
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
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("AdminAPI");
    errorLogArray.push("getEMSMessages");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

function configureModulesAfterPayment(companyName,plan_id_value) {
 // console.log("configure_modules_after_payment-execute-start -", companyName,plan_id_value);
  return new Promise(async (res, rej) => {
    try {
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
          "CALL `configure_modules_after_payment` (?)",[plan_id_value],
          function (err, results, next) {
            console.log("configure_modules_after_payment failure case--", err);
            console.log("configure_modules_after_payment success--", results[0]);
            if (err) {
                  res({ status: false });
            } else {
              res({ status: true, data: results[0]});
            }
          }
        );
      }
    } catch (e) {
      rej(e);
    }
  });
}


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


function newfullscriptrun(dbName,companycode,plan_id_value) {
  return new Promise(async (res, rej) => {
      var abpath = './dbscript.sql';
      var callback = function (arg) {
          var connections = mysql.createConnection({
              host: "172.19.2.199",
              user: "root",
              password: require("./config/secrets")("DB_PASSWORD"),
              port: 3306,
              database: dbName,
              dateStrings: true,
              multipleStatements: true
          });

          var query = arg.replace(/{{[ ]{0,2}([a-zA-Z0-9\.\_\-]*)[ ]{0,2}}}/g, function (str, mch) { return data[mch] });
          query = query.toString().replace(/DELIMITER ;?;/gm, '').replace(/;;/gm, ';');

          connections.query(query, async function (err, rows) {
              if (!err) {
                  console.log("Script Run successfully on " + dbName);
                  let datacreateClientCredentials = await createClientCredentials(companycode,plan_id_value);
 
              } else {
               //   console.log({ error: err, databaseName: dbName });
                  message = { error: err, databaseName: dbName };
                  return message;
              }
          });
      };

      fs.readFile(abpath, 'utf8', function (err, data) {
          if (!err) {
              callback(data);
          } else {
              console.log("err", err)
          }
      });
  })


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