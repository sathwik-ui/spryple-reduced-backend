// Local run switches (git-ignored file next to this repo; absent on servers).
require("dotenv").config({ path: require("path").join(__dirname, "..", "spryple.local.env"), quiet: true });
require("./config/secrets"); // loads .env
var bodyParser = require("body-parser");
var https = require("https");
const fs = require("fs");
var express = require("express");
// const helmet = require('helmet');
const app = new express();
// app.use(helmet());
var path = require("path");
var fileUpload = require("express-fileupload");
var nodemailer = require("nodemailer");
var mysql = require("mysql");
var attendance = require("./attendance-server");
const crons = require("node-cron");
var crmServer = require("./crm-server");
var claimsServer = require("./claims-server");
var cronJobs = require("./cron-jobs");
cronJobs.poolStatus(30);

// Scheduled jobs. On unless SPRYPLE_JOBS=off (set locally in ../spryple.local.env).
if (process.env.SPRYPLE_JOBS !== "off") {
  // push notifications for announcements enabled.
  cronJobs.getAndPushAnnouncements();
  cronJobs.getAndPushMissedPunchNotifications_HCM();

  const job = crons.schedule("10 13 29 * *", async () => {
  //  console.log("Cron Job Stareted", new Date());

    await sreebDevorksFunction();

    // console.log('Cron job is running at ', new Date().getHours() +':'+new Date().getMinutes());
  });

  const job2 = crons.schedule("15 13 29 * *", async () => {
   // console.log("Cron Job Stareted", new Date());

    await srevesTwavesSanelaFunction();
  });

  job.start();
  job2.start();
}

app.use(
  bodyParser.urlencoded({
    limit: "50mb",
    extended: true,
  })
);
var connection = require("./config/databaseConnection");
var con = connection.switchDatabase();
async function getmainconnection() {
  con = await connection.switchDatabase();
}
getmainconnection();

// var pdf = require("pdf-creator-node");
// var handlebars = require("handlebars");
const excelJS = require("exceljs");
var cron = require("node-cron");
const _ = require("underscore");
const async = require("async");
/**AWS */
const AWS = require("aws-sdk");

const aws_keys = connection.get_aws_keys();
const s3 = new AWS.S3(aws_keys);

const jwt = require("jsonwebtoken");
const trailplan = require("./trailplan");

app.use(bodyParser.json({ limit: "50mb" }));
app.use(fileUpload());
app.all("*", function (req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Referrer-Policy", "strict-origin-when-cross-origin");
  res.header("Access-Control-Allow-Headers", "*");
  res.header("Access-Control-Allow-Methods", "*");
  return next();
});

// Only PDF files: this folder also holds the source code.
app.use('/pdf', (req, res, next) => (/\.pdf$/i.test(req.path) ? next() : res.sendStatus(404)), express.static('./'));

/**  api main routing */

app.use('/attendanceApi', require('./routes/attendance'));
// SpryBot assistant (read-only; see bot-server.js)
app.use('/botApi', require('./routes/bot'));

app.use('/adminApi', require('./routes/admin'));

app.use('/productApi', require('./routes/product'));

app.use('/payrollApi', require('./routes/payroll'));

app.use('/emsApi', require('./routes/ems'));

app.use('/commonApi', require('./routes/common'));

app.use('/leavesApi', require('./routes/leaves'));

app.use('/tdsApi', require('./routes/tds'));

app.use('/subscriptionApi', require('./routes/subscription'));

app.use('/timesheetApi', require('./routes/timesheet'));


function verifyJWTToken(req, res, next) {
  const jwtToken = req.headers.authorization ? req.headers.authorization : null;
  if (jwtToken) {
    // let token = jwtToken.split('-t')[1];
    let token = jwtToken;
    jwt.verify(token, require("./jwtSecret"), (err, data) => {
      if (err) {
        return res.send({
          statuscode: 401,
          status: false,
          message: "In-valid Token",
        }); //403 is Invalid token
      }
      next();
    });
  } else {
    res.send({ statuscode: 403, status: false, message: "Token is required" }); //401 is Unauthorized
  }
}

