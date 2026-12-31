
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
var con_params = connection.get_selected_con();

var saveSuccess = "Data saved successfully.";
var fetchSuccess = "Data fetched successfully.";
var noData = "No data found.";
var noResponse = "there is no response from api call.";
var procedureError = "API call failed.";
var catchError = "Internal server catch error.";
var dbError = "Database Name is missed.";

module.exports = {
  decryptData:decryptData,

  getDatebaseName: getDatebaseName,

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
  getSprypleClientsExpiryList: getSprypleClientsExpiryList,
  getInactiveEmployeeTotal: getInactiveEmployeeTotal,
  getRevenueByMonth: getRevenueByMonth,
  setSprypleClientPlanPayment: setSprypleClientPlanPayment,
  getYearWiseClientsCount: getYearWiseClientsCount,
  getMonthWiseClientsCountByYear: getMonthWiseClientsCountByYear,
  getClientSubscriptionDetails: getClientSubscriptionDetails,
  paymentFailedMail: paymentFailedMail,
  getActiveModules: getActiveModules,
  getAllClientAttendance:getAllClientAttendance,
  getAllClientAttendanceDashboard:getAllClientAttendanceDashboard,
  renewUsersDisplayInformationAmount: renewUsersDisplayInformationAmount,
  resumeSubscriptionDisplayInfo: resumeSubscriptionDisplayInfo,
  resumeSubscription: resumeSubscription,
  subscriptionRenewalReminder: subscriptionRenewalReminder,
  addUserSubscriptionEmail: addUserSubscriptionEmail,
  subscriptionRenewalEmail: subscriptionRenewalEmail,
  getSpryplePlansForConfiguration: getSpryplePlansForConfiguration,
  getSpryplePlanDetailsByPlanId: getSpryplePlanDetailsByPlanId,
  setErrorLogs: setErrorLogs,
  execProcedureOnDb: execProcedureOnDb,
  executeStoredProcedure:executeStoredProcedure,
  getSprypleClientDetailsClientId:getSprypleClientDetailsClientId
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
      let companyName = req.body.companyName;
      setErrorLogs( apiType,"agreement","POST",req.body,e.message,null,companyName);
      return res.status(500).send({ status: false, message: 'Internal server catch error' });
  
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
          if (result) {
            res.send({ data: result[0], status: true });
          } else {
            res.status(200).send({ status: false , message: 'No data found' });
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

/** Read-only: clients by latest renewal end date, within the last / next `days`. The route has already verified the token. */
async function getSprypleClientsExpiryList(req, res) {
  try {
    const days = Math.min(Math.max(parseInt(req.query.days, 10) || 60, 1), 365);
    const { id, email } = jwt.decode(req.headers.authorization);
    const dbName = await getDatebaseName(spryple_short);
    if (!dbName) return res.send({ status: false, Message: "Database Name is missed" });
    const listOfConnections = connection.checkExistingDBConnection(spryple_short);
    if (!listOfConnections.succes) {
      listOfConnections[spryple_short] = await connection.getNewDBConnection(spryple_short, dbName);
    }
    listOfConnections[spryple_short].query(
      `SELECT sc.company_name, sc.company_code, sc.contact_name, sc.mobile_number, sc.company_email,
              sc.number_of_users, pm.plan_name,
              DATE_FORMAT(x.valid_to, '%d-%m-%Y') AS end_date,
              DATEDIFF(x.valid_to, CURDATE()) AS days_left
         FROM spryple_clients sc
         JOIN (
           SELECT cpd.client_id, cpd.plan_id, crd.valid_to,
                  ROW_NUMBER() OVER (PARTITION BY cpd.client_id ORDER BY crd.valid_to DESC, crd.id DESC) AS rn
             FROM client_plan_details cpd
             JOIN client_renewal_details crd ON crd.client_plan_detail_id = cpd.id
         ) x ON x.client_id = sc.id AND x.rn = 1
         LEFT JOIN spryple_plans_master pm ON pm.id = x.plan_id
        WHERE x.valid_to BETWEEN CURDATE() - INTERVAL ? DAY AND CURDATE() + INTERVAL ? DAY
          -- tokens of every client company verify too, so only answer Spryple's own staff
          AND EXISTS (SELECT 1 FROM product_employee_login l WHERE l.id = ? AND l.login = ?)
        ORDER BY x.valid_to`,
      [days, days, id, email],
      function (err, result) {
        if (err) {
          console.log("getSprypleClientsExpiryList :", err.message);
          return res.send({ status: false });
        }
        res.send({ data: result, status: true });
      }
    );
  } catch (e) {
    console.log("getSprypleClientsExpiryList :", e);
    res.send({ status: false });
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
        "CALL `get_clients_status_wise_count_v2` ()",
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
           // console.log("create Client Database-execution-completed");
  
            if (dbName.status) {
              if(con_params.tag === 'production'){

             //   console.log("prod connection for common script");
                let insertClientMasterData = await newfullscriptrun(dbName.data, companycodevalue,plan_id_value);
             
                } else {
            //      console.log("local connection for common script");
                  let insertClientMasterData = await InsertClientMasterData(dbName.data);
                
                  if (insertClientMasterData) {
                   let datacreateClientCredentials = await createClientCredentials( companycodevalue, plan_id_value);
           //        console.log("create Client Credentials-execution-completed");
                   }
              } 
             
            }
          }
        }
      );
    } catch (e) {
      console.log("setSprypleClient :", e);
    }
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
  //  console.log("create_client_database-execute -1");
  });
}