/*Get Employee Roles*/
app.get("/api/getemployeeroles/:empId", verifyJWTToken, function (req, res) {
  try {
    con.query(
      "CALL `getemployeeroles` (?)",
      [req.params.empId],
      function (err, result, fields) {
        if (result && result.length > 0) {
          res.send({ data: result, status: true });
        } else {
          res.send({ status: false });
        }
      }
    );
  } catch (e) {
    console.log("getemployeeroles :", e);
  }
});

async function checkRecord(req, res, next) {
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
        "CALL `checkrecord` (?,?,?)",
        [req.body.tableName, req.body.columnName, req.body.id],
        function (err, result, fields) {
          console.log("checkrecord-err-", err);
          if (result && result.length > 0) {
            req.body.isexists = { result: result[1][0].isexists, status: true };
            next();
          } else {
            req.body.isexists = { status: false };
            next();
          }
        }
      );
    } else {
      console.log("checkRecord in employee ", e);
    }
  } catch (e) {
    console.log("checkRecord in employee ", e);
  }
}
async function checkRecordforexistence(req, res, next) {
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
      listOfConnections[companyName].query("CALL `checkRecordforexistence` (?,?,?)", [req.body.tableName, req.body.columnName, req.body.id],
        function (err, result, fields) {
          console.log("checkRecordforexistence-err-", err);
          if (result && result.length > 0) {
            req.body.isexists = { result: result[0][0].isexists, status: true };
            next();
          } else {
            req.body.isexists = { status: false };
            next();
          }
        }
      );
    } else {
      console.log("checkRecord in employee ", e);
    }
  } catch (e) {
    console.log("checkRecord in employee ", e);
  }
}
function getDatebaseName(companyName) {
  return new Promise(async (res, rej) => {
    try {
      let db_name = await connection.getDatebaseName(companyName);
      if (db_name) res(db_name);
      else {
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


/*Get Role Screen Functionalities*/
app.post(
  "/attendance/api/getrolescreenfunctionalities",
  verifyJWTToken,
  function (req, res) {
    attendance.getrolescreenfunctionalities(req, res);
  }
);

/**
 * file or html read function
 * @param {*} path is for file path
 * @param {*} callback
 */

var readHTMLFile = function (path, callback) {
  fs.readFile(path, { encoding: "utf-8" }, function (err, html) {
    if (err) {
      callback(err);
    } else {
      callback(null, html);
    }
  });
};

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

async function generatePDF(data) {
  let _this = this;
  let info = data;
  const html = fs.readFileSync(require('path').join(__dirname, 'templates', 'monthlyPayrollReport.html'), "utf8");
  let options = {
    format: "A3",
    orientation: "portrait",
    border: "10mm",
    header: {
      height: "15mm",
      contents:
        '<div style="text-align: center;">Payroll Report -' +
        new Date().toJSON().slice(0, 10).replace(/-/g, "/") +
        " </div>",
    },
    footer: {
      height: "28mm",
      contents: {
        first: "Cover page",
        2: "Second page", // Any page number is working. 1-based index
        default:
          '<span style="color: #444;">{{page}}</span>/<span>{{pages}}</span>', // fallback value
        last: "Last Page",
      },
    },
  };
  let document = {
    html: html,
    data: {
      payrollData: data,
      // users:users
    },
    type: "buffer",
  };
  return await pdf.create(document, options);
}

async function generateExcel(results) {
  /** Create Excel workbook and worksheet **/
  const workbook = new excelJS.Workbook();
  const worksheet = workbook.addWorksheet("Report");

  /** Define columns in the worksheet, these columns are identified using a key.**/
  worksheet.columns = [
    { header: "S no", key: "index", width: 15 },
    { header: "Employee Id", key: "empid", width: 15 },
    { header: "Employee Name", key: "empname", width: 25 },
    { header: "Approved Leaves", key: "approved_leaves", width: 25 },
    { header: "Loss of Pay Count ", key: "lopcount", width: 20 },
    { header: "Absent ", key: "absents", width: 10 },
  ];

  /** Add rows from database to worksheet **/
  for (const row of results) {
    worksheet.addRow(row);
  }
  worksheet.autoFilter = "A1:E1";

  worksheet.eachRow(function (row, rowNumber) {
    row.eachCell((cell, colNumber) => {
      if (rowNumber == 1) {
        /** First set the background of header row **/
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "41f5b9" },
        };
      }
      /** Set border of each cell **/
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    });
    /** Commit the changed row to the stream **/
    row.commit();
  });
  // Finally save the worksheet into the folder from where we are running the code.
  // return await workbook.xlsx.writeFile('./files/Payroll Report.xlsx');
  return await workbook.xlsx.writeBuffer();
}

/** Event Scheduler ON Cron */
// cron.schedule('0 */3 * * *', async function getActiveEmployeesCount(req,res) {
//     try {
//         console.log("Event Schedule Cron start");
//            con.query(
//                 "CALL `set_event_scheduler_cron` ()",[  ],
//                 async function (err, result, fields) {
//                 if (err) {
//                     console.log("Event Schedule Cron error : " + err);
//                   //  result.send({ status: false });
//                      } else {
//                         console.log("Event Schedule Cron success");
//                     //   result.send({ status: true });
//                     }
//                 }
//             );

//     } catch (e) {
//         errorLogArray.push( e.message);
//          errorLogs(errorLogArray)
//     }
// });
/**setEventSchedulerOn */
function setEventSchedulerOn(req, res) {
  try {
    console.log("Event Schedule Cron start");
    con.query(
      "CALL `set_event_scheduler_cron` ()",
      [],
      async function (err, result, fields) {
        if (err) {
          console.log("Event Schedule Cron error : " + err);
          //  result.send({ status: false });
        } else {
          console.log("Event Schedule Cron success");
          //   result.send({ status: true });
        }
      }
    );
  } catch (e) {
    errorLogArray.push(e.message);
    errorLogs(errorLogArray);
  }
}

/***------------------------------------------------------------------------------------------ */

app.get("/api/sdPayrollReport", async function (req, res) {
  await sreebDevorksFunction();
});

app.get("/api/stsPayrollReport", async function (req, res) {
  await srevesTwavesSanelaFunction();
});

/** crm related services */
app.get("/api/getCrmActivityStatusValues/:companyName", verifyJWTToken, function (req, res) {
  crmServer.getCrmActivityStatusValues(req, res);
});

app.get(
  "/api/getCrmActivityStatusValuesMaster/:pagenumber/:pagesize/:companyName", verifyJWTToken,
  function (req, res) {
    crmServer.getCrmActivityStatusValuesMaster(req, res);
  }
);

app.get("/api/getCrmClientStatusValues/:companyName", verifyJWTToken, function (req, res) {
  crmServer.getCrmClientStatusValues(req, res);
});

app.get(
  "/api/getCrmClientStatusValuesMaster/:pagenumber/:pagesize/:companyName", verifyJWTToken,
  function (req, res) {
    crmServer.getCrmClientStatusValuesMaster(req, res);
  }
);

app.get("/api/getCrmActivityTypeValues/:companyName", verifyJWTToken, function (req, res) {
  crmServer.getCrmActivityTypeValues(req, res);
});

app.get(
  "/api/getCrmClientListTypes/:empId/:userRole/:companyName", verifyJWTToken,
  function (req, res) {
    crmServer.getCrmClientListTypes(req, res);
  }
);

app.get(
  "/api/getCrmClientDashboardTypes/:empId/:userRole/:dashboard_id/:companyName", verifyJWTToken,
  function (req, res) {
    crmServer.getCrmClientDashboardTypes(req, res);
  }
);

app.get(
  "/api/getCrmClientDashboardNames/:empId/:userRole/:companyName", verifyJWTToken,
  function (req, res) {
    crmServer.getCrmClientDashboardNames(req, res);
  }
);

app.get("/api/getCrmAttendanceTrackingDetails/:data", verifyJWTToken, function (req, res) {
  crmServer.getCrmAttendanceTrackingDetails(req, res);
});

app.get("/api/getCrmFollowUps/:data", verifyJWTToken, function (req, res) {
  crmServer.getCrmFollowUps(req, res);
});

app.get("/api/getCrmEmployeesForManagers/:data", verifyJWTToken, function (req, res) {
  crmServer.getCrmEmployeesForManagers(req, res);
});

app.get("/api/getCrmActivitiesWithTrackingDetails/:data", verifyJWTToken, function (req, res) {
  crmServer.getCrmActivitiesWithTrackingDetails(req, res);
});
app.get("/api/getCrmDeviceApprovals/:data", verifyJWTToken, function (req, res) {
  crmServer.getCrmDeviceApprovals(req, res);
});

app.get(
  "/api/getCrmDeviceApprovalsForSelectedManagers/:data", verifyJWTToken,
  function (req, res) {
    crmServer.getCrmDeviceApprovalsForSelectedManagers(req, res);
  }
);

app.get("/api/getCrmEmployeeTracesSummery/:data", verifyJWTToken, function (req, res) {
  crmServer.getCrmEmployeeTracesSummery(req, res);
});

app.get(
  "/api/getCrmEmployeeTracesSummeryForSupeerAdmin/:data", verifyJWTToken,
  function (req, res) {
    crmServer.getCrmEmployeeTracesSummeryForSupeerAdmin(req, res);
  }
);

app.post("/crm/getCrmImageCaptured", verifyJWTToken, function (req, res) {
  crmServer.getCrmImageCaptured(req, res);
});

app.post(
  "/api/setcrmactivitystatusvalues",
  verifyJWTToken,
  function (req, res) {
    crmServer.setcrmactivitystatusvalues(req, res);
  }
);

app.delete(
  "/api/deleteCrmActivityStatusValue/:demoStatusId/:empid/:companyName",
  verifyJWTToken,
  function (req, res) {
    crmServer.deleteCrmActivityStatusValue(req, res);
  }
);

app.post(
  "/api/setCrmDeviceApprovalStatusForEmployee",
  verifyJWTToken,
  function (req, res) {
    crmServer.setCrmDeviceApprovalStatusForEmployee(req, res);
  }
);

app.post("/api/setCrmClientStatusValues", verifyJWTToken, function (req, res) {
  crmServer.setCrmClientStatusValues(req, res);
});

app.delete(
  "/api/deleteCrmClientStatusValues/:statusId/:empid/:companyName",
  verifyJWTToken,
  function (req, res) {
    crmServer.deleteCrmClientStatusValues(req, res);
  }
);

app.get("/api/getCrmTrackingDetails/:data", verifyJWTToken, function (req, res) {
  crmServer.getCrmTrackingDetails(req, res);
});
app.get("/api/getCrmClientFilteredList/:data", verifyJWTToken, function (req, res) {
  crmServer.getCrmClientFilteredList(req, res);
});
app.get("/api/getClientFilteredListLatest/:data", verifyJWTToken, function (req, res) {
  crmServer.getClientFilteredListLatest(req, res);
});

app.get("/api/getCrmClientsDashboardSelected/:data", verifyJWTToken, function (req, res) {
  crmServer.getCrmClientsDashboardSelected(req, res);
});

app.get("/api/getCrmClientDataBySelection/:data", verifyJWTToken, function (req, res) {
  crmServer.getCrmClientDataBySelection(req, res);
});

app.get("/api/getCrmAllEmployeesCurrentLocations/:data", verifyJWTToken, function (req, res) {
  crmServer.getCrmAllEmployeesCurrentLocations(req, res);
});

app.get("/api/getCrmSelectedEmployeeTrackLocations/:data", verifyJWTToken, function (req, res) {
  crmServer.getCrmSelectedEmployeeTrackLocations(req, res);
});

app.get(
  "/api/getCrmSelectedEmployeeTrackLocations_live/:data", verifyJWTToken,
  function (req, res) {
    crmServer.getCrmSelectedEmployeeTrackLocations_live(req, res);
  }
);

app.post(
  "/api/setCrmEmployeeAttendanceRegularization",
  verifyJWTToken,
  function (req, res) {
    crmServer.setCrmEmployeeAttendanceRegularization(req, res);
  }
);

app.post("/api/setCrmEmployeeAttendance", verifyJWTToken, function (req, res) {
  crmServer.setCrmEmployeeAttendance(req, res);
});
app.post("/api/setCrmClientInformation", verifyJWTToken, function (req, res) {
  crmServer.setCrmClientInformation(req, res);
});

app.post(
  "/api/setCrmActivityDataWithTracking",
  verifyJWTToken,
  function (req, res) {
    crmServer.setCrmActivityDataWithTracking(req, res);
  }
);

app.post(
  "/api/setCrmClientReportColumnConfiguration",
  verifyJWTToken,
  function (req, res) {
    crmServer.setCrmClientReportColumnConfiguration(req, res);
  }
);

app.get("/api/getCrmClientReportColumnConfigures/:data", verifyJWTToken, function (req, res) {
  crmServer.getCrmClientReportColumnConfigures(req, res);
});

app.post(
  "/api/setCrmEmployeeLocationRoutes",
  verifyJWTToken,
  function (req, res) {
    crmServer.setCrmEmployeeLocationRoutes(req, res);
  }
);

app.post("/api/setCrmDynamicColumns", verifyJWTToken, function (req, res) {
  crmServer.setCrmDynamicColumns(req, res);
}
);

app.get("/api/getCrmSelectedEmployeeRoutes/:data", verifyJWTToken, function (req, res) {
  crmServer.getCrmSelectedEmployeeRoutes(req, res);
});

app.get("/api/getCrmSelectedEmployeeRoutesOnDates/:data", verifyJWTToken, function (req, res) {
  crmServer.getCrmSelectedEmployeeRoutesOnDates(req, res);
});

app.post("/api/getCrmClientSelectedColumnsReport/", verifyJWTToken, function (req, res) {
  crmServer.getCrmClientSelectedColumnsReport(req, res);
});

app.post("/api/setCrmFilesMaster/", verifyJWTToken, function (req, res) {
  crmServer.setCrmFilesMaster(req, res);
});

app.post("/api/setCapturedImageForTracking/", function (req, res) {
  crmServer.setCapturedImageForTracking(req, res);
});

app.post("/api/getCrmFilesMaster/", verifyJWTToken, function (req, res) {
  crmServer.getCrmFilesMaster(req, res);
});

app.post("/api/setCrmClientAssociateType", verifyJWTToken, function (req, res) {
  crmServer.setCrmClientAssociateType(req, res);
});

app.post(
  "/api/setCrmClientAssociateQualificationType",
  verifyJWTToken,
  function (req, res) {
    crmServer.setCrmClientAssociateQualificationType(req, res);
  }
);

app.post(
  "/api/setCrmClientAssociateSpecializationType",
  verifyJWTToken,
  function (req, res) {
    crmServer.setCrmClientAssociateSpecializationType(req, res);
  }
);

app.get("/api/getCrmClientAssociateTypes/:data", verifyJWTToken, function (req, res) {
  crmServer.getCrmClientAssociateTypes(req, res);
});

app.get(
  "/api/getCrmClientAssociateQualificationTypes/:data", verifyJWTToken,
  function (req, res) {
    crmServer.getCrmClientAssociateQualificationTypes(req, res);
  }
);

app.get(
  "/api/getCrmClientAssociateSpecializationTypes/:data", verifyJWTToken,
  function (req, res) {
    crmServer.getCrmClientAssociateSpecializationTypes(req, res);
  }
);

app.get("/api/getCrmClientAssociateTypesMaster/:data", verifyJWTToken, function (req, res) {
  crmServer.getCrmClientAssociateTypesMaster(req, res);
});

app.get(
  "/api/getCrmClientAssociateQualificationTypesMaster/:data", verifyJWTToken,
  function (req, res) {
    crmServer.getCrmClientAssociateQualificationTypesMaster(req, res);
  }
);

app.get(
  "/api/getCrmClientAssociateSpecializationTypesMaster/:data", verifyJWTToken,
  function (req, res) {
    crmServer.getCrmClientAssociateSpecializationTypesMaster(req, res);
  }
);

app.get("/api/getCrmClientAssociatesReport/:data", verifyJWTToken, function (req, res) {
  crmServer.getCrmClientAssociatesReport(req, res);
});
app.get("/crm/getCrmPaymentModes/:companyName", verifyJWTToken, function (req, res) {
  crmServer.getCrmPaymentModes(req, res);
});
app.get("/crm/getCrmClientsPaymentsData/:data", verifyJWTToken, function (req, res) {
  crmServer.getCrmClientsPaymentsData(req, res);
});
app.post("/crm/setCrmClientTransaction", verifyJWTToken, function (req, res) {
  crmServer.setCrmClientTransaction(req, res);
});

app.post(
  "/crm/setEmployeeCurrentTracking",
  verifyJWTToken,
  function (req, res) {
    crmServer.setEmployeeCurrentTracking(req, res);
  }
);
app.get("/crm/getCrmEmpLiveStatus/:empid/:companyName", verifyJWTToken, function (req, res) {
  crmServer.getCrmEmpLiveStatus(req, res);
});

app.get("/crm/getCrmActivitiesForSelectedClient/:manager_id/:emp_id/:client_id/:companyName", verifyJWTToken, function (req, res) {
  crmServer.getCrmActivitiesForSelectedClient(req, res);
});


app.get(
  "/api/getSprypleData/:data/:procedure/:companyName", verifyJWTToken,
  function (req, res) {
    crmServer.getSprypleData(req, res);
  }
);

app.post("api/updateSprypleData/", verifyJWTToken, function (req, res) {
  crmServer.updateSprypleData(req, res);
});

app.post("/api/setCrmSelectedEmployeeLocationRoutes", verifyJWTToken, function (req, res) {
  crmServer.setCrmSelectedEmployeeLocationRoutes(req, res);
});

app.post("/api/setCrmKilometerApprovals", verifyJWTToken, function (req, res) {
  crmServer.setCrmKilometerApprovals(req, res);
});

app.post("/api/setCrmKilometerClaimsFinance", verifyJWTToken, function (req, res) {
  crmServer.setCrmKilometerClaimsFinance(req, res);
});


app.post("/api/setCrmActivityAssignment", verifyJWTToken, function (req, res) {
  crmServer.setCrmActivityAssignment(req, res);
});
app.post("/api/getCrmClientsDashboardEnhanced", verifyJWTToken, function (req, res) {
  crmServer.getCrmClientsDashboardEnhanced(req, res);
});

/*Get screen content by id*/
app.get(
  "/api/getScreenContentByScreenId/:screenId/:companyName", verifyJWTToken,
  function (req, res) {
    trailplan.getScreenContentByScreenId(req, res);
  }
);





/** Claims Management services */
app.get(
  "/claims/getClaimsReimbursementTypes/:pagenumber/:pagesize/:companyName", verifyJWTToken,
  function (req, res) {
    claimsServer.getClaimsReimbursementTypes(req, res);
  }
);
app.get(
  "/claims/getClaimsActiveReimbursementTypes/:emp_id/:companyName", verifyJWTToken,
  function (req, res) {
    claimsServer.getClaimsActiveReimbursementTypes(req, res);
  }
);
app.get(
  "/claims/getClmSelectedRequestData/:claim_id/:companyName", verifyJWTToken,
  function (req, res) {
    claimsServer.getClmSelectedRequestData(req, res);
  }
);


app.post(
  "/claims/setClaimsReimbursementTypes",
  verifyJWTToken,
  function (req, res) {
    claimsServer.setClaimsReimbursementTypes(req, res);
  }
);

app.post(
  "/claims/setClaimsEmployeeReimbursementRequest",
  verifyJWTToken,
  function (req, res) {
    claimsServer.setClaimsEmployeeReimbursementRequest(req, res);
  }
);

app.get("/claims/getClaimsReimbursementRequests/:data", verifyJWTToken, function (req, res) {
  claimsServer.getClaimsReimbursementRequests(req, res);
});

app.post(
  "/claims/setClaimRequest",
  verifyJWTToken,
  function (req, res) {
    claimsServer.setClaimRequest(req, res);
  }
);

app.post(
  "/claims/setClaimRequestBill",
  verifyJWTToken,
  function (req, res) {
    claimsServer.setClaimRequestBill(req, res);
  }
);

app.post(
  "/claims/setClmRbsType",
  verifyJWTToken,
  function (req, res) {
    claimsServer.setClmRbsType(req, res);
  }
);

app.post(
  "/claims/setClmRbsTypeStatus",
  verifyJWTToken,
  function (req, res) {
    claimsServer.setClmRbsTypeStatus(req, res);
  }
);

app.get(
  "/claims/getClmRbsTypes/:emp_id/:companyName", verifyJWTToken,
  function (req, res) {
    claimsServer.getClmRbsTypes(req, res);
  }
);

app.get(
  "/claims/getClmActiveRbsTypes/:emp_id/:companyName", verifyJWTToken,
  function (req, res) {
    claimsServer.getClmActiveRbsTypes(req, res);
  }
);

app.get(
  "/claims/getClmRbsPriceRevisions/:p_reimbursement_type_id/:companyName", verifyJWTToken,
  function (req, res) {
    claimsServer.getClmRbsPriceRevisions(req, res);
  }
);



app.post(
  "/claims/setClmRbsType",
  verifyJWTToken,
  function (req, res) {
    claimsServer.setClmRbsType(req, res);
  }
);

app.get(
  "/claims/getClmRbsTypes/:emp_id/:companyName", verifyJWTToken,
  function (req, res) {
    claimsServer.getClmRbsTypes(req, res);
  }
);

app.get(
  "/claims/getClmActiveRbsTypes/:emp_id/:companyName", verifyJWTToken,
  function (req, res) {
    claimsServer.getClmActiveRbsTypes(req, res);
  }
);

app.get(
  "/claims/getClmRbsPriceRevisions/:p_reimbursement_type_id/:companyName", verifyJWTToken,
  function (req, res) {
    claimsServer.getClmRbsPriceRevisions(req, res);
  }
);



app.post(
  "/claims/setClmApproval",
  verifyJWTToken,
  function (req, res) {
    claimsServer.setClmApproval(req, res);
  }
);

app.get(
  "/claims/getClaimsEmployeeWiseDetailedReport/:data", verifyJWTToken,
  function (req, res) {
    claimsServer.getClaimsEmployeeWiseDetailedReport(req, res);
  }
);

app.get(
  "/api/getSprypleFunctionData/:data/:function_name/:companyName", verifyJWTToken,
  function (req, res) {
    crmServer.getSprypleFunctionData(req, res);
  }
);

// Get CRM Policies
app.post("/api/getCrmPoliciesList", verifyJWTToken, function (req, res) {
  crmServer.getCrmPoliciesList(req, res);
});

// Set/Update CRM Policy Value
app.post("/api/setCrmPolicyValue", verifyJWTToken, function (req, res) {
  crmServer.setCrmPolicyValue(req, res);
});

app.post("/api/setCrmReference", verifyJWTToken, function (req, res) {
  crmServer.setCrmReference(req, res);
});

app.delete("/api/deleteCrmReference/:reference_id/:empid/:companyName", verifyJWTToken, function (req, res) {
  crmServer.deleteCrmReference(req, res);
});


app.post("/api/validateCrmClientsDataFromExcel/:empid/:date/:companyName", verifyJWTToken, function (req, res) {
  crmServer.validateCrmClientsDataFromExcel(req, res);
});

app.post("/api/addMasterData", verifyJWTToken, function (req, res) {
  crmServer.addMasterData(req, res);
});


app.post("/api/setCrmClientsDataFromExcel/:empid/:created_on/:lead_status_default/:activity_status_default/:activity_type_default/:lead_source_default/:file_name/:companyName", verifyJWTToken, function (req, res) {
  crmServer.setCrmClientsDataFromExcel(req, res);
});

app.get('/api/getCrmClientsWithEmpStatusAsOnDate/:data', verifyJWTToken, function (req,res){
    crmServer.getCrmClientsWithEmpStatusAsOnDate(req,res);
});
 
app.post("/api/setCrmBulkAssignmentAsOnDate/:empid/:assigned_to/:assigned_by/:assigned_on/:companyName", verifyJWTToken, function (req, res) {
  crmServer.setCrmBulkAssignmentAsOnDate(req, res);
});

app.get('/api/getCrmManagersForBranches/:data', verifyJWTToken, function (req,res){
    crmServer.getCrmManagersForBranches(req,res);
});
app.get('/api/getCrmEmployeeKmPrices/', verifyJWTToken, function (req,res){
    crmServer.getCrmEmployeeKmPrices(req,res);
});
app.post('/api/setCrmEmployeeKmPrice', function(req, res) {
  crmServer.setCrmEmployeeKmPrice(req, res);
});
app.post('/api/setCrmAllEmployeeKmPrice', function(req, res) {
  crmServer.setCrmAllEmployeeKmPrice(req, res);
});



/*********************************************************
 * 
 * don't write api calls here, write in routes folder (related file)
 * 
 * 
 * 
 * 
 * don't write api calls here, write in routes folder (related file)
 * 
 * 
 * 
 * 
 * 
 * don't write api calls here, write in routes folder (related file)
 * 
 */


/**--------------------------------------------------------------------------------------------------- */

/**for Sreeb and Devorks company */
async function sreebDevorksFunction() {
  /// console.log("Sreeb and Devorks");

  let databases = [
    {
      databasename: "spryple_sreeb",
      companyname: "Sreeb Technologies",
      cname: "Sreeb ",
    },
    {
      databasename: "devorks_dev",
      companyname: "Devorks Solution",
      cname: "Devorks ",
    },
  ];

  for (let i = 0; i < databases.length; i++) {
    // let variable = await generatePayrollReport(databases[i]);

  //  console.log("variable", variable);
  }

  return true;
}

/**for sreves,talentwaves and Sanela company */
async function srevesTwavesSanelaFunction() {
//  console.log("sreves,talentwaves and Sanela");

  let databases = [
    {
      databasename: "sreves_sre",
      companyname: "Sreves Digital Media",
      cname: "Sreves",
    },
    {
      databasename: "twaves_twa",
      companyname: "Talent Waves ",
      cname: "Twaves ",
    },
    {
      databasename: "spryple_sanela",
      companyname: "Sanela Technoloies",
      cname: "Sanela",
    },
  ];

  for (let i = 0; i < databases.length; i++) {
    // let variable = await generatePayrollReport(databases[i]);

  //  console.log("variable", variable);
  }

  return true;
}



/**---------------------------------------------------------------------------------------------------------------- */
///** for AWS */
var options = {};

function step1() {
  const certificateParams = {
    // Bucket: "ssl-bucket123456/trialversion", // preprod
    Bucket: "ssl-bucket123456/ssl-folder", // production
    //   Key: 'private.key'
    Key: "cert.pem",
  };
  s3.getObject(certificateParams, function (err, data) {
    if (err) {
      flag = false;
      console.log("err", err);
    } else {
      options.cert = data.Body;
      step2();
    }
  });
}

function step2() {
  const certificateParams = {
    // Bucket: "ssl-bucket123456/trialversion", // preprod
    Bucket: "ssl-bucket123456/ssl-folder", // production
    Key: "privkey.pem",
    // Key:'cert.pem'
  };
  s3.getObject(certificateParams, function (err, data) {
    if (err) {
      console.log("err", err);
    } else {
      options.key = data.Body;
      step3();
    }
  });
}

function step3() {
  const certificateParams = {
    // Bucket: "ssl-bucket123456/trialversion", // preprod
    Bucket: "ssl-bucket123456/ssl-folder", // production
    Key: "chain.pem",
    // Key:'cert.pem'
  };
  s3.getObject(certificateParams, function (err, data) {
    if (err) {
      console.log("err", err);
    } else {
      options.ca = [];
      options.ca.push(data.Body);
      step4();
    }
  });
}

function step4() {
  const certificateParams = {
    // Bucket: "ssl-bucket123456/trialversion", // preprod
    Bucket: "ssl-bucket123456/ssl-folder", // production
    Key: "fullchain.pem",
    // Key:'cert.pem'
  };
  s3.getObject(certificateParams, function (err, data) {
    if (err) {
      console.log("err", err);
    } else {
      options.ca.push(data.Body);
      https
        .createServer(options, app)
        .listen(6060, "0.0.0.0", function (error) {
          if (error) console.log("Server Cant Start ...Erorr....");
          else console.log("Server Started at : https://sreeb.spryple:6060");
        });
    }
  });
}

/** production server */
// step1();


/** QA Server */


// app.listen(3031, function (err) {
//   if (err)
//     console.log('Server Cant Start ...Erorr....');
//   else
//     console.log('Time sheet - Server Started at : http://13.201.158.74:3031');
// });

// qa

// app.listen(7375, "0.0.0.0", function (err) {
//   if (err)
//     console.log('Server Can`t Start ...Erorr....');
//   else
//     console.log('Server Started at : http://13.126.254.80:7375');
// });

// SPRYPLE_PORT overrides the port (preprod uses 4040)
const port = process.env.SPRYPLE_PORT || 7375;
app.listen(port, function (err) {
  if (err) console.log('Server Cant Start ...Erorr....'); 
  else {
    const db = require("./config/databaseConnection").get_selected_con();
    console.log(`Server Started on port ${port} | DB ${db.host}:${db.port}/${db.database} | jobs ${process.env.SPRYPLE_JOBS === "off" ? "off" : "on"}`);
  }
});

// /** Local server  */

// app.listen(7375,'0.0.0.0', function (err) {
//   if (err)
//     console.log('Server Cant Start ...Erorr....');
//   else
//     console.log('Server Started at : http://localhost:6060');
// });