function InsertClientMasterData(dbName) {
  return new Promise(async (res, rej) => {
    //const file_path = "D:/DB_Scripts/database_script.sql";
    var con_params = connectionParams;
    var con = mysql.createConnection(con_params);
    con.connect(function (err) {
    //  console.log("Insert Client Master Data error--", err);
      if (err) throw err;
      // const dbHost = con_params.host;
      //  const dbUser = con_params.user;
      //  const dbPassword = con_params.password;
      // Path to the MySQL dump file
      const dumpFilePath = connection.getDumpFilePath();
      // Read the dump file
      const dumpFile = fs.readFileSync(dumpFilePath, "utf8");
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

      // Pipe the dump file contents to the MySQL process stdin
      mysqlProcess.stdin.write(dumpFile);
      mysqlProcess.stdin.end();
      // Handle the MySQL process stdout and stderr
      mysqlProcess.stdout.on("data", (data) => {
     //   console.log(`stdout: ${data}`);
      });
      mysqlProcess.stderr.on("data", (data) => {
        console.error(`stderr: ${data}`);
        // res(false)
      });
      mysqlProcess.on("close", (code) => {
      //  console.log(`child process exited with code-4 ${code}`);
        res(true);
      });
    });
   // console.log("InsertClientMasterData -2-");
  });
}

function createClientCredentials(companyName,plan_id_value) {
 //   console.log("create Client Credentials-execute-start -", companyName,plan_id_value);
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
              console.log("create credentails failure case--", err);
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
    console.log("paymentStatusMail-execute -1");
  });
}

function sendEmailToSuperAdminCredentials(mailData, companycodde) {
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
    let dbName = await getDatebaseName('spryple_dev');
    let companyName = 'spryple_dev';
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
/**getAllClientAttendance */
async function getAllClientAttendance(req, res) {
  try {
    let dbName = await getDatebaseName('spryple_dev');
    let companyName = 'spryple_dev';
    let fromdate = req.body.fromdate;
    let todate =  req.body.todate;
    let flag = req.body.flag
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
        "CALL `sp_get_attendance_source_counts_chart` (?,?,?)",
        [fromdate,todate,flag],
        function (err, result, fields) {
          if (result && result.length > 0) {
            res.send({ data: result, status: true });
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

/** Total inactive employees (status = 2) across enabled client databases, found the same way as sp_get_employee_client_totals. Read-only; returns null on failure. */
function getInactiveEmployeeTotal(conn) {
  const run = (sql) => new Promise((resolve, reject) => conn.query(sql, (e, r) => (e ? reject(e) : resolve(r))));
  return (async () => {
    try {
      const dbs = await run(
        "SELECT DISTINCT m.db_name AS db_name FROM company_db_mapping m " +
        "JOIN information_schema.tables t ON t.table_schema = m.db_name AND t.table_name = 'employee' " +
        "JOIN information_schema.columns c ON c.table_schema = m.db_name AND c.table_name = 'employee' AND c.column_name = 'status' " +
        "WHERE m.enabled = 1"
      );
      // A few databases at a time so one dashboard load cannot use up the pool; any failure makes the total null (not a too-low number).
      const names = dbs.map((d) => d.db_name).filter((n) => /^[A-Za-z0-9_$]+$/.test(n));
      const counts = [];
      for (let i = 0; i < names.length; i += 5) {
        counts.push(
          ...(await Promise.all(
            names.slice(i, i + 5).map((n) => run("SELECT COUNT(*) AS n FROM `" + n + "`.employee WHERE status = 2").then((r) => Number(r[0].n)))
          ))
        );
      }
      return counts.reduce((a, b) => a + b, 0);
    } catch (e) {
      console.log("getInactiveEmployeeTotal :", e.message);
      return null;
    }
  })();
}

/**getAllClientAttendanceDashboard */
async function getAllClientAttendanceDashboard(req, res) {
  try {
     let dbName = await getDatebaseName('spryple_dev');
    let companyName = 'spryple_dev';
    let fromdate = req.body.fromdate;
    let todate =  req.body.todate;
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
        "CALL `sp_get_employee_client_totals` (?)",
        [0],
        async function (err, result, fields) {
          if (result && result.length > 0) {
            const data = result[0];
            // Inactive users (employee.status = 2), read-only; the card still works if this fails.
            if (data && data[0]) {
              data[0].total_inactive_employees = await getInactiveEmployeeTotal(listOfConnections[companyName]);
            }
            res.send({ data: data, status: true });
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
        console.log("Mail Sent Successfully");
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
        console.log("Mail Sent Successfully");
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
          if (err) {
            res.status(500).send({ status: false, message:'API call failed' });
            setErrorLogs( apiType,"get_spryple_plan_details_by_plan_id","POST",req.body,err.sqlMessage,null,companyName);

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
    setErrorLogs( apiType,"get_spryple_plan_details_by_plan_id","POST",req.body,e.message,null,companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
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
    // console.log(e.message);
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
      (connectionParams.tag !== 'production')?console.log("CALL `" + procedure_name + "` " + paramsString,paramsArray):null;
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



async function getSprypleClientDetailsClientId(req,res){
    try{
        var  dbName = await getDatebaseName(spryple_short)
       let companyName = spryple_short;
        var listOfConnections = {};
        if(dbName){
            listOfConnections= connection.checkExistingDBConnection(companyName)
            if(!listOfConnections.succes) {
                listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
            }
            listOfConnections[companyName].query("CALL `get_spryple_client_details_client_id` (?)", [req.params.Cid], 
            async function (err, result, fields) {
                if (err) {
                  res.status(500).send({ status: false, message:procedureError });
                  setErrorLogs( apiType,"get_spryple_client_details_client_id","GET",req.params,err.sqlMessage,null,companyName);
                } else {
                    if (result && result.length > 0) {
                      res.status(200).send({ data: result[0], status: true });
                    } else {
                      res.status(200).send({ status: false , message: noData });
                    }
                }
            });
        }
        else {
            res.send({status: false,Message:dbError})
        }
    }
    catch(e){
      let companyName = req.params.companyName;
      setErrorLogs( apiType,"get_payroll_sections","GET",req.params,e.message,null,companyName);
      return res.status(500).send({ status: false, message: catchError });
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
           // console.log("configure_modules_after_payment success--", results[0]);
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


function newfullscriptrun(dbName,companycode,plan_id_value) {
  return new Promise(async (res, rej) => {
      var abpath = './dbscript.sql';
      var callback = function (arg) {
          var connections = mysql.createConnection({
            //   host: "172.19.2.199",
            //   user: "root",
            //   password: "<removed>",
              port: 3306,
              database: dbName,
              dateStrings: true,
              multipleStatements: true
          });

          var query = arg.replace(/{{[ ]{0,2}([a-zA-Z0-9\.\_\-]*)[ ]{0,2}}}/g, function (str, mch) { return data[mch] });
          query = query.toString().replace(/DELIMITER ;?;/gm, '').replace(/;;/gm, ';');

          connections.query(query, async function (err, rows) {
              if (!err) {
                 // console.log("Script Run successfully on " + dbName);
                  let datacreateClientCredentials = await createClientCredentials(companycode,plan_id_value);
 
              } else {
                  console.log({ error: err, databaseName: dbName });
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