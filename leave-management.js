var bodyParser = require("body-parser");
var express = require("express");
// const helmet = require('helmet');
const app = new express();
// app.use(helmet());
var fs = require("fs");
var path = require("path");
/**AWS */
const AWS = require("aws-sdk");

var fileUpload = require("express-fileupload");
var nodemailer = require("nodemailer");

var file;
var url = require("url");
const apiType = "LeaveAPI";
app.use(
  bodyParser.urlencoded({
    limit: "5mb",
    extended: true,
  })
);
var connection = require("./config/databaseConnection");
const { result } = require("underscore");
var con_params = connection.get_selected_con();
var con = connection.switchDatabase();
async function getmainconnection() {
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
const aws_keys = connection.get_aws_keys();
const s3 = new AWS.S3(aws_keys);
/**production */
// var global_url = 'https://sreeb.spryple.com/#/';

/**QA build */
var global_url = connection.get_global_url();

var saveSuccess = "Data saved successfully.";
var fetchSuccess = "Data fetched successfully.";
var noData = "No data found.";
var noResponse = "there is no response from api call.";
var procedureError = "API call failed.";
var catchError = "Internal server catch error.";
var dbError = "Database Name is missed.";

module.exports = {
  getYearsForReport: getYearsForReport,
  // getStates:getStates,
  // getCities:getCities,
  removeProfileImage: removeProfileImage,
  setFilesMaster: setFilesMaster,
  deleteFilesMaster: deleteFilesMaster,
  setNewLeaveType: setNewLeaveType,
  getemployeeleaves: getemployeeleaves,
  getLeaveBalance: getLeaveBalance,
  getHolidaysList: getHolidaysList,
  getleavecalender: getleavecalender,
  getdurationforbackdatedleave: getdurationforbackdatedleave,
  getleavecyclelastmonth: getleavecyclelastmonth,
  getLeavesTypeInfo: getLeavesTypeInfo,
  getApprovedCompoffs: getApprovedCompoffs,
  getEmployeeRelationsForBereavementLeave:
    getEmployeeRelationsForBereavementLeave,
  getdaystobedisabletodate: getdaystobedisabletodate,
  getdaystobedisabledfromdate: getdaystobedisabledfromdate,
  getMaxCountPerTermValue: getMaxCountPerTermValue,
  validateleave: validateleave,
  getNextLeaveDate: getNextLeaveDate,
  setemployeeleave: setemployeeleave,
  getFilesMaster: getFilesMaster,
  setProfileImage: setProfileImage,
  removeImage: removeImage,
  getProfileImage: getProfileImage,
  getCompOffMinWorkingHours: getCompOffMinWorkingHours,
  getCompOff: getCompOff,
  getCompoffCalender: getCompoffCalender,
  getDurationforBackdatedCompoffLeave: getDurationforBackdatedCompoffLeave,
  setCompOff: setCompOff,
  getHandledLeaves: getHandledLeaves,
  getCompoffLeaveStatus: getCompoffLeaveStatus,
  getLeavesForApprovals: getLeavesForApprovals,
  getCompoffs: getCompoffs,
  leaveSattus: leaveSattus,
  getCompoffsForApproval: getCompoffsForApproval,
  // getHandledLeaves:getHandledLeaves,
  getApprovedLeaves: getApprovedLeaves,
  setCompoffForApproveOrReject: setCompoffForApproveOrReject,
  getLeavesForCancellation: getLeavesForCancellation,
  getLeaveCalendarForManager: getLeaveCalendarForManager,
  getMastertables: getMastertables,
  getEmployeesForReportingManager: getEmployeesForReportingManager,
  getEmployeeLeaveDetailedReportForManager:
    getEmployeeLeaveDetailedReportForManager,
  getSummaryReportForManager: getSummaryReportForManager,
  getReportForPayrollProcessing: getReportForPayrollProcessing,
  cancelLeaveRequest: cancelLeaveRequest,
  getCarryforwardedLeaveMaxCount: getCarryforwardedLeaveMaxCount,
  getFilepathsMaster: getFilepathsMaster,
  leaveRequestEmail: leaveRequestEmail,
  compOffRequestEmail: compOffRequestEmail,
  cancelLeaveRequestEmail: cancelLeaveRequestEmail,
  approveCancelLeaveRequestEmail: approveCancelLeaveRequestEmail,
  rejectCancelLeaveRequestEmail: rejectCancelLeaveRequestEmail,
  deleteLeaveRequestEmail: deleteLeaveRequestEmail,
  editLeaveRequestEmail: editLeaveRequestEmail,
  getDaysToBeDisabledForFromDateCompOff: getDaysToBeDisabledForFromDateCompOff,
  deleteLeaveRequest: deleteLeaveRequest,
  getLeaveTypesToAdd: getLeaveTypesToAdd,
  errorLogs: errorLogs,
  getCompOffValidityDuration: getCompOffValidityDuration,
  getLeaveCycleYearOptions: getLeaveCycleYearOptions,
  setLeaveOnBehalfOfEmployee: setLeaveOnBehalfOfEmployee,
  getLeaveMessages: getLeaveMessages,
  setLeavePolicyDeduction: setLeavePolicyDeduction,
  getReportingmanagerEmployeesDesignations:
    getReportingmanagerEmployeesDesignations,
  getSummaryReportForReportsuser: getSummaryReportForReportsuser,
  getEmployeeLeaveDetailedReportForReportsuser:
    getEmployeeLeaveDetailedReportForReportsuser,
  setCompoffLeaveOnBehalfOfEmployee: setCompoffLeaveOnBehalfOfEmployee,
  getCompOffBehalfOfHistory: getCompOffBehalfOfHistory,
  getWorkedDatesForCompOffBehalfOf: getWorkedDatesForCompOffBehalfOf,
  getEmployeeUtilizedLeaveCount: getEmployeeUtilizedLeaveCount,
  getOptionalHolidayList: getOptionalHolidayList,
  validateEmployeeOptionalHoliday: validateEmployeeOptionalHoliday,
  setEmployeeOptionalHoliday: setEmployeeOptionalHoliday,
  getEmployeeUtilizedOptionalHoliday: getEmployeeUtilizedOptionalHoliday,
  setOptionalHolidayApproval: setOptionalHolidayApproval,
  getLeavePolicies: getLeavePolicies,
  updateLeaveDisplayName: updateLeaveDisplayName,
  setAdvancedLeaveRuleValues: setAdvancedLeaveRuleValues,
  setToggleLeaveType: setToggleLeaveType,
  getLeaveTypesForAdvancedLeave: getLeaveTypesForAdvancedLeave,
  setLeavePolicies: setLeavePolicies,
  setLeavePoliciesOrg: setLeavePoliciesOrg,
  getLeavetypesDataForAdmin: getLeavetypesDataForAdmin,
  getOrgLeavesForSuperAdmin: getOrgLeavesForSuperAdmin,
  getDurationForBackdatedCompoffLeaveUpdated: getDurationForBackdatedCompoffLeaveUpdated,
  getLeavesToView: getLeavesToView
};

async function getApprovedLeaves(req, res) {
  try {
    var dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
    var listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(2, companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `get_approved_leaves_above_currentdate` (?)",
        [req.params.id],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getApprovedLeaves");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getApprovedLeaves");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
/**
 *setLeavePolicyDeduction API used for Sandwich Leave
 */
async function setLeavePolicyDeduction(req, res) {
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
      var id = req.body.id ? req.body.id : null;
      let empid = req.body.employee_id;
      let leavetypeoriginal = req.body.leavetype_id_original;
      let fromdateoriginal = req.body.fromdate_original;
      let todateoriginal = req.body.todate_original;
      let fromdate = req.body.fromdate;
      let todate = req.body.todate;
      let leavecount = req.body.leavecount;
      let leavereason = req.body.reason;
      let leavestatus = req.body.leavestatus;
      let action_reason = req.body.action_reason;
      let leavetypeid = req.body.leavetype_id;
      // let address = 'test';
      // var fromhalfdayleave=req.body.fromDateHalf?1:0;
      // var tohalfdayleave =req.body.toDateHalf?1:0;
      // var details = req.body.relation?req.body.relation:req.body.compOffWorkedDate?req.body.compOffWorkedDate:null;
      listOfConnections[companyName].query(
        "CALL `set_leave_policy_deduction`(?,?,?,?,?,?,?,?,?,?)",
        [
          empid,
          leavetypeoriginal,
          fromdateoriginal,
          todateoriginal,
          leavetypeid,
          fromdate,
          todate,
          leavecount,
          leavestatus,
          action_reason,
        ],
        async function (err, result, fields) {

          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("setLeavePolicyDeduction");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            res.send({
              status: true,
              isLeaveUpdated: id ? 1 : 0,
              data: result[0],
            });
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("setLeavePolicyDeduction");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getYearsForReport(req, res) {
  try {
    var dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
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
        "CALL `get_years_for_report` ()",
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getYearsForReport");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getYearsForReport");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

function setProfileImage(req, res) {
  /**  ------- For AWS Document Upload ---------*/
  if (con_params.tag === "production") {
    try {
      file = req.files.file;
      var localPath = JSON.parse(req.body.info);
      const folderName = JSON.parse(JSON.stringify(localPath.filepath));
      const params = {
        Bucket: folderName, //format:spryple/core
        Key: localPath.filename, // file will be saved as testBucket/contacts.csv
        Body: file.data,
      };
      s3.upload(params, function (error, data) {
        console.log(error);
        if (error) {
          console.log(error);
          res.send({ status: false });
        } else {
          res.send({ status: true, message: "Image Uploaded Succesfully" });
        }
      });
    } catch (e) {
      res.send({ status: false });
    }
  }

  /**  --------- For Local  ---------*/
  if (con_params.tag !== "production") {
    try {
      file = req.files.file;
      var localPath = JSON.parse(req.body.info);
      var folderName = localPath.filepath;
      let dataa = JSON.parse(JSON.stringify(folderName));
      try {
        if (!fs.existsSync(dataa)) {
          fs.mkdirSync(dataa, { recursive: true });
          file.mv(
            path.resolve(__dirname, dataa, localPath.filename),
            function (error) {
              if (error) {
                res.send({ status: false });
              } else {
                res.send({
                  status: true,
                  message: "Image Uploaded Succesfully",
                });
              }
            }
          );
        } else {
          try {
            file.mv(
              path.resolve(__dirname, folderName, localPath.filename),
              function (error) {
                if (error) {
                  res.send({ status: false });
                } else {
                  res.send({
                    status: true,
                    message: "Image Uploaded Succesfully",
                  });
                }
              }
            );
          } catch (err) {
            res.send({ status: false });
          }
        }
      } catch (err) {
        res.send({ status: false });
        console.error(err);
      }
    } catch (e) {
      res.send({ status: false });
    }
  }
}

function removeProfileImage(req, res) {
  try {
    /**--------   For AWS Document Upload  -----------*/
    if (con_params.tag === "production") {
      var params = { Bucket: "your bucket", Key: "your object" };
      s3.deleteObject(params, function (err, data) {
        if (err) console.log(err, err.stack); // error
        else console.log(); // deleted
      });
    }
    /**------- For Local ------------*/
    if (con_params.tag !== "production") {
      let foldername = "./Files/google/employee/";
      fs.unlink(foldername + req.params.Id + ".png", function (err, result) {
        if (err) {
          console.log(err);
        } else {
          console.log("Image Deleted successfully");
        }
      });
    }
    /**up to here */
  } catch (e) {
    console.log("removeImage", e);
  }
}

/**
 * get all leaves related to employee
 * @empId
 * @page
 * @size
 * @company
 * */

async function getemployeeleaves(req, res) {
  try {
    var dbName = await getDatebaseName(req.params.companyName);
    let id = req.params.empid;
    let page = req.params.page;
    let size = req.params.size;
    let companyName = req.params.companyName;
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
        // "CALL `get_employee_leaves`(?,?,?)",
        "CALL `get_employee_leaves_ml`(?,?,?)",
        [id, page, size],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getemployeeleaves");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getemployeeleaves");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**
 * get leaves balance related to employee
 * @empId
 * @company
 * */

async function getLeaveBalance(req, res) {
  try {
    var dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

    var listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      let id = Number(req.params.empid);
      listOfConnections[companyName].query(
        "CALL `get_employee_leave_balance` (?)",
        [id],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getLeaveBalance");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result, status: true });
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getLeaveBalance");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getHolidaysList(req, res) {
  try {
    var dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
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
        "CALL `getemployeeholidays` (?)",
        [req.params.empId],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getHolidaysList");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result, status: true });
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getHolidaysList");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getleavecalender(req, res) {
  try {
    var dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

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
        "CALL `getleavecalendar` (?)",
        [req.params.id],
        async function (err, result, fields) {

          if (err) {
            console.log('err-->getleavecalendar', err)
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getleavecalender");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
          } else {
            if (result && result[0].length > 0) {
              for (var i = 0; i < result[0].length; i++) {
                if (result[0][i].ltype == "weekoff") {
                  result[0][i].color = "#2e0cf3";
                } else if (
                  result[0][i].ltype != "weekoff" &&
                  !result[0][i].color
                ) {
                  result[0][i].color = "#800000";
                }
                if (i === result[0].length - 1) {
                  res.send({ data: result[0], status: true });
                }
              }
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getleavecalender");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getdurationforbackdatedleave(req, res) {
  try {
    var dbName = await getDatebaseName(req.params.companyName);
    // let policyId = req.params.policyId
    let policyId = req.params.policyId == 'null' ? null : Number(req.params.policyId)
    let companyName = req.params.companyName;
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
        "CALL `getdurationforbackdatedleave` (?)",
        [policyId],
        async function (err, result, fields) {

          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getdurationforbackdatedleave");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getdurationforbackdatedleave");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getleavecyclelastmonth(req, res) {
  try {
    var dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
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
        "CALL `get_leave_cycle_last_month`()",
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getleavecyclelastmonth");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getleavecyclelastmonth");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getLeavesTypeInfo(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
    console.log('req.params', req.params)
    let policyId = req.params.policyId === "null" ? null : Number(req.params.policyId)

    let employeeId = req.params.employeeId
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
        "CALL `get_leavetypes_data` (?,?)",
        [policyId, employeeId],
        async function (err, result, fields) {

          if (err) {
            console.log('err--get_leavetypes_data', err)
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getLeavesTypeInfo");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getLeavesTypeInfo");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getApprovedCompoffs(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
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
        "CALL `get_approved_compoffs` (?,?)",
        [req.body.id, req.body.leaveId],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getApprovedCompoffs");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getApprovedCompoffs");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
/**completed */
async function getEmployeeRelationsForBereavementLeave(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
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
        "CALL `get_employee_relations_for_bereavement_leave` (?,?)",
        [req.body.id, req.body.leaveId],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getEmployeeRelationsForBereavementLeave");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false, Message: "Database Name is missed" });
            }
          }
        }
      );
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getEmployeeRelationsForBereavementLeave");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getdaystobedisabletodate(req, res) {
  try {
    var dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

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
        "CALL `getdays_to_be_disabled_for_to_date` (?,?)",
        [
          req.params.id,
          req.params.leaveId == "null" ? null : req.params.leaveId,
        ],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "getdays_to_be_disabled_for_to_date", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "getdays_to_be_disabled_for_to_date", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function getdaystobedisabledfromdate(req, res) {
  try {
    var dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

    var listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(10, companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }

      listOfConnections[companyName].query(
        "CALL `getdays_to_be_disabled_for_from_date` (?,?)",
        [
          req.params.id,
          req.params.leaveId == "null" ? null : req.params.leaveId,
        ],
        async function (err, result, fields) {

          if (err) {
            console.log('err--getdaystobedisabledfromdate', err)
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "getdays_to_be_disabled_for_from_date", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "getdays_to_be_disabled_for_from_date", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function getMaxCountPerTermValue(req, res) {
  try {
    var dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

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
        "CALL `get_max_count_per_term_value` (?)",
        [req.params.id],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getMaxCountPerTermValue");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getMaxCountPerTermValue");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function validateleave(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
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

      let id = req.body.empid;
      let fromdate = req.body.fromDate;
      let todate = req.body.toDate;
      let leavetype = req.body.leaveTypeId;
      var fromhalfday = req.body.fromDateHalf ? 1 : 0;
      var tohalfday = req.body.toDateHalf ? 1 : 0;
      var document = req.body.document ? 1 : 0;
      var leaveId = req.body.leaveId ? req.body.leaveId : null;

      /*Sample Format: call validateleave(23,2,'2022-04-20','2022-04-29',0,0)*/
      listOfConnections[companyName].query(
        "CALL `validateleave` (?,?,?,?,?,?,?,?)",
        [
          id,
          leavetype,
          fromdate,
          todate,
          fromhalfday,
          tohalfday,
          document,
          leaveId,
        ],
        async function (err, result, fields) {

          if (err) {
            console.log("validateleave-errr", err);
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("validateleave");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("validateleave");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getNextLeaveDate(req, res) {
  try {
    var input = JSON.parse(req.params.input);
    var dbName = await getDatebaseName(input.companyName);
    let companyName = input.companyName;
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
        "CALL `get_next_leave_date` (?,?,?)",
        [input.id, input.date, input.leaveid],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getNextLeaveDate");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getNextLeaveDate");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function setemployeeleave(req, res) {
  let emailData = req.body;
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

      var id = req.body.id ? req.body.id : null;
      let empid = req.body.empid;
      let leavetype = req.body.leaveTypeId;
      let fromdate = req.body.fromDate;
      let todate = req.body.toDate;
      let leavecount = req.body.leaveCount;
      let leavereason = req.body.reason;
      let leavestatus = req.body.status;
      let contactnumber = req.body.contact;
      let email = req.body.emergencyEmail;
      let address = "";
      var fromhalfdayleave = req.body.fromDateHalf ? 1 : 0;
      var tohalfdayleave = req.body.toDateHalf ? 1 : 0;
      var details = req.body.relation
        ? req.body.relation
        : req.body.compOffWorkedDate
          ? req.body.compOffWorkedDate
          : null;
      listOfConnections[companyName].query(
        // "CALL `set_employee_leave`(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
        "CALL `set_employee_leave_ml` (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
        [
          id,
          empid,
          leavetype,
          fromdate,
          todate,
          fromhalfdayleave,
          tohalfdayleave,
          leavecount,
          leavereason,
          leavestatus,
          contactnumber,
          email,
          address,
          null,
          details,
        ],
        async function (err, result, fields) {

          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("setemployeeleave");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            res.send({
              status: true,
              isLeaveUpdated: id ? 1 : 0,
              data: result[0],
            });
            if (
              emailData.emailData.rm_email != "" ||
              emailData.emailData.rm_email != null
            ) {
              if (id == null) {
                sendLeaveApprovalEmail(emailData);
              } else {
                editLeaveRequestEmail(emailData);
                
              }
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("setemployeeleave");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function setFilesMaster(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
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
        "CALL `set_files_master` (?,?,?,?,?,?,?,?,?,?)",
        [
          req.body.id,
          req.body.employeeId,
          null,
          req.body.filecategory,
          req.body.moduleId,
          req.body.documentnumber,
          req.body.fileName,
          req.body.modulecode,
          req.body.requestId,
          req.body.status,
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("setFilesMaster");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("setFilesMaster");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function deleteFilesMaster(req, res) {
  try {
    var dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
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
        "CALL `delete_files_master` (?)",
        [req.params.id],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("deleteFilesMaster");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("deleteFilesMaster");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getFilesMaster(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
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
        "CALL `get_files_master` (?,?,?,?,?,?)",
        [
          req.body.employeeId,
          req.body.candidateId,
          req.body.moduleId,
          req.body.filecategory,
          req.body.requestId,
          req.body.status,
        ],
        async function (err, result, fields) {
          if (err) {
            console.log("get-files-err-", err);
            res.send({ status: false });
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getFilesMaster");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getFilesMaster");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function removeImage(req, res) {
  try {
    var localPath = JSON.parse(decodeURI(req.params.path));
    let foldername = localPath.filepath;
    fs.unlink(foldername + localPath.filename, async function (err, result) {
      if (err) {
        let companyName = req.params.companyName;
        let dbName = await getDatebaseName(companyName);
        let errorLogArray = [];
        errorLogArray.push("LMSAPI");
        errorLogArray.push("removeImage");
        errorLogArray.push("remove");
        errorLogArray.push("");
        errorLogArray.push(err.message ?? err);
        errorLogArray.push(null);
        errorLogArray.push(companyName);
        errorLogArray.push(dbName);
        errorLogs(errorLogArray);
      } else {
        res.send({ status: true });
        console.log("Image Deleted successfully");
      }
    });
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("LMSAPI");
    errorLogArray.push("removeImage");
    errorLogArray.push("remove");
    errorLogArray.push("");
    errorLogArray.push(e.Message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
async function getFilepathsMaster(req, res) {
  try {
    var dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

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
        "CALL `get_filepaths_master` (?)",
        [req.params.moduleId],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getFilepathsMaster");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getFilepathsMaster");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**Get comp-off min working hours
 * @ no parameters
 *
 * */

async function getCompOffMinWorkingHours(req, res) {
  try {
    var dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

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
        "CALL `get_compoff_min_working_hours` ()",
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getCompOffMinWorkingHours");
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getCompOffMinWorkingHours");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**Get compOff details*/
async function getCompOff(req, res) {
  try {
    var dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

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
        "CALL `get_compoffs` (?,?)",
        [req.params.employeeId, null],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getCompOff");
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getCompOff");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getCompoffCalender(req, res) {
  try {
    var calender = JSON.parse(req.params.calender);
    let dbName = await getDatebaseName(calender.companyName);
    let companyName = calender.companyName;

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
        "CALL `getcompoff_calendar` (?)",
        [calender.employeeId],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getCompoffCalender");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params.calender));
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
    let companyName = req.params.calender.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getCompoffCalender");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params.calender));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/** Get duration for backdated comp-off leave
 * @no parameters
 * */

async function getDurationforBackdatedCompoffLeave(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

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
        "CALL `get_duration_for_backdated_compoff_leave` ()",
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getDurationforBackdatedCompoffLeave");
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getDurationforBackdatedCompoffLeave");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**Set compOff*/

async function setCompOff(req, res) {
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
        "CALL `set_compoff` (?,?,?,?,?,?,?,?,?)",
        [
          req.body.id,
          req.body.empId,
          req.body.workDate,
          parseInt(req.body.workedHours),
          parseInt(req.body.workedMinutes),
          req.body.reason,
          req.body.rmId,
          req.body.status,
          req.body.remarks,
        ],
        async function (err, result, fields) {
          if (err) {
            res.send({ status: false, message: "Unable to applied comp-off" });
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("setCompOff");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
          } else {
            res.send({
              status: true,
              message: "Comp-off applied successfully",
            });
            if (
              req.body.emaildata.rm_email != "" ||
              req.body.emaildata.rm_email != null
            ) {
              compOffRequestEmail(req.body);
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("setCompOff");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getProfileImage(req, res) {
  /**  ------- For AWS Document Upload -----*/
  if (con_params.tag === "production") {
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
  if (con_params.tag !== "production") {
    try {
      folderName = req.body.filepath;
      var imageData = {};
      var flag = false;
      fs.readFile(folderName + req.body.filename, async function (err, result) {

        if (err) {
          console.log("read file data-error-", err);
          let companyName = req.params.companyName;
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
          await errorLogs(errorLogArray);

          flag = false;
        } else {
          flag = true;
          imageData.image = result;
        }
        imageData.success = flag;
        // imageData.companyShortName=Buffer.from(req.params.companyShortName,'base64').toString('ascii');
        res.send(imageData);
      });
    } catch (e) {
      let companyName = req.params.companyName;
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

function getDatebaseName(companyName) {
  return new Promise(async (res, rej) => {
    try {
      let db_name = await connection.getDatebaseName(companyName);
      if (db_name)
        res(db_name);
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

async function getHandledLeaves(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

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
        // "CALL `get_handled_leaves` (?)",
        "CALL `get_handled_leaves_ml` (?)",
        [req.params.id],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getHandledLeaves");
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getHandledLeaves");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getCompoffLeaveStatus(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

    var listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      const pool = listOfConnections[companyName];
      pool.query(
        "CALL `get_compoff_leave_status`()",
        async function sendStatus(err, result, fields) {
          if (err && err.errno === 1172) {
            // one Comp Off row per leave policy: the procedure expects a single row. On if any policy has it active.
            pool.query(
              "SELECT EXISTS(SELECT 1 FROM lm_leavesmaster WHERE leavename = 'Comp Off Leave' AND status = 'Active') AS compoff_status",
              (e, rows) => sendStatus(e, rows && [rows])
            );
          } else if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getCompoffLeaveStatus");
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
              res.send({ data: result[0][0], status: true });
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getCompoffLeaveStatus");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getCompoffs(req, res) {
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
        "CALL `get_compoffs` (?,?)",
        [req.body.empId, req.body.rmId],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getCompoffs");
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getCompoffs");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getLeavesForApprovals(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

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
        // "CALL `get_leaves_for_approval` (?, ?)",
        "CALL `get_leaves_for_approval_ml` (?, ?)",
        [req.params.id, req.params.role_id],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getLeavesForApprovals");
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getLeavesForApprovals");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function leaveSattus(req, res) {
  let emailData = req.body;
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
        // "CALL `set_approve_leave` (?,?,?,?,?,?,?)",.
        "CALL `set_approve_leave_ml` (?,?,?,?,?,?,?)",
        [
          req.body.id,
          req.body.leaveId,
          req.body.empId,
          req.body.approverId,
          req.body.leaveStatus,
          req.body.reason,
          req.body.detail,
        ],
        async function (err, result, fields) {
          if (err) {
            res.send({ status: false });
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("leaveSattus");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs = await errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            res.send({ status: true, leaveStatus: req.body.leaveStatus });
            if (
              req.body.emaildata.emp_email != "" ||
              req.body.emaildata.emp_email != null
            ) {
              console.log("set_approve_leave_ml result", result);
              const spResult = result[0] && result[0][0];
              const nextLevel = spResult && spResult.next_level;

              if (req.body.leaveStatus == "Approved") {
                if (nextLevel && Number(nextLevel) > 0) {
                  // More levels pending — notify next level approvers
                  sendNextLevelApprovalEmail(emailData, nextLevel, listOfConnections[companyName]);
                } else {
                  // Final approval — notify the employee
                        const approverId = req.body.approverId;

                  console.log(
                    "Approver ID =>",
                    approverId
                  );

                  listOfConnections[companyName].query(

                    `SELECT CONCAT(firstname,' ',lastname) AS approver_name FROM employee WHERE id = ?`,

                    [approverId],

                    function (err, approverResult) {

                      let approverName = '';

                      if (!err && approverResult && approverResult.length > 0) {

                        approverName = approverResult[0].approver_name;

                      }
                      emailData.finalApproverName = approverName;

                      // Send final approval mail
                      approveLeaveRequestEmail(emailData);

                    }

                  );
                  // approveLeaveRequestEmail(emailData);
                }
              } else if (req.body.leaveStatus == "Rejected") {
                const approverId = req.body.approverId
                listOfConnections[companyName].query(

                    `SELECT CONCAT(firstname,' ',lastname) AS approver_name FROM employee WHERE id = ?`,

                    [approverId],

                    function (err, approverResult) {

                      let approverName = '';

                      if (!err && approverResult && approverResult.length > 0) {

                        approverName = approverResult[0].approver_name;

                      }
                      emailData.finalApproverName = approverName;

                      // Send final approval mail
                      rejectedLeaveRequestEmail(emailData);

                    }

                  );
                // rejectedLeaveRequestEmail(emailData);
              } else if (req.body.leaveStatus == "Cancel Approved") {
                 const approverId = req.body.approverId
                listOfConnections[companyName].query(

                    `SELECT CONCAT(firstname,' ',lastname) AS approver_name FROM employee WHERE id = ?`,

                    [approverId],

                    function (err, approverResult) {

                      let approverName = '';

                      if (!err && approverResult && approverResult.length > 0) {

                        approverName = approverResult[0].approver_name;

                      }
                      emailData.finalApproverName = approverName;

                      // Send final approval mail
                      approveCancelLeaveRequestEmail(emailData);

                    }

                  );
                // approveCancelLeaveRequestEmail(emailData);
              } else if (req.body.leaveStatus == "Cancel Rejected") {
                 const approverId = req.body.approverId
                listOfConnections[companyName].query(

                    `SELECT CONCAT(firstname,' ',lastname) AS approver_name FROM employee WHERE id = ?`,

                    [approverId],

                    function (err, approverResult) {

                      let approverName = '';

                      if (!err && approverResult && approverResult.length > 0) {

                        approverName = approverResult[0].approver_name;

                      }
                      emailData.finalApproverName = approverName;

                      // Send final approval mail
                      rejectCancelLeaveRequestEmail(emailData);

                    }

                  );
                // rejectCancelLeaveRequestEmail(emailData);
              }
              else if (req.body.leaveStatus == "Edited") {
                 const approverId = req.body.approverId
                listOfConnections[companyName].query(

                    `SELECT CONCAT(firstname,' ',lastname) AS approver_name FROM employee WHERE id = ?`,

                    [approverId],

                    function (err, approverResult) {

                      let approverName = '';

                      if (!err && approverResult && approverResult.length > 0) {

                        approverName = approverResult[0].approver_name;

                      }
                      emailData.finalApproverName = approverName;

                      // Send final approval mail
                      editLeaveRequestEmail(emailData);

                    }

                  );
                }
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("leaveSattus");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}


async function getCompoffsForApproval(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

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
        "CALL `get_compoffs_for_approval` (?)",
        [req.params.id],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getCompoffsForApproval");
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getCompoffsForApproval");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**completed */
async function setCompoffForApproveOrReject(req, res) {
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
        "CALL `set_compoff` (?,?,?,?,?,?,?,?,?)",
        [
          req.body.id,
          req.body.empid,
          req.body.comp_off_date,
          parseInt(req.body.worked_hours),
          parseInt(req.body.worked_minutes),
          req.body.reason,
          req.body.rmid,
          req.body.status,
          req.body.remarks,
        ],
        async function (err, result, fields) {
          console.log('err-setCompoffForApproveOrReject', err)
          if (err) {
            res.send({ status: false, message: "Unable to applied comp-off" });
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("setCompoffForApproveOrReject");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
          } else {
            res.send({ status: true, compoffStatus: req.body.status });
            if (
              req.body.emaildata.emp_email != "" ||
              req.body.emaildata.emp_email != null
            ) {
              if (req.body.status == "Approved") {
                const approverId = req.body.approverId
                listOfConnections[companyName].query(

                    `SELECT CONCAT(firstname,' ',lastname) AS approver_name FROM employee WHERE id = ?`,

                    [approverId],

                    function (err, approverResult) {

                      let approverName = '';

                      if (!err && approverResult && approverResult.length > 0) {

                        approverName = approverResult[0].approver_name;

                      }
                      emailData.finalApproverName = approverName;

                      // Send final approval mail
                      compOffApprovalRequestEmail(emailData);

                    }

                  );
                // compOffApprovalRequestEmail(req.body);
              } else {
                const approverId = req.body.approverId
                listOfConnections[companyName].query(

                    `SELECT CONCAT(firstname,' ',lastname) AS approver_name FROM employee WHERE id = ?`,

                    [approverId],

                    function (err, approverResult) {

                      let approverName = '';

                      if (!err && approverResult && approverResult.length > 0) {

                        approverName = approverResult[0].approver_name;

                      }
                      emailData.finalApproverName = approverName;

                      // Send final approval mail
                      compOffRejectRequestEmail(emailData);

                    }

                  );
                // compOffRejectRequestEmail(req.body);
              }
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("setCompoffForApproveOrReject");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getLeavesForCancellation(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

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
        "CALL `get_leaves_for_cancellation` (?)",
        [req.params.Id],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getLeavesForCancellation");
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getLeavesForCancellation");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getLeaveCalendarForManager(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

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
        "CALL `get_leave_calendar_for_manager` (?)",
        [req.params.managerId],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getLeaveCalendarForManager");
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getLeaveCalendarForManager");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getMastertables(req, res) {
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
        "CALL `getmastertable` (?,?,?,?)",
        [
          req.body.tableName,
          req.body.status,
          req.body.pageNumber,
          req.body.pageSize,
          dbName,
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getMastertables");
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getMastertables");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getEmployeesForReportingManager(req, res) {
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
        "CALL `get_employees_for_reporting_manager` (?,?)",
        [req.body.managerId, req.body.departmentId],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getEmployeesForReportingManager");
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getEmployeesForReportingManager");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getEmployeeLeaveDetailedReportForManager(req, res) {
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
        "CALL `get_employee_leave_detailed_report_for_manager` (?,?,?,?,?,?,?,?,?)",
        [
          req.body.employeeId,
          req.body.managerId,
          req.body.leaveType,
          req.body.leaveStatus,
          req.body.designation,
          req.body.fromDate,
          req.body.toDate,
          req.body.pageNumber,
          req.body.pageSize,
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getEmployeeLeaveDetailedReportForManager");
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getEmployeeLeaveDetailedReportForManager");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getSummaryReportForManager(req, res) {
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
        "CALL `get_summary_report_for_manager` (?,?,?,?,?)",
        [
          req.body.managerId,
          req.body.employeeId,
          req.body.designationId,
          req.body.departmentId,
          req.body.calenderYear,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_summary_report_for_manager", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_summary_report_for_manager", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/***
 *
 * get_report_for_payroll_processing
 * ***/
async function getReportForPayrollProcessing(req, res) {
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
        "CALL `get_report_for_payroll_processing` (?,?,?)",
        [req.body.empid, req.body.fromDate, req.body.toDate],
        async function (err, result, fields) {

          if (err) {
            console.log("get_report_for_payroll_processing-error-", err);
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getReportForPayrollProcessing");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getReportForPayrollProcessing");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function cancelLeaveRequest(req, res) {
  let emailData = req.body;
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
      let id = req.body.id;
      let empid = req.body.empid;
      let leavetype = req.body.leavetypeid;
      let fromDate = req.body.fromdate;
      let toDate = req.body.todate;
      // var myDateString1,myDateString2;
      // myDateString1 =  fromDate.getFullYear() + '-' +((fromDate.getMonth()+1) < 10 ? '0' + (fromDate.getMonth()+1) : (fromDate.getMonth()+1)) +'-'+ (fromDate.getDate() < 10 ? '0' + fromDate.getDate() : fromDate.getDate());
      // myDateString2 =  toDate.getFullYear() + '-' +((toDate.getMonth()+1) < 10 ? '0' + (toDate.getMonth()+1) : (toDate.getMonth()+1)) +'-'+ (toDate.getDate() < 10 ? '0' + toDate.getDate() : toDate.getDate());
      // let fdate = myDateString1;
      // let tdate = myDateString2;
      let fromhalfday = req.body.fromhalfdayleave;
      let tohalfday = req.body.tohalfdayleave;
      let leavecount = req.body.leavecount;
      let leavereason = req.body.leavereason;
      let contactnumber = req.body.contactnumber;
      let email = req.body.contactemail;
      let address = "";
      let leavestatus = "Cancelled";
      let actionreason = req.body.actionreason;
      let workedDate = req.body.bereavement_relation ? req.body.bereavement_relation : req.body.worked_date ? req.body.worked_date : null
      listOfConnections[companyName].query(
        "CALL `set_employee_leave_ml` (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
        // "CALL `set_employee_leave_ml` (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
        [
          id,
          empid,
          leavetype,
          fromDate,
          toDate,
          fromhalfday,
          tohalfday,
          leavecount,
          leavereason,
          leavestatus,
          contactnumber,
          email,
          address,
          actionreason,
          workedDate,
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("cancelLeaveRequest");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            res.send({ status: true });
            if (
              req.body.emailData.rm_email != "" ||
              req.body.emailData.rm_email != null
            ) {
              cancelLeaveRequestEmail(emailData, companyName);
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("cancelLeaveRequest");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getCarryforwardedLeaveMaxCount(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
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
        "CALL `get_carryforwarded_leave_max_count` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getCarryforwardedLeaveMaxCount");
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
              res.send({ status: true, data: result[0] });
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getCarryforwardedLeaveMaxCount");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/** getLeaveTypesToAdd */
async function getLeaveTypesToAdd(req, res) {
  let dbName = await getDatebaseName(req.params.companyName);
  let companyName = req.params.companyName;
  // the screen sends 'undefined' until a policy is chosen
  let policyType = Number.isNaN(Number(req.params.policyType)) ? null : Number(req.params.policyType)
  try {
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
        "CALL `get_leave_types_to_add` (?)", [policyType],

        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getLeaveTypesToAdd");
            errorLogArray.push("GET");
            errorLogArray.push("");
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else if (result && result.length > 0) {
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
    let errorLogArray = [];
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getLeavesTypeInfo");
    errorLogArray.push("GET");
    errorLogArray.push("");
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
// ─── Leave Approval Level Helpers ────────────────────────────────────────────

function formatDate(dateStr) {
  const d = new Date(dateStr);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  return `${day}-${month}-${d.getFullYear()}`;
}

function dbQuery(db, sql, params) {
  return new Promise((resolve, reject) => {
    db.query(sql, params, (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
}

async function getLeaveDbConnection(companyName) {
  const dbName = await getDatebaseName(companyName);
  if (!dbName) throw new Error('DB not found: ' + companyName);
  let conn = connection.checkExistingDBConnection(companyName);
  if (!conn.succes) {
    conn[companyName] = await connection.getNewDBConnection(companyName, dbName);
  }
  return conn[companyName];
}

function findApplicableLevel(levels, leaveCount) {
  const count = parseFloat(leaveCount);
  return levels.find(l =>
    // count > parseFloat(l.min_leave_count) &&
    // count <= parseFloat(l.max_leave_count)
    count > 0
  ) || null;
}
function findApplicableLevelsforCancel(levels, leaveCount) {
  const count = parseFloat(leaveCount);

  return levels.find(l => {
    const min = parseFloat(l.min_leave_count || 0);
    const max = parseFloat(l.max_leave_count || Infinity);

    return count >= min && count <= max;
  }) || null;
}
async function resolveApproverEmails(db, level, mailData) {
  const { role_id, emp_id } = level;

  if (role_id === 1) {
    // Specific person — use emp_id from the level config
    const rows = await dbQuery(db,
      `SELECT officeemail,
              CONCAT(firstname, ' ', IFNULL(lastname, '')) AS name
       FROM employee WHERE id = ? AND status = 1 LIMIT 1`,
      [emp_id]
    );
    return rows[0] ? [{ email: rows[0].officeemail, name: rows[0].name }] : [];
  }

  if (role_id === 2) {
    // Reporting Manager — already resolved by caller, reuse from mailData
    const email = mailData.emailData && mailData.emailData.rm_email;
    const name = mailData.emailData && mailData.emailData.rm_name;
    return email ? [{ email, name: name || 'Manager' }] : [];
  }

  if ([3, 6, 9, 18].includes(role_id)) {
    // Role-based — all active employees holding that role with no effectivedate
    const rows = await dbQuery(db,
      `SELECT e.officeemail,
              CONCAT(e.firstname, ' ', IFNULL(e.lastname, '')) AS name
       FROM employee_roles er
       JOIN employee e ON e.id = er.employee_id
       WHERE er.role_id = ? AND er.effective_to_date IS NULL AND e.status = 1`,
      [role_id]
    );
    console.log("emails", rows, role_id)
    return rows.map(r => ({ email: r.officeemail, name: r.name }));
  }

  return [];
}

function buildLeaveRequestHtml(mailData, approverName, fdate, tdate) {
  const url = global_url + 'Login';
  return `<html>
    <head><title>Leave Request</title></head>
    <body style="font-family:'Segoe UI',sans-serif;color:#7A7A7A">
    <div style="margin-left:10%;margin-right:10%;border:1px solid #7A7A7A;padding:40px;">
      <p style="color:black">Hi ${approverName},</p>
      <p style="color:black">A new leave request by <strong>${mailData.emailData.emp_name}</strong> is awaiting your approval.</p>
      <table border="1" style="border-collapse:collapse;color:black">
        <tbody>
          <tr><td width="30%"><b>Leave Type</b></td><td>${mailData.leavetypename}</td></tr>
          <tr><td width="30%"><b>From Date</b></td><td>${fdate}</td></tr>
          <tr><td width="30%"><b>To Date</b></td><td>${tdate}</td></tr>
          <tr><td width="30%"><b>Leave Count</b></td><td>${mailData.leaveCount}</td></tr>
          <tr><td width="30%"><b>Reason</b></td><td>${mailData.reason}</td></tr>
        </tbody>
      </table>
      <p style="color:black">Best regards,<br/>${mailData.emailData.emp_name}</p>
      <hr style="border:0;border-top:3px double #8c8c8c"/>
      <p style="color:black">Click here to perform a quick action: <a href="${url}">${url}</a></p>
    </div></body></html>`;
}

async function sendLeaveApprovalEmail(mailData) {
  try {
    const companyName = mailData.companyName;
    const leaveTypeId = mailData.leaveTypeId;
    const leaveCount = parseFloat(mailData.leaveCount);

    const db = await getLeaveDbConnection(companyName);

    // Fetch approval levels for this leave type
    const levelsResult = await dbQuery(db, 'CALL get_leave_approval_levels(?)', [leaveTypeId]);
    const row = levelsResult && levelsResult[0] && levelsResult[0][0];

    const rmEmail = mailData.emailData && mailData.emailData.rm_email;

    if (!row || !row.levels) {
      // No approval levels configured — existing flow
      if (rmEmail) leaveRequestEmail(mailData);
      return;
    }

    const levels = typeof row.levels === 'string' ? JSON.parse(row.levels) : row.levels;
    const applicableLevel = findApplicableLevel(levels, leaveCount);

    if (!applicableLevel) {
      // Leave count outside all configured ranges — existing flow
      if (rmEmail) leaveRequestEmail(mailData);
      return;
    }

    const approvers = await resolveApproverEmails(db, applicableLevel, mailData);
    const validApprovers = approvers.filter(a => a.email);

    if (!validApprovers.length) {
      // No valid recipients resolved — existing flow
      if (rmEmail) leaveRequestEmail(mailData);
      return;
    }

    const fdate = formatDate(mailData.fromDate);
    const tdate = formatDate(mailData.toDate);

    const transporter = nodemailer.createTransport({
      host: 'smtp-mail.outlook.com',
      secureConnection: false,
      port: 587,
      tls: { ciphers: 'SSLv3' },
      auth: { user: 'no-reply@spryple.com', pass: require("./config/secrets")("SMTP_PASSWORD") }
    });

    console.log(`[sendLeaveApprovalEmail] level_id=${applicableLevel.level_id} role_id=${applicableLevel.role_id} leaveCount=${leaveCount} | sending to: ${validApprovers.map(a => `${a.name} <${a.email}>`).join(', ')}`);

    for (const approver of validApprovers) {
      await transporter.sendMail({
        from: 'no-reply@spryple.com',
        to: approver.email,
        subject: `Leave Request by ${mailData.emailData.emp_name}`,
        html: buildLeaveRequestHtml(mailData, approver.name || 'Sir/Madam', fdate, tdate)
      });
      console.log(`[sendLeaveApprovalEmail] sent to ${approver.name} <${approver.email}>`);
    }
  } catch (e) {
    console.error('sendLeaveApprovalEmail:', e);
    // Last-resort fallback
    const rmEmail = mailData.emailData && mailData.emailData.rm_email;
    if (rmEmail) try { leaveRequestEmail(mailData); } catch (_) { }
  }
}

async function sendNextLevelApprovalEmail(reqBody, nextLevel, db) {
  try {
    // Normalise field names — leaveSattus uses lowercase emaildata / leavedata
    const emaildata = reqBody.emaildata || reqBody.emailData || {};
    const leavedata = reqBody.leavedata || {};

    const leaveTypeId = leavedata.leavetype || leavedata.leavetype_id || reqBody.leaveTypeId;
    if (!leaveTypeId) {
      console.warn('[sendNextLevelApprovalEmail] no leaveTypeId, skipping');
      return;
    }

    // Fetch approval levels for this leave type
    const levelsResult = await dbQuery(db, 'CALL get_leave_approval_levels(?)', [leaveTypeId]);
    const row = levelsResult && levelsResult[0] && levelsResult[0][0];

    if (!row || !row.levels) {
      console.warn('[sendNextLevelApprovalEmail] no levels configured');
      return;
    }

    const levels = typeof row.levels === 'string' ? JSON.parse(row.levels) : row.levels;
    const targetLevel = levels.find(l => Number(l.level_id) === Number(nextLevel));

    if (!targetLevel) {
      console.warn(`[sendNextLevelApprovalEmail] no config for level_id=${nextLevel}`);
      return;
    }

    // Build a mailData shape compatible with resolveApproverEmails (needs emailData uppercase)
    const normalised = {
      ...reqBody,
      emailData: emaildata,
      leaveTypeId,
      leaveCount: leavedata.leavecount || reqBody.leaveCount,
      fromDate: leavedata.fromdate || reqBody.fromDate,
      toDate: leavedata.todate || reqBody.toDate,
      reason: leavedata.leavereason || reqBody.reason,
      leavetypename: leavedata.display_name || leavedata.leavetypename || reqBody.leavetypename
    };

    const approvers = await resolveApproverEmails(db, targetLevel, normalised);
    const validApprovers = approvers.filter(a => a.email);

    if (!validApprovers.length) {
      console.warn(`[sendNextLevelApprovalEmail] no valid recipients for level_id=${nextLevel}`);
      return;
    }

    const fdate = formatDate(normalised.fromDate);
    const tdate = formatDate(normalised.toDate);

    const transporter = nodemailer.createTransport({
      host: 'smtp-mail.outlook.com',
      secureConnection: false,
      port: 587,
      tls: { ciphers: 'SSLv3' },
      auth: { user: 'no-reply@spryple.com', pass: require("./config/secrets")("SMTP_PASSWORD") }
    });

    console.log(`[sendNextLevelApprovalEmail] next_level=${nextLevel} role_id=${targetLevel.role_id} | sending to: ${validApprovers.map(a => `${a.name} <${a.email}>`).join(', ')}`);

    for (const approver of validApprovers) {
      await transporter.sendMail({
        from: 'no-reply@spryple.com',
        to: approver.email,
        subject: `Leave Request by ${emaildata.emp_name || ''}`,
        html: buildLeaveRequestHtml(normalised, approver.name || 'Sir/Madam', fdate, tdate)
      });
      console.log(`[sendNextLevelApprovalEmail] sent to ${approver.name} <${approver.email}>`);
    }
  } catch (e) {
    console.error('[sendNextLevelApprovalEmail]:', e);
  }
}



/** new leave request */
function leaveRequestEmail(mailData) {
  let fdate =
    (new Date(mailData.fromDate).getDate() < 10
      ? "0" + new Date(mailData.fromDate).getDate()
      : new Date(mailData.fromDate).getDate()) +
    "-" +
    (new Date(mailData.fromDate).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.fromDate).getMonth() + 1)
      : new Date(mailData.fromDate).getMonth() + 1) +
    "-" +
    new Date(mailData.fromDate).getFullYear();
  let tdate =
    (new Date(mailData.toDate).getDate() < 10
      ? "0" + new Date(mailData.toDate).getDate()
      : new Date(mailData.toDate).getDate()) +
    "-" +
    (new Date(mailData.toDate).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.toDate).getMonth() + 1)
      : new Date(mailData.toDate).getMonth() + 1) +
    "-" +
    new Date(mailData.toDate).getFullYear();
  // let fdate =new Date(mailData.fromDate).getDate()+'-'+(new Date(mailData.fromDate).getMonth()+1) +'-'+new Date(mailData.fromDate).getFullYear()
  // let tdate =new Date(mailData.toDate).getDate()+'-'+(new Date(mailData.toDate).getMonth()+1) +'-'+new Date(mailData.toDate).getFullYear()
  try {
    let email = mailData.emailData.rm_email;
    let reportingemail = mailData.emailData.rm_reporting_email;

    if (!email) {
      console.warn('leaveRequestEmail: no recipient email, skipping send');
      return;
    }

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

    var url = global_url + "Login";
    var html = `<html>
      <head>
      <title>Leave Request</title></head>
      <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
      <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
    
      <p style="color:black">Hi ${mailData.emailData.rm_name},</p>
  
      <p style="color:black">A new leave request by  ${mailData.emailData.emp_name} is awaiting your approval.</p>
      <table border="1" style='border-collapse:collapse;color:black'>
       <tbody>
       <tr>
       <td width="30%"><b>Leave Type</b></td>
       <td>${mailData.leavetypename}</td>
        </tr>
         <tr>
         <td width="30%"><b>From Date</b></td>
         <td>${fdate}</td>
          </tr>
 
          <tr>
          <td width="30%"><b>To Date</b></td>
          <td>${tdate}</td>
           </tr>
 
           <tr>
          <td width="30%"><b>Leave Count</b></td>
          <td>${mailData.leaveCount}</td>
           </tr>
           <tr>
           <td width="30%"><b>Reason</b></td>
           <td>${mailData.reason}</td>
            </tr>
 
       </tbody>
       </table>
       <p style="color:black">Best regards,</p>
       <p style="color:black">${mailData.emailData.emp_name}</p>
  
       <hr style="border: 0; border-top: 3px double #8c8c8c"/>
       <p style="color:black">Click here to perform a quick action on this request: <a href="${url}" >${url} </a></p>  
     
      </div></body>
      </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      cc: reportingemail != null ? reportingemail : "",
      subject: "Leave Request by" + " " + mailData.emailData.emp_name,
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("leaveRequestEmail :", e);
  }
}
/** approved leave request mail to employee */
function approveLeaveRequestEmail(mailData) {
  var date_time = new Date();
  let fdate =
    (new Date(mailData.leavedata.fromdate).getDate() < 10
      ? "0" + new Date(mailData.leavedata.fromdate).getDate()
      : new Date(mailData.leavedata.fromdate).getDate()) +
    "-" +
    (new Date(mailData.leavedata.fromdate).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.leavedata.fromdate).getMonth() + 1)
      : new Date(mailData.leavedata.fromdate).getMonth() + 1) +
    "-" +
    new Date(mailData.leavedata.fromdate).getFullYear();
  let tdate =
    (new Date(mailData.leavedata.todate).getDate() < 10
      ? "0" + new Date(mailData.leavedata.todate).getDate()
      : new Date(mailData.leavedata.todate).getDate()) +
    "-" +
    (new Date(mailData.leavedata.todate).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.leavedata.todate).getMonth() + 1)
      : new Date(mailData.leavedata.todate).getMonth() + 1) +
    "-" +
    new Date(mailData.leavedata.todate).getFullYear();
  let current_date =
    (new Date(date_time).getDate() < 10
      ? "0" + new Date(date_time).getDate()
      : new Date(date_time).getDate()) +
    "-" +
    (new Date(date_time).getMonth() + 1 < 10
      ? "0" + (new Date(date_time).getMonth() + 1)
      : new Date(date_time).getMonth() + 1) +
    "-" +
    new Date(date_time).getFullYear();

  try {
    let email = mailData.emaildata.emp_email;
    let reportingemail = mailData.emaildata.rm_reporting_email;
    let approvereason =
      mailData.reason != undefined || null ? mailData.reason : "";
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
      <title>Approved Leave Request</title></head>
      <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
      <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
    
      <p style="color:black">Hi ${mailData.emaildata.emp_name},</p>
  
      <p style="color:black">A leave request by you has been Approved by ${mailData.finalApproverName}.</p>
      
      <table border="1" style='border-collapse:collapse;color:black'>
      <tbody>
      <tr>
      <td width="30%"><b>Leave Type</b></td>
      <td>${mailData.leavedata.display_name}</td>
       </tr>
        <tr>
        <td width="30%"><b>From Date</b></td>
        <td>${fdate}</td>
         </tr>
      
         <tr>
         <td width="30%"><b>To Date</b></td>
         <td>${tdate}</td>
          </tr>
      
          <tr>
         <td width="30%"><b>Leave Count</b></td>
         <td>${mailData.leavedata.leavecount}</td>
          </tr>

          <tr>
         <td width="30%"><b>Approved Date</b></td>
         <td>${current_date}</td>
          </tr>

          <tr>
          <td width="30%"><b>Reason</b></td>
          <td>${mailData.leavedata.leavereason}</td>
           </tr>
 
      
      </tbody>
      </table>
       <p style="color:black">Best regards,</p>
      <p style="color:black"><b>Spryple Mailer Team</b></p>
       <hr style="border: 0; border-top: 3px double #8c8c8c"/>
      </div></body>
      </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      cc: reportingemail != null ? reportingemail : "",
      subject: "Leave Request Approved by" + " " + mailData.finalApproverName,
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("approveLeaveRequestEmail :", e);
  }
}

function rejectedLeaveRequestEmail(mailData) {
  let fdate =
    (new Date(mailData.leavedata.fromdate).getDate() < 10
      ? "0" + new Date(mailData.leavedata.fromdate).getDate()
      : new Date(mailData.leavedata.fromdate).getDate()) +
    "-" +
    (new Date(mailData.leavedata.fromdate).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.leavedata.fromdate).getMonth() + 1)
      : new Date(mailData.leavedata.fromdate).getMonth() + 1) +
    "-" +
    new Date(mailData.leavedata.fromdate).getFullYear();
  let tdate =
    (new Date(mailData.leavedata.todate).getDate() < 10
      ? "0" + new Date(mailData.leavedata.todate).getDate()
      : new Date(mailData.leavedata.todate).getDate()) +
    "-" +
    (new Date(mailData.leavedata.todate).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.leavedata.todate).getMonth() + 1)
      : new Date(mailData.leavedata.todate).getMonth() + 1) +
    "-" +
    new Date(mailData.leavedata.todate).getFullYear();
  var date_time = new Date();
  let current_date =
    (new Date(date_time).getDate() < 10
      ? "0" + new Date(date_time).getDate()
      : new Date(date_time).getDate()) +
    "-" +
    (new Date(date_time).getMonth() + 1 < 10
      ? "0" + (new Date(date_time).getMonth() + 1)
      : new Date(date_time).getMonth() + 1) +
    "-" +
    new Date(date_time).getFullYear();

  try {
    let email = mailData.emaildata.emp_email;
    let reportingemail = mailData.emaildata.rm_reporting_email;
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
      <title>Rejected Leave Request</title></head>
      <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
      <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
    
      <p style="color:black">Hi ${mailData.emaildata.emp_name},</p>
  
      <p style="color:black">A leave request by you has been Rejected by ${mailData.finalApproverName}.</p>
      
      <table border="1" style='border-collapse:collapse;color:black'>
      <tbody>
      <tr>
      <td width="30%"><b>Leave Type</b></td>
      <td>${mailData.leavedata.display_name}</td>
       </tr>
        <tr>
        <td width="30%"><b>From Date</b></td>
        <td>${fdate}</td>
         </tr>
      
         <tr>
         <td width="30%"><b>To Date</b></td>
         <td>${tdate}</td>
          </tr>
      
          <tr>
         <td width="30%"><b>Leave Count</b></td>
         <td>${mailData.leavedata.leavecount}</td>
          </tr>

          <tr>
          <td width="30%"><b>Reason</b></td>
          <td>${mailData.leavedata.leavereason}</td>
           </tr>

           <tr>
           <td width="30%"><b>Rejected Date</b></td>
           <td>${current_date}</td>
            </tr>

           <tr>
           <td width="30%"><b>Rejected Reason</b></td>
           <td>${mailData.reason}</td>
            </tr>
      
      </tbody>
      </table>
  <p style="color:black">Best regards,</p>
  <p style="color:black">${mailData.finalApproverName}.</p>
  
       <hr style="border: 0; border-top: 3px double #8c8c8c"/>
      </div></body>
      </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      cc: reportingemail != null ? reportingemail : "",
      subject: "Leave Request Rejected by" + " " + mailData.finalApproverName,
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("rejectedLeaveRequestEmail :", e);
  }
}

function compOffRequestEmail(mailData) {
  try {
    let wdate =
      (new Date(mailData.workDate).getDate() < 10
        ? "0" + new Date(mailData.workDate).getDate()
        : new Date(mailData.workDate).getDate()) +
      "-" +
      (new Date(mailData.workDate).getMonth() + 1 < 10
        ? "0" + (new Date(mailData.workDate).getMonth() + 1)
        : new Date(mailData.workDate).getMonth() + 1) +
      "-" +
      new Date(mailData.workDate).getFullYear();
    // let wdate =new Date(mailData.workDate).getDate()+'-'+(new Date(mailData.workDate).getMonth()+1) +'-'+new Date(mailData.workDate).getFullYear()

    let email = mailData.emaildata.rm_email;
    let reportingemail = mailData.emaildata.rm_reporting_email;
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

    var url = global_url + "Login";

    var html = `<html>
      <head>
      <title>Comp-off request</title></head>
      <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
      <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
    
      <p style="color:black">Hi ${mailData.emaildata.rm_name},</p>
  
      <p style="color:black">A new comp-off request by ${mailData.emaildata.emp_name} is awaiting your approval</p>
      
      <table border="1" style='border-collapse:collapse;color:black'>
      <tbody>
      <tr>
      <td width="30%"><b>Worked Date</b></td>
      <td>${wdate}</td>
       </tr>
        <tr>
        <td width="30%"><b>Worked Hours</b></td>
        <td>${mailData.workedHours}</td>
         </tr>
      
         <tr>
         <td width="30%"><b>Minutes</b></td>
         <td>${mailData.workedMinutes}</td>
          </tr>
      
          <tr>
         <td width="30%"><b>Reason</b></td>
         <td>${mailData.reason}</td>
          </tr>
       </tbody>
      </table>
       <p style="color:black">Best regards,</p>
       <p style="color:black">${mailData.emaildata.emp_name}</p>
  
       <hr style="border: 0; border-top: 3px double #8c8c8c"/>
       <p style="color:black">Click here to perform a quick action on this request: <a href="${url}" >${url} </a></p>  
     
      </div></body>
      </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      cc: reportingemail != null ? reportingemail : "",
      subject: "Comp-Off Request by" + " " + mailData.emaildata.emp_name,
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("compOffRequestEmail :", e);
  }
}

function compOffApprovalRequestEmail(mailData) {
  try {
    let email = mailData.emaildata.emp_email;
    let reportingemail = mailData.emaildata.rm_reporting_email;
    let wdate =
      (new Date(mailData.comp_off_worked_date).getDate() < 10
        ? "0" + new Date(mailData.comp_off_worked_date).getDate()
        : new Date(mailData.comp_off_worked_date).getDate()) +
      "-" +
      (new Date(mailData.comp_off_worked_date).getMonth() + 1 < 10
        ? "0" + (new Date(mailData.comp_off_worked_date).getMonth() + 1)
        : new Date(mailData.comp_off_worked_date).getMonth() + 1) +
      "-" +
      new Date(mailData.comp_off_worked_date).getFullYear();
    var date_time = new Date();
    let current_date =
      (new Date(date_time).getDate() < 10
        ? "0" + new Date(date_time).getDate()
        : new Date(date_time).getDate()) +
      "-" +
      (new Date(date_time).getMonth() + 1 < 10
        ? "0" + (new Date(date_time).getMonth() + 1)
        : new Date(date_time).getMonth() + 1) +
      "-" +
      new Date(date_time).getFullYear();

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
      <title>Comp-off request approve</title></head>
      <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
      <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
    
      <p style="color:black">Hi ${mailData.emaildata.emp_name},</p>
  
      <p style="color:black">A comp-off request by you has been Approved by ${mailData.finalApproverName}</p>
      <table border="1" style='border-collapse:collapse;color:black'>
      <tbody>
      <tr>
      <td width="30%"><b>Worked Date</b></td>
      <td>${wdate}</td>
       </tr>
        <tr>
        <td width="30%"><b>Worked Hours</b></td>
        <td>${mailData.worked_hours}</td>
         </tr>
      
         <tr>
         <td width="30%"><b>Minutes</b></td>
         <td>${mailData.worked_minutes}</td>
          </tr>

          <tr>
          <td width="30%"><b>Approved Date</b></td>
          <td>${current_date}</td>
           </tr>
      
          <tr>
         <td width="30%"><b>Reason</b></td>
         <td>${mailData.reason}</td>
          </tr>
       </tbody>
      </table> <p style="color:black">Best regards,</p>
       <p style="color:black"><b>Spryple Mailer Team</b></p>
       <hr style="border: 0; border-top: 3px double #8c8c8c"/>
      </div></body>
      </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      cc: reportingemail != null ? reportingemail : "",
      subject:
        "Comp-Off Request Approved by" + " " + mailData.finalApproverName,
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("compOffApprovalRequestEmail:", e);
  }
}

function compOffRejectRequestEmail(mailData) {
  try {
    let email = mailData.emaildata.emp_email;
    let reportingemail = mailData.emaildata.rm_reporting_email;
    let wdate =
      (new Date(mailData.comp_off_worked_date).getDate() < 10
        ? "0" + new Date(mailData.comp_off_worked_date).getDate()
        : new Date(mailData.comp_off_worked_date).getDate()) +
      "-" +
      (new Date(mailData.comp_off_worked_date).getMonth() + 1 < 10
        ? "0" + (new Date(mailData.comp_off_worked_date).getMonth() + 1)
        : new Date(mailData.comp_off_worked_date).getMonth() + 1) +
      "-" +
      new Date(mailData.comp_off_worked_date).getFullYear();
    var date_time = new Date();
    let current_date =
      (new Date(date_time).getDate() < 10
        ? "0" + new Date(date_time).getDate()
        : new Date(date_time).getDate()) +
      "-" +
      (new Date(date_time).getMonth() + 1 < 10
        ? "0" + (new Date(date_time).getMonth() + 1)
        : new Date(date_time).getMonth() + 1) +
      "-" +
      new Date(date_time).getFullYear();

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
      <title>Comp-off reject</title></head>
      <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
      <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
    
      <p style="color:black">Hi ${mailData.emaildata.emp_name},</p>
  
      <p style="color:black">A comp-off request by you has been Rejected by ${mailData.finalApproverName}</p>
      
      <table border="1" style='border-collapse:collapse;color:black'>
      <tbody>
      <tr>
      <td width="30%"><b>Worked Date</b></td>
      <td>${wdate}</td>
       </tr>

       <tr>
       <td width="30%"><b>Worked Hours</b></td>
       <td>${mailData.worked_hours}</td>
        </tr>

        <tr>
        <td width="30%"><b>Minutes</b></td>
        <td>${mailData.worked_minutes}</td>
         </tr>

         <tr>
         <td width="30%"><b>Reason</b></td>
         <td>${mailData.reason}</td>
          </tr>

          <tr>
          <td width="30%"><b>Rejected Date</b></td>
          <td>${current_date}</td>
           </tr>

          <tr>
         <td width="30%"><b>Reject Reason</b></td>
         <td>${mailData.remarks}</td>
          </tr>
      </tbody>
      </table>

       <p style="color:black">Best regards,</p>
       <p style="color:black">${mailData.emaildata.rm_name}</p>
  
       <hr style="border: 0; border-top: 3px double #8c8c8c"/>
      </div></body>
      </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      cc: reportingemail != null ? reportingemail : "",
      subject:
        "Comp-Off Request Rejected by" + " " + mailData.finalApproverName,
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("compOffRejectRequestEmail:", e);
  }
}

async function cancelLeaveRequestEmail(mailData, companyName) {
  try {

    const leaveTypeId = mailData.leavetypeid;
    const leaveCount = parseFloat(mailData.leavecount);

    const db = await getLeaveDbConnection(companyName);

    const levelsResult = await dbQuery(
      db,
      'CALL get_leave_approval_levels(?)',
      [leaveTypeId]
    );

    const row = levelsResult?.[0]?.[0];

    const rmFallback = async () => {
      const rmEmail = mailData.emailData?.rm_email;

      if (rmEmail) {
        await sendCancelMailToRecipients([
          {
            email: rmEmail,
            name: mailData.emailData.rm_name
          }
        ], mailData);
      }
    };

    if (!row?.levels) {
      console.warn('[cancelLeaveRequestEmail] no levels config');
      return rmFallback();
    }

    const levels =
      typeof row.levels === 'string'
        ? JSON.parse(row.levels)
        : row.levels;

    //  CORRECT LEVEL SELECTION
    const applicableLevel = findApplicableLevelsforCancel(levels, leaveCount);

    if (!applicableLevel) {
      console.warn('[cancelLeaveRequestEmail] no matching level');
      return rmFallback();
    }

    console.log(
      '[cancelLeaveRequestEmail] matched level:',
      applicableLevel.level_id
    );

    //  FIXED: proper payload structure
    const approvers = await resolveApproverEmails(
      db,
      applicableLevel,
      {
        ...mailData,
        leaveTypeId,
        leaveCount
      }
    );

    const validApprovers = approvers.filter(a => a.email);

    if (!validApprovers.length) {
      console.warn('[cancelLeaveRequestEmail] no approvers found');
      return;
    }

    return await sendCancelMailToRecipients(
      validApprovers,
      mailData
    );

  } catch (e) {
    console.log('cancelLeaveRequestEmail:', e);
  }
}
async function sendCancelMailToRecipients(recipients, mailData) {

  const fdate = formatDate(mailData.fromdate);
  const tdate = formatDate(mailData.todate);
  const aprdate = formatDate(mailData.approvedon);

  const transporter = nodemailer.createTransport({
    host: "smtp-mail.outlook.com",
    secureConnection: false,
    port: 587,
    tls: { ciphers: "SSLv3" },
    auth: {
      user: "no-reply@spryple.com",
      pass: require("./config/secrets")("SMTP_PASSWORD"),
    },
  });

  for (const approver of recipients) {

    // await transporter.sendMail({
    //   from: "no-reply@spryple.com",
    //   to: approver.email,
    //   subject: `Leave Cancel Request by ${mailData.emailData.emp_name}`,
    //   html: `
    //     <html>
    //     <body>
    //       <p>Hi ${approver.name}</p>

    //       <p>
    //         Leave cancelled by ${mailData.emailData.emp_name}
    //       </p>

    //       <table border="1">
    //         <tr><td>Leave Type</td><td>${mailData.leavetype}</td></tr>
    //         <tr><td>From</td><td>${fdate}</td></tr>
    //         <tr><td>To</td><td>${tdate}</td></tr>
    //         <tr><td>Count</td><td>${mailData.leavecount}</td></tr>
    //         <tr><td>Reason</td><td>${mailData.actionreason}</td></tr>
    //         <tr><td>Approved Date</td><td>${aprdate}</td></tr>
    //       </table>

    //     </body>
    //     </html>
    //   `
    // });
    
        var html = `
          <html>
          <head>
          <title>Cancel Leave Request</title></head>
          <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
          <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">

          <p style="color:black">Hi ${approver.name},</p>

          <p style="color:black">
            A new leave request cancelled by ${mailData.emailData.emp_name} is awaiting your approval
          </p>

          <table border="1" style='border-collapse:collapse;color:black'>
          <tbody>

            <tr>
              <td width="30%"><b>Leave Type</b></td>
              <td>${mailData.leavetype}</td>
            </tr>

            <tr>
              <td width="30%"><b>From Date</b></td>
              <td>${fdate}</td>
            </tr>

            <tr>
              <td width="30%"><b>To Date</b></td>
              <td>${tdate}</td>
            </tr>

            <tr>
              <td width="30%"><b>Leave Count</b></td>
              <td>${mailData.leavecount}</td>
            </tr>

            <tr>
              <td width="30%"><b>Cancel Reason</b></td>
              <td>${mailData.actionreason}</td>
            </tr>

            <tr>
              <td width="30%"><b>Approved Date</b></td>
              <td>${aprdate}</td>
            </tr>

          </tbody>
          </table>

          <p style="color:black">Best regards,</p>
          <p style="color:black">${mailData.emailData.emp_name}</p>

          <hr style="border: 0; border-top: 3px double #8c8c8c"/>
          </div></body>
          </html>
        `;

        await transporter.sendMail({
          from: "no-reply@spryple.com",
          to: approver.email,
          subject: "Leave request cancelled by " + mailData.emailData.emp_name,
          html
        });

    console.log(
      `[cancelLeaveRequestEmail] sent to ${approver.name} <${approver.email}>`
    );
  }
}

function approveCancelLeaveRequestEmail(mailData) {
  let fdate =
    (new Date(mailData.leavedata.fromdate).getDate() < 10
      ? "0" + new Date(mailData.leavedata.fromdate).getDate()
      : new Date(mailData.leavedata.fromdate).getDate()) +
    "-" +
    (new Date(mailData.leavedata.fromdate).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.leavedata.fromdate).getMonth() + 1)
      : new Date(mailData.leavedata.fromdate).getMonth() + 1) +
    "-" +
    new Date(mailData.leavedata.fromdate).getFullYear();
  let tdate =
    (new Date(mailData.leavedata.todate).getDate() < 10
      ? "0" + new Date(mailData.leavedata.todate).getDate()
      : new Date(mailData.leavedata.todate).getDate()) +
    "-" +
    (new Date(mailData.leavedata.todate).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.leavedata.todate).getMonth() + 1)
      : new Date(mailData.leavedata.todate).getMonth() + 1) +
    "-" +
    new Date(mailData.leavedata.todate).getFullYear();
  var date_time = new Date();
  let current_date =
    (new Date(date_time).getDate() < 10
      ? "0" + new Date(date_time).getDate()
      : new Date(date_time).getDate()) +
    "-" +
    (new Date(date_time).getMonth() + 1 < 10
      ? "0" + (new Date(date_time).getMonth() + 1)
      : new Date(date_time).getMonth() + 1) +
    "-" +
    new Date(date_time).getFullYear();

  try {
    let email = mailData.emaildata.emp_email;
    let reportingemail = mailData.emaildata.rm_reporting_email;
    let approvereason =
      mailData.reason != undefined || null ? mailData.reason : "";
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
      <title>Approve Cancel Leave Request</title></head>
      <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
      <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
    
      <p style="color:black">Hi ${mailData.emaildata.emp_name},</p>
  
      <p style="color:black">A Cancelled leave request by you has been Approved by ${mailData.finalApproverName}</p>
      <table border="1" style='border-collapse:collapse;color:black'>
      <tbody>
      <tr>
      <td width="30%"><b>Leave Type</b></td>
      <td>${mailData.leavedata.display_name}</td>
       </tr>
        <tr>
        <td width="30%"><b>From Date</b></td>
        <td>${fdate}</td>
         </tr>
      
         <tr>
         <td width="30%"><b>To Date</b></td>
         <td>${tdate}</td>
          </tr>
      
          <tr>
         <td width="30%"><b>Leave Count</b></td>
         <td>${mailData.leavedata.leavecount}</td>
          </tr>

          <tr>
          <td width="30%"><b>Approved Date</b></td>
          <td>${current_date}</td>
           </tr>

          <tr>
          <td width="30%"><b>Reason</b></td>
          <td>${mailData.leavedata.leavereason}</td>
           </tr>
      </tbody>
      </table>

       <p style="color:black">Best regards,</p>
       <p style="color:black"><b>Spryple Mailer Team</b></p>
       <hr style="border: 0; border-top: 3px double #8c8c8c"/>
      </div></body>
      </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      cc: reportingemail != null ? reportingemail : "",
      subject:
        "Cancelled Leave request approved by " +
        " " +
        mailData.finalApproverName,
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("approveCancelLeaveRequestEmail :", e);
  }
}

function rejectCancelLeaveRequestEmail(mailData) {
  let fdate =
    (new Date(mailData.leavedata.fromdate).getDate() < 10
      ? "0" + new Date(mailData.leavedata.fromdate).getDate()
      : new Date(mailData.leavedata.fromdate).getDate()) +
    "-" +
    (new Date(mailData.leavedata.fromdate).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.leavedata.fromdate).getMonth() + 1)
      : new Date(mailData.leavedata.fromdate).getMonth() + 1) +
    "-" +
    new Date(mailData.leavedata.fromdate).getFullYear();
  let tdate =
    (new Date(mailData.leavedata.todate).getDate() < 10
      ? "0" + new Date(mailData.leavedata.todate).getDate()
      : new Date(mailData.leavedata.todate).getDate()) +
    "-" +
    (new Date(mailData.leavedata.todate).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.leavedata.todate).getMonth() + 1)
      : new Date(mailData.leavedata.todate).getMonth() + 1) +
    "-" +
    new Date(mailData.leavedata.todate).getFullYear();
  var date_time = new Date();
  let current_date =
    (new Date(date_time).getDate() < 10
      ? "0" + new Date(date_time).getDate()
      : new Date(date_time).getDate()) +
    "-" +
    (new Date(date_time).getMonth() + 1 < 10
      ? "0" + (new Date(date_time).getMonth() + 1)
      : new Date(date_time).getMonth() + 1) +
    "-" +
    new Date(date_time).getFullYear();
  try {
    let email = mailData.emaildata.emp_email;
    let reportingemail = mailData.emaildata.rm_reporting_email;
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
      <title>Rejected Cancel Leave Request</title></head>
      <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
      <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
    
      <p style="color:black">Hi ${mailData.emaildata.emp_name},</p>
  
      <p style="color:black">A Cancelled leave request by you has been Rejected by ${mailData.finalApproverName} </p>
      
      <table border="1" style='border-collapse:collapse;color:black'>
      <tbody>
      <tr>
      <td width="30%"><b>Leave Type</b></td>
      <td>${mailData.leavedata.display_name}</td>
       </tr>
        <tr>
        <td width="30%"><b>From Date</b></td>
        <td>${fdate}</td>
         </tr>
      
         <tr>
         <td width="30%"><b>To Date</b></td>
         <td>${tdate}</td>
          </tr>
      
          <tr>
         <td width="30%"><b>Leave Count</b></td>
         <td>${mailData.leavedata.leavecount}</td>
          </tr>

          <tr>
          <td width="30%"><b>Reason</b></td>
          <td>${mailData.leavedata.leavereason}</td>
           </tr>

           <tr>
           <td width="30%"><b>Rejected Date</b></td>
           <td>${current_date}</td>
            </tr>

           <tr>
           <td width="30%"><b>Rejected Reason</b></td>
           <td>${mailData.reason}</td>
            </tr>
      
      </tbody>
      </table>

      <p style="color:black">Best regards,</p>
       <p style="color:black">${mailData.emaildata.rm_name}</p>
  
       <hr style="border: 0; border-top: 3px double #8c8c8c"/>
      </div></body>
      </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      cc: reportingemail != null ? reportingemail : "",
      subject:
        "Cancelled Leave request rejected by " +
        " " +
        mailData.finalApproverName,
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("rejectCancelLeaveRequestEmail :", e);
  }
}

// function deleteLeaveRequestEmail(mailData) {
//   let fdate =
//     (new Date(mailData.fromdate).getDate() < 10
//       ? "0" + new Date(mailData.fromdate).getDate()
//       : new Date(mailData.fromdate).getDate()) +
//     "-" +
//     (new Date(mailData.fromdate).getMonth() + 1 < 10
//       ? "0" + (new Date(mailData.fromdate).getMonth() + 1)
//       : new Date(mailData.fromdate).getMonth() + 1) +
//     "-" +
//     new Date(mailData.fromdate).getFullYear();
//   let tdate =
//     (new Date(mailData.todate).getDate() < 10
//       ? "0" + new Date(mailData.todate).getDate()
//       : new Date(mailData.todate).getDate()) +
//     "-" +
//     (new Date(mailData.todate).getMonth() + 1 < 10
//       ? "0" + (new Date(mailData.todate).getMonth() + 1)
//       : new Date(mailData.todate).getMonth() + 1) +
//     "-" +
//     new Date(mailData.todate).getFullYear();

//   try {
//     let value = mailData;
//     let email = value.emailData.rm_email;
//     let reportingemail = value.emailData.rm_reporting_email;
//     var transporter = nodemailer.createTransport({
//       host: "smtp-mail.outlook.com", // hostname
//       secureConnection: false, // TLS requires secureConnection to be false
//       port: 587, // port for secure SMTP
//       tls: {
//         ciphers: "SSLv3",
//       },
//       auth: {
//         user: "no-reply@spryple.com",
//         pass: "<removed>",
//       },
//     });
//     var html = `<html>
//       <head>
//       <title>Leave Request Deleted by  ${value.emailData.rm_name}</title></head>
//       <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
//       <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
    
//       <p style="color:black">Hi ${value.emailData.rm_name},</p>
  
//       <p style="color:black">A leave request is deleted by ${value.emailData.emp_name}</p>
      

//       <table border="1" style='border-collapse:collapse;color:black'>
//       <tbody>
//       <tr>
//       <td width="30%"><b>Leave Type</b></td>
//       <td>${value.leavetype}</td>
//        </tr>
//         <tr>
//         <td width="30%"><b>From Date</b></td>
//         <td>${fdate}</td>
//          </tr>
      
//          <tr>
//          <td width="30%"><b>To Date</b></td>
//          <td>${tdate}</td>
//           </tr>
      
//           <tr>
//          <td width="30%"><b>Leave Count</b></td>
//          <td>${value.leavecount}</td>
//           </tr>
//           <tr>
//           <td width="30%"><b>Reason</b></td>
//           <td>${value.leavereason}</td>
//            </tr>
//            <tr>
//            <td width="30%"><b>Delete Reason</b></td>
//            <td>${value.actionreason}</td>
//             </tr>
      
//       </tbody>
//       </table>
//        <p style="color:black">Best regards,</p>
//        <p style="color:black">${value.emailData.emp_name}</p>
  
//        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
//       </div></body>
//       </html> `;

//     var mailOptions = {
//       from: "no-reply@spryple.com",
//       to: email,
//       cc: reportingemail != null ? reportingemail : "",
//       subject: "Deleted Leave request by" + " " + value.emailData.emp_name,
//       html: html,
//     };
//     transporter.sendMail(mailOptions, function (error, info) {
//       if (error) {
//         console.log("Failed To Sent  Mail", error);
//       } else {
//         console.log("Mail Sent Successfully");
//       }
//     });
//   } catch (e) {
//     console.log("deleteLeaveRequestEmail :", e);
//   }
// }

async function deleteLeaveRequestEmail(mailData) {
  try {

    const companyName = mailData.companyName;
    const leaveTypeId = mailData.leavetypeid;
    const leaveCount = parseFloat(mailData.leavecount);

    const db = await getLeaveDbConnection(companyName);

    // Fetch approval levels
    const levelsResult = await dbQuery(
      db,
      'CALL get_leave_approval_levels(?)',
      [leaveTypeId]
    );

    const row = levelsResult && levelsResult[0] && levelsResult[0][0];

    // fallback RM flow
    if (!row || !row.levels) {

      const rmEmail = mailData.emailData?.rm_email;

      if (rmEmail) {

        await sendDeleteMailToRecipients(
          [
            {
              email: rmEmail,
              name: mailData.emailData.rm_name
            }
          ],
          mailData
        );
      }

      return;
    }

    const levels =
      typeof row.levels === 'string'
        ? JSON.parse(row.levels)
        : row.levels;

    const applicableLevel = findApplicableLevel(
      levels,
      leaveCount
    );

    // fallback RM flow
    if (!applicableLevel) {

      const rmEmail = mailData.emailData?.rm_email;

      if (rmEmail) {

        await sendDeleteMailToRecipients(
          [
            {
              email: rmEmail,
              name: mailData.emailData.rm_name
            }
          ],
          mailData
        );
      }

      return;
    }

    // Resolve dynamic approvers
    const approvers = await resolveApproverEmails(
      db,
      applicableLevel,
      {
        ...mailData,
        leaveTypeId,
        leaveCount
      }
    );

    const validApprovers =
      approvers.filter(a => a.email);

    if (!validApprovers.length) {

      console.warn(
        '[deleteLeaveRequestEmail] no approvers found'
      );

      return;
    }

    await sendDeleteMailToRecipients(
      validApprovers,
      mailData
    );

  } catch (e) {

    console.log(
      'deleteLeaveRequestEmail:',
      e
    );
  }
}
async function sendDeleteMailToRecipients(
  recipients,
  mailData
) {

  const fdate = formatDate(mailData.fromdate);
  const tdate = formatDate(mailData.todate);

  const transporter = nodemailer.createTransport({
    host: "smtp-mail.outlook.com",
    secureConnection: false,
    port: 587,
    tls: {
      ciphers: "SSLv3",
    },
    auth: {
      user: "no-reply@spryple.com",
      pass: require("./config/secrets")("SMTP_PASSWORD"),
    },
  });

  for (const approver of recipients) {

    const html = `
      <html>

      <head>
        <title>Deleted Leave Request</title>
      </head>

      <body style="font-family:'Segoe UI',sans-serif; color:#7A7A7A">

      <div style="
        margin-left:10%;
        margin-right:10%;
        border:1px solid #7A7A7A;
        padding:40px;
      ">

        <p style="color:black">
          Hi ${approver.name || 'Sir/Madam'},
        </p>

        <p style="color:black">
          A leave request is deleted by
          ${mailData.emailData.emp_name}
        </p>

        <table
          border="1"
          style="border-collapse:collapse;color:black"
        >

          <tbody>

            <tr>
              <td width="30%">
                <b>Leave Type</b>
              </td>

              <td>${mailData.leavetype}</td>
            </tr>

            <tr>
              <td width="30%">
                <b>From Date</b>
              </td>

              <td>${fdate}</td>
            </tr>

            <tr>
              <td width="30%">
                <b>To Date</b>
              </td>

              <td>${tdate}</td>
            </tr>

            <tr>
              <td width="30%">
                <b>Leave Count</b>
              </td>

              <td>${mailData.leavecount}</td>
            </tr>

            <tr>
              <td width="30%">
                <b>Reason</b>
              </td>

              <td>${mailData.leavereason}</td>
            </tr>

            <tr>
              <td width="30%">
                <b>Delete Reason</b>
              </td>

              <td>${mailData.actionreason}</td>
            </tr>

          </tbody>

        </table>

        <p style="color:black">
          Best regards,
        </p>

        <p style="color:black">
          ${mailData.emailData.emp_name}
        </p>

      </div>

      </body>

      </html>
    `;

    await transporter.sendMail({
      from: "no-reply@spryple.com",
      to: approver.email,
      subject:
        `Deleted Leave Request by ${mailData.emailData.emp_name}`,
      html
    });

    console.log(
      `[deleteLeaveRequestEmail] sent to ${approver.name} <${approver.email}>`
    );
  }
}

// function editLeaveRequestEmail(mailData) {
//   try {
//     let fdate =
//       (new Date(mailData.fromDate).getDate() < 10
//         ? "0" + new Date(mailData.fromDate).getDate()
//         : new Date(mailData.fromDate).getDate()) +
//       "-" +
//       (new Date(mailData.fromDate).getMonth() + 1 < 10
//         ? "0" + (new Date(mailData.fromDate).getMonth() + 1)
//         : new Date(mailData.fromDate).getMonth() + 1) +
//       "-" +
//       new Date(mailData.fromDate).getFullYear();
//     let tdate =
//       (new Date(mailData.toDate).getDate() < 10
//         ? "0" + new Date(mailData.toDate).getDate()
//         : new Date(mailData.toDate).getDate()) +
//       "-" +
//       (new Date(mailData.toDate).getMonth() + 1 < 10
//         ? "0" + (new Date(mailData.toDate).getMonth() + 1)
//         : new Date(mailData.toDate).getMonth() + 1) +
//       "-" +
//       new Date(mailData.toDate).getFullYear();
//     let email = mailData.emailData.rm_email;

//     let reportingemail = mailData.emailData.rm_reporting_email;
//     var transporter = nodemailer.createTransport({
//       host: "smtp-mail.outlook.com", // hostname
//       secureConnection: false, // TLS requires secureConnection to be false
//       port: 587, // port for secure SMTP
//       tls: {
//         ciphers: "SSLv3",
//       },
//       auth: {
//         user: "no-reply@spryple.com",
//         pass: "<removed>",
//       },
//     });
//     var html = `<html>
//       <head>
//       <title>Edit Leave Request</title></head>
//       <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
//       <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
    
//       <p style="color:black">Hi ${mailData.emailData.rm_name},</p>
  
//       <p style="color:black">A leave request is edited by ${mailData.emailData.emp_name}</p>
//       <table border="1" style='border-collapse:collapse;color:black'>
//        <tbody>
//        <tr>
//        <td width="30%"><b>Leave Type</b></td>
//        <td>${mailData.leavetypename}</td>
//         </tr>
//          <tr>
//          <td width="30%"><b>From Date</b></td>
//          <td>${fdate}</td>
//           </tr>
 
//           <tr>
//           <td width="30%"><b>To Date</b></td>
//           <td>${tdate}</td>
//            </tr>
 
//            <tr>
//           <td width="30%"><b>Leave Count</b></td>
//           <td>${mailData.leaveCount}</td>
//            </tr>
//            <tr>
//            <td width="30%"><b>Reason</b></td>
//            <td>${mailData.reason}</td>
//             </tr>
 
//        </tbody>
//        </table>
  
//        <p style="color:black">Best regards,</p>
//        <p style="color:black">${mailData.emailData.emp_name}</p>
  
//        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
//       </div></body>
//       </html> `;

//     var mailOptions = {
//       from: "no-reply@spryple.com",
//       to: email,
//       cc: reportingemail != null ? reportingemail : "",
//       subject: "Edited Leave request by" + " " + mailData.emailData.emp_name,
//       html: html,
//     };
//     transporter.sendMail(mailOptions, function (error, info) {
//       if (error) {
//         console.log("Failed To Sent  Mail", error);
//       } else {
//         console.log("Mail Sent Successfully");
//       }
//     });
//   } catch (e) {
//     console.log("editLeaveRequestEmail :", e);
//   }
// }
async function editLeaveRequestEmail(mailData) {
  try {

    const companyName = mailData.companyName;
    const leaveTypeId = mailData.leaveTypeId;
    const leaveCount = parseFloat(mailData.leaveCount);

    const db = await getLeaveDbConnection(companyName);

    // Get approval levels
    const levelsResult = await dbQuery(
      db,
      'CALL get_leave_approval_levels(?)',
      [leaveTypeId]
    );

    const row = levelsResult && levelsResult[0] && levelsResult[0][0];

    // fallback old RM flow
    if (!row || !row.levels) {

      const rmEmail = mailData.emailData?.rm_email;

      if (rmEmail) {
        await sendEditMailToRecipients([
          {
            email: rmEmail,
            name: mailData.emailData.rm_name
          }
        ], mailData);
      }

      return;
    }

    const levels =
      typeof row.levels === 'string'
        ? JSON.parse(row.levels)
        : row.levels;

    const applicableLevel = findApplicableLevel(levels, leaveCount);

    // fallback old RM flow
    if (!applicableLevel) {

      const rmEmail = mailData.emailData?.rm_email;

      if (rmEmail) {
        await sendEditMailToRecipients([
          {
            email: rmEmail,
            name: mailData.emailData.rm_name
          }
        ], mailData);
      }

      return;
    }

    // resolve dynamic approvers
    const approvers = await resolveApproverEmails(
      db,
      applicableLevel,
      mailData
    );

    const validApprovers = approvers.filter(a => a.email);

    if (!validApprovers.length) {
      console.warn('No approvers found for edited leave');
      return;
    }

    await sendEditMailToRecipients(validApprovers, mailData);

  } catch (e) {
    console.log('editLeaveRequestEmail:', e);
  }
}
async function sendEditMailToRecipients(recipients, mailData) {

  const fdate = formatDate(mailData.fromDate);
  const tdate = formatDate(mailData.toDate);

  const transporter = nodemailer.createTransport({
    host: 'smtp-mail.outlook.com',
    secureConnection: false,
    port: 587,
    tls: {
      ciphers: 'SSLv3',
    },
    auth: {
      user: 'no-reply@spryple.com',
      pass: require("./config/secrets")("SMTP_PASSWORD"),
    },
  });

  for (const approver of recipients) {

    const html = `
      <html>
      <head>
        <title>Edit Leave Request</title>
      </head>

      <body style="font-family:'Segoe UI',sans-serif; color:#7A7A7A">

      <div style="margin-left:10%; margin-right:10%; border:1px solid #7A7A7A; padding:40px;">

        <p style="color:black">
          Hi ${approver.name || 'Sir/Madam'},
        </p>

        <p style="color:black">
          A leave request is edited by ${mailData.emailData.emp_name}
        </p>

        <table border="1" style="border-collapse:collapse;color:black">

          <tbody>

            <tr>
              <td width="30%">
                <b>Leave Type</b>
              </td>

              <td>${mailData.leavetypename}</td>
            </tr>

            <tr>
              <td width="30%">
                <b>From Date</b>
              </td>

              <td>${fdate}</td>
            </tr>

            <tr>
              <td width="30%">
                <b>To Date</b>
              </td>

              <td>${tdate}</td>
            </tr>

            <tr>
              <td width="30%">
                <b>Leave Count</b>
              </td>

              <td>${mailData.leaveCount}</td>
            </tr>

            <tr>
              <td width="30%">
                <b>Reason</b>
              </td>

              <td>${mailData.reason}</td>
            </tr>

          </tbody>

        </table>

        <p style="color:black">Best regards,</p>

        <p style="color:black">
          ${mailData.emailData.emp_name}
        </p>

      </div>

      </body>
      </html>
    `;

    await transporter.sendMail({
      from: 'no-reply@spryple.com',
      to: approver.email,
      subject: `Edited Leave Request by ${mailData.emailData.emp_name}`,
      html
    });

    console.log(
      `[editLeaveRequestEmail] sent to ${approver.name} <${approver.email}>`
    );
  }
}

async function getDaysToBeDisabledForFromDateCompOff(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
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
        "CALL `getdays_to_be_disabled_for_from_date_comp_off` (?,?,?)",
        [req.body.employeeId, req.body.leaveId, req.body.workedDateValue],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getDaysToBeDisabledForFromDateCompOff");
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getDaysToBeDisabledForFromDateCompOff");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/*Set Delete Leave Request */
async function deleteLeaveRequest(req, res) {
  try {
    let emailData = req.body;
    let id = req.body.id;
    let empid = req.body.empid;
    let leavetype = req.body.leavetypeid;
    let fromDate = req.body.fromdate;
    let toDate = req.body.todate;
    // var myDateString1,myDateString2;
    // myDateString1 =  fromDate.getFullYear() + '-' +((fromDate.getMonth()+1) < 10 ? '0' + (fromDate.getMonth()+1) : (fromDate.getMonth()+1)) +'-'+ (fromDate.getDate() < 10 ? '0' + fromDate.getDate() : fromDate.getDate());
    // myDateString2 =  toDate.getFullYear() + '-' +((toDate.getMonth()+1) < 10 ? '0' + (toDate.getMonth()+1) : (toDate.getMonth()+1)) +'-'+ (toDate.getDate() < 10 ? '0' + toDate.getDate() : toDate.getDate());
    // let fdate = myDateString1;
    // let tdate = myDateString2;
    let fromhalfday = req.body.fromhalfdayleave;
    let tohalfday = req.body.tohalfdayleave;
    let leavecount = req.body.leavecount;
    let leavereason = req.body.leavereason;
    let contactnumber = req.body.contactnumber;
    let email = req.body.contactemail;
    let address = "test";
    let leavestatus = "Deleted";
    let actionreason = req.body.actionreason;
    // let workedDate = req.body.worked_date ? req.body.worked_date : null;
    let workedDate = req.body.bereavement_relation ? req.body.bereavement_relation : req.body.worked_date ? req.body.worked_date : null
    var dbName = await getDatebaseName(req.body.companyName);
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
        // "CALL `set_employee_leave` (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
        "CALL `set_employee_leave_ml` (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",

        [
          id,
          empid,
          leavetype,
          fromDate,
          toDate,
          fromhalfday,
          tohalfday,
          leavecount,
          leavereason,
          leavestatus,
          contactnumber,
          email,
          address,
          actionreason,
          workedDate,
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("deleteLeaveRequest");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            res.send({ status: true });
            if (
              req.body.emailData.rm_email != "" ||
              req.body.emailData.rm_email != null
            ) {
              deleteLeaveRequestEmail(emailData, companyName);
            }
          }
        }
      );
    } else {
      res.send({ status: true });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("LMSAPI");
    errorLogArray.push("deleteLeaveRequest");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/** */
/** error logs */
async function errorLogs(errorLogArray) {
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

// setNewLeaveType

async function setNewLeaveType(req, res) {
  try {
    var dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
    var listOfConnections = {};
    let leaveType = req.body.leaveTypeName;
    let leaveColor = req.body.leaveColor;
    let leaveDisplayName = req.body.displayName;
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `setnewleavetype` (?,?,?)",
        [leaveType, leaveDisplayName, leaveColor],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("setnewleavetype");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            res.send({
              status: true,
              message: "Leave Type added successfully",
            });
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("setnewleavetype");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs = await errorLogs(errorLogArray);
  }
}
async function getCompOffValidityDuration(req, res) {
  let dbName = await getDatebaseName(req.params.companyName);
  let companyName = req.params.companyName;
  try {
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
        "CALL `get_comp_off_validity_duration` ()",
        async function (err, result, fields) {
          if (err) {
            res.send(500).json({ statuscode: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "validate_reporting_manager", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_employee_monthly_arrears", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}


async function getLeaveCycleYearOptions(req, res) {
  let dbName = await getDatebaseName(req.params.companyName);
  let companyName = req.params.companyName;
  try {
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
        "CALL `get_leave_cycle_year_options` ()",
        async function (err, result, fields) {
          if (err) {
            res.send(500).json({ statuscode: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_leave_cycle_year_options", "GET", req.params, err.sqlMessage, null, companyName);

          } else if (result && result.length > 0) {
            res.send({ data: result[0], status: true });
          } else {
            res.send({ status: false, message: 'No data found' });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_leave_cycle_year_options", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**new  leave request behalf mail to employee */
function leaveRequestBehalfEmail(mailData, companyName) {
  let fdate =
    (new Date(mailData.fromDate).getDate() < 10
      ? "0" + new Date(mailData.fromDate).getDate()
      : new Date(mailData.fromDate).getDate()) +
    "-" +
    (new Date(mailData.fromDate).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.fromDate).getMonth() + 1)
      : new Date(mailData.fromDate).getMonth() + 1) +
    "-" +
    new Date(mailData.fromDate).getFullYear();
  let tdate =
    (new Date(mailData.toDate).getDate() < 10
      ? "0" + new Date(mailData.toDate).getDate()
      : new Date(mailData.toDate).getDate()) +
    "-" +
    (new Date(mailData.toDate).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.toDate).getMonth() + 1)
      : new Date(mailData.toDate).getMonth() + 1) +
    "-" +
    new Date(mailData.toDate).getFullYear();
  var companyName = companyName;
  try {
    let email = mailData.emailData.emp_email;
    let reportingemail = mailData.emailData.rm_reporting_email;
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

    var url = global_url + "Login";

    var html = `<html>
       <head>
       <title>Leave Request Behalf</title></head>
       <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
       <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
     
       <p style="color:black">Hi ${mailData.emailData.emp_name},</p>
   
       <p style="color:black">A new leave request on behalf of you by ${mailData.emailData.rm_name}. </p>
       
       <table border="1" style='border-collapse:collapse;color:black'>
       <tbody>
       <tr>
       <td width="30%"><b>Leave Type</b></td>
       <td>${mailData.leavetypename}</td>
        </tr>
     
        <tr>
         <td width="30%"><b>From Date</b></td>
         <td>${fdate}</td>
          </tr>
 
          <tr>
          <td width="30%"><b>To Date</b></td>
          <td>${tdate}</td>
           </tr>
           <tr>
           <td width="30%"><b>Leave Count</b></td>
           <td>${mailData.leaveCount}</td>
            </tr>

           <tr>
          <td width="30%"><b>Reason</b></td>
          <td>${mailData.reason}</td>
           </tr>
 
       </tbody>
       </table>
 
        <p style="color:black">Best regards,</p>
        <p style="color:black">${mailData.emailData.rm_name}</p>
       </div>
       </body>
       </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      cc: reportingemail != null ? reportingemail : "",
      subject: "Leave request behalf of" + " " + mailData.emailData.emp_name,
      html: html,
    };
    transporter.sendMail(mailOptions, async function (error, info) {
      if (error) {
        let dbName = await getDatebaseName(companyName);
        let errorLogArray = [];
        errorLogArray.push("LMSAPI");
        errorLogArray.push("leaveRequestBehalfEmail");
        errorLogArray.push("SEND");
        errorLogArray.push("");
        errorLogArray.push(error);
        errorLogArray.push(null);
        errorLogArray.push(companyName);
        errorLogArray.push(dbName);
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("attendanceRequestBehalfEmail :", e);
  }
}

/** */
async function setLeaveOnBehalfOfEmployee(req, res) {
  let emailData = req.body;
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

      var id = req.body.id ? req.body.id : null;
      let empid = req.body.empid;
      let leavetype = req.body.leaveTypeId;
      let fromdate = req.body.fromDate;
      let todate = req.body.toDate;
      let leavecount = req.body.leaveCount;
      let leavereason = req.body.reason;
      let leavestatus = "Approved";
      let contactnumber = req.body.contact;
      let email = req.body.emergencyEmail;
      let address = "";
      var fromhalfdayleave = req.body.fromDateHalf ? 1 : 0;
      var tohalfdayleave = req.body.toDateHalf ? 1 : 0;
      var details = req.body.relation
        ? req.body.relation
        : req.body.compOffWorkedDate
          ? req.body.compOffWorkedDate
          : null;
      listOfConnections[companyName].query(
        "CALL `set_leave_on_behalf_of_employee`(?,?,?,?,?,?,?,?,?,?,?,?,?)",
        [
          empid,
          leavetype,
          fromdate,
          todate,
          fromhalfdayleave,
          tohalfdayleave,
          leavecount,
          leavereason,
          leavestatus,
          contactnumber,
          email,
          address,
          details,
        ],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_leave_on_behalf_of_employee", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            res.send({
              status: true,
              isLeaveUpdated: id ? 1 : 0,
              data: result[0],
            });
            if (emailData.emailData.emp_email != null || "") {
              leaveRequestBehalfEmail(emailData, companyName);
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_leave_on_behalf_of_employee", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/** leave message master */
async function getLeaveMessages(req, res) {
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
            errorLogArray.push("getLeaveMessages");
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
    errorLogArray.push("getLeaveMessages");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**get Reporting manager Employees Designations */
async function getReportingmanagerEmployeesDesignations(req, res) {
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
        "CALL `get_reportingmanager_employees_designations` (?)",
        [req.params.rmId],
        async function (err, result, fields) {
          if (err) {
            res.send(500).json({ statuscode: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_reportingmanager_employees_designations", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
              let data;
              data = result[0];
              scheduleEmpList = data.map((e) => {
                return e.officeemail;
              });
            } else {
              res.send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_reportingmanager_employees_designations", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

//getSummaryReportForReportsuser

async function getSummaryReportForReportsuser(req, res) {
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
        "CALL `get_summary_report_for_reportsuser` (?,?,?,?)",
        [
          req.body.employee_id,
          req.body.designation_id,
          req.body.department_id,
          req.body.display_year,
        ],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_summary_report_for_reportsuser", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_employee_monthly_arrears", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

//

async function getEmployeeLeaveDetailedReportForReportsuser(req, res) {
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
        "CALL `get_employee_leave_detailed_report_for_reportsuser` (?,?,?,?,?,?,?,?,?)",
        [
          req.body.employee_id,
          req.body.reportsuser_id,
          req.body.leavetype_id,
          req.body.leave_status,
          req.body.designation_id,
          req.body.from_date,
          req.body.to_date,
          req.body.pagenumber,
          req.body.pagesize,
        ],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employee_leave_detailed_report_for_reportsuser", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false, message: 'there is no response from api call' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_employee_leave_detailed_report_for_reportsuser", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

// setCompoffLeaveOnBehalfOfEmployee
async function setCompoffLeaveOnBehalfOfEmployee(req, res) {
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
      let employee_id = req.body.employeeid;
      let rm_id = req.body.rmid;
      let comp_off_worked_date = req.body.compoffworkeddate;
      let leave_utilization_date = req.body.leavedate;
      listOfConnections[companyName].query(
        "CALL `set_compoff_leave_on_behalf_of_employee`(?,?,?,?)",
        [employee_id, rm_id, comp_off_worked_date, leave_utilization_date],
        async function (err, result, fields) {
          if (err) {
            res.send(500).json({ statuscode: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_compoff_leave_on_behalf_of_employee", "POST", req.body, err, null, companyName);
          } else {
            if (result) {
              function extractValues(data) {
                let output = null;
                let statevalue = null;

                // Iterate through each item in the array
                data.forEach(item => {
                  // Check if the item is an array and has the desired property
                  if (Array.isArray(item)) {
                    item.forEach(innerItem => {
                      if (innerItem.output !== undefined) {
                        output = innerItem.output;
                      }
                      if (innerItem.statevalue !== undefined) {
                        statevalue = innerItem.statevalue;
                      }
                    });
                  }
                });

                return { output, statevalue };
              }
              const { output, statevalue } = extractValues(result);

              if (output != null) {

                res.send({ status: true, statevalue: 0 });
              } else if (statevalue == 0) {

                res.send({ status: true, statevalue: 0 });

              } else if (statevalue == 1) {

                res.send({ status: true, statevalue: 1 });
              }
              // res.send({ status: true, data: result[1] });
            } else {
              res.send({ status: false, data: [], message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_compoff_leave_on_behalf_of_employee", "POST", req.body, e.message, null, companyName);
  }
}

/**getManagerWorkLocation */
async function getCompOffBehalfOfHistory(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
    let manager_id = req.params.manager_id;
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
        "CALL `get_comp_off_behalf_of_history` (?)", [manager_id],
        async function (err, result, fields) {

          if (err) {
            res.send(500).json({ statuscode: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_comp_off_behalf_of_history", "GET", req.params, err, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.send({ status: false, data: [], message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_comp_off_behalf_of_history", "GET", req.params, e.message, null, companyName);
  }
}

// getWorkedDatesForCompOffBehalfOf
async function getWorkedDatesForCompOffBehalfOf(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
    let employee_id = req.params.empid;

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
        "CALL `get_worked_dates_for_comp_off_behalf_of` (?)",
        [employee_id],
        async function (err, result, fields) {

          if (err) {
            res.send(500).json({ statuscode: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_worked_dates_for_comp_off_behalf_of", "GET", req.params, err, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.send({ status: false, data: [], message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_comp_off_behalf_of_history", "GET", req.params, e.message, null, companyName);
  }
}

/**** error logs */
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
    if (!dbCon.succes) {
      console.log(dbCon, {
        companyName: companyName,
        dbName: dbCon.dbName,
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
              dbName: dbCon.dbName,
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
      dbName: dbCon.dbName,
      module: moduleName,
      function: functionName,
      response: response,
    });
    return e;
  }
}

/** get Employee Utilized Leave Count */
async function getEmployeeUtilizedLeaveCount(req, res) {
  try {
    let companyName = req.body.companyName;
    let month_value = req.body.month;
    let year_value = req.body.year;
    let location_id_value = req.body.locationId;
    let employee_id_value = req.body.employeeId;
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
        "CALL `get_employee_utilized_leave_count` (?,?,?,?)", [year_value, month_value, location_id_value, employee_id_value],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employee_utilized_leave_count", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.send({ status: false, message: "No data found" });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_employee_utilized_leave_count", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

// get Optional Holiday List
async function getOptionalHolidayList(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
    let employee_id = req.params.empid;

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
        "CALL `get_optional_holiday_list` (?)", [employee_id], async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_optional_holiday_list", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_optional_holiday_list", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}


// validate Employee Optional Holiday
async function validateEmployeeOptionalHoliday(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
    let employee_id = req.params.empid;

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
        "CALL `validate_employee_optional_holiday` (?)", [employee_id], async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "validate_employee_optional_holiday", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "validate_employee_optional_holiday", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/** set Employee Optional Holiday **/
async function setEmployeeOptionalHoliday(req, res) {
  try {
    let id_value = req.body.id;
    let employeeId_value = req.body.empid;
    let holidayDate_value = req.body.holidayDate;
    let remarks_value = req.body.remarks;
    let userId_value = req.body.userId;
    let holiday_id_value = req.body.holidayId;
    let manager_id_value = req.body.managerId;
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
        "CALL `set_employee_optional_holiday` (?,?,?,?,?,?,?)",
        [id_value,
          employeeId_value,
          holidayDate_value,
          remarks_value,
          userId_value,
          holiday_id_value,
          manager_id_value
        ],

        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_employee_optional_holiday", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: 'there is no response from api call' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_employee_optional_holiday", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

// get Employee Utilized Optional Holiday
async function getEmployeeUtilizedOptionalHoliday(req, res) {
  try {
    let dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let from_date_value = req.body.fromdate;
    let to_date_value = req.body.todate;
    let employee_id_value = req.body.empid;
    let manager_id_value = req.body.managerid;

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
        "CALL `get_employee_utilized_optional_holiday` (?,?,?,?)",
        [from_date_value,
          to_date_value,
          employee_id_value,
          manager_id_value,
        ], async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employee_utilized_optional_holiday", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_employee_utilized_optional_holiday", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**set Optional Holiday Approval **/
async function setOptionalHolidayApproval(req, res) {
  try {
    let dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let emp_optnl_holday_value = req.body.id;
    let manager_id_value = req.body.managerid;
    let reason_value = req.body.remarks;
    let status_value = req.body.status;

    var listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
      }
      listOfConnections[companyName].query(
        "CALL `set_optional_holiday_approval` (?,?,?,?)",
        [emp_optnl_holday_value,
          manager_id_value,
          reason_value,
          status_value,
        ], async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_optional_holiday_approval", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: 'there is no response from api call' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_optional_holiday_approval", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

//get Leavepolices
async function getLeavePolicies(req, res) {
  // let leaveCategoryId;
  // let isCommonRule = req.params.isCommonRule;
  // if (req.params.leaveCategoryId == "null" && isCommonRule == "true") {
  //   leaveCategoryId = null;
  //   isCommonRule = isCommonRule == "true";
  // } else if (req.params.leaveCategoryId == "null" && isCommonRule == "false") {
  //   leaveCategoryId = null;
  //   isCommonRule = isCommonRule == "true";
  // } else {
  //   leaveCategoryId = req.params.leaveCategoryId;
  //   isCommonRule = null;
  // }
  // let pageNumber = req.params.pageNumber;
  // let pageSize = req.params.pageSize;

  let policy_id_value = req.params.policy_id_value === 'null' ? null : Number(req.params.policy_id_value)
  let leaveId = req.params.leaveid === 'null' ? null : Number(req.params.leaveid)
  let iscommonrule = req.params.iscommonrule === 'null' ? null : Number(req.params.iscommonrule)
  let company_rule = req.params.company_rule === 'null' ? null : Number(req.params.company_rule)



  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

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
        "CALL `getleavepolicies` (?,?,?,?)",
        [policy_id_value, leaveId, iscommonrule, company_rule],
        async function (err, result, fields) {

          if (err) {
            res.status(500).send({ status: false, message: procedureError });
            setErrorLogs(apiType, "getleavepolicies", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.status(200).send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: noData });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: dbError });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "getleavepolicies", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchError });
  }
}

/**
 *  updateLeaveDisplayName
 *  */
async function updateLeaveDisplayName(req, res) {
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
      let infoDesignationMaster = {};
      infoDesignationMaster.id = req.body.leaveId;
      infoDesignationMaster.display_name = req.body.displayName;

      listOfConnections[companyName].query(
        "CALL `updatemastertable` (?,?,?,?)",
        [
          "lm_leavesmaster",
          "id",
          req.body.leaveId,
          JSON.stringify(infoDesignationMaster),
        ],
        async function (err, result, fields) {

          if (err) {
            res.status(500).send({ status: false, message: procedureError });
            setErrorLogs(apiType, "updatemastertable", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            res.status(200).send({
              status: true,
              message: "Leave type added successfully.",
            });
          }
        }
      );
    } else {
      res.send({ status: false, Message: dbError });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "updatemastertable", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchError });
  }
}

async function setAdvancedLeaveRuleValues(req, res) {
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
        "CALL `set_advanced_leave_rule_values` (?)",
        [req.body.id],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: procedureError });
            setErrorLogs(apiType, "set_advanced_leave_rule_values", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            res.status(200).send({ message: "Rules updated successfully", status: true });
          }
        }
      );
    } else {
      res.send({ status: false, Message: dbError });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_advanced_leave_rule_values", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchError });
  }
}

/*setToggleLeaveType */
async function setToggleLeaveType(req, res) {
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
      let leaveId = req.body.id;
      let leavetype_status = req.body.leavetype_status;
      listOfConnections[companyName].query(
        "CALL `toggle_leavetype` (?,?)",
        [leaveId, leavetype_status],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: procedureError });
            setErrorLogs(apiType, "toggle_leavetype", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            res.status(200).send({
              status: true,
              message: "Leave policies status updated successfully",
            });
          }
        }
      );
    } else {
      res.send({ status: false, Message: dbError });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "toggle_leavetype", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchError });
  }
}

async function getLeaveTypesForAdvancedLeave(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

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
        "CALL `getleavetypesforadvancedleave` ()",
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: procedureError });
            setErrorLogs(apiType, "getleavetypesforadvancedleave", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result.length > 0) {
              res.status(200).send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: noData });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "getleavetypesforadvancedleave", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchError });
  }
}

async function setLeavePolicies(req, res) {
  let ruleData = req.body.ruleData;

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
        "CALL `setleavepolicies` (?)",
        [JSON.stringify(ruleData)],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: procedureError });
            setErrorLogs(apiType, "setleavepolicies", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            res.status(200).send({ status: true, message: "Rules updated successfully" });
          }
        }
      );
    } else {
      res.send({ status: false, Message: dbError });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "setleavepolicies", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchError });
  }
}


async function setLeavePoliciesOrg(req, res) {
  let ruleData = req.body.ruleData;
  let policy_id_value = req.body.policyId;
  let is_company_rule = req.body.isCompanyRule;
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
        "CALL `set_leavepolicies` (?,?,?)",
        [JSON.stringify(ruleData), policy_id_value, is_company_rule],
        async function (err, result, fields) {
          if (err) {

            res.status(500).send({ status: false, message: procedureError });
            setErrorLogs(apiType, "set_leavepolicies", "POST", req.body, err.sqlMessage, null, companyName);
          } else {

            res.status(200).send({ status: true, message: "Rules updated successfully" });
          }
        }
      );
    } else {
      res.send({ status: false, Message: dbError });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_leavepolicies", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchError });
  }
}

async function getLeavetypesDataForAdmin(req, res) {

  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

    let policyId = req.params.policyId === "null" ? null : Number(req.params.policyId)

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
        "CALL `get_leavetypes_data_for_admin` (?)",
        [policyId],
        async function (err, result, fields) {

          if (err) {

            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("get_leavetypes_data_for_admin");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("get_leavetypes_data_for_admin");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
async function getOrgLeavesForSuperAdmin(req, res) {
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
        "CALL `get_org_leaves_for_super_admin` (?,?,?,?,?)",
        [
          req.body.empid,
          req.body.fromdate,
          req.body.toDate,
          req.body.manager_empid,
          req.body.location_id,
        ],

        async function (err, result, fields) {
          console.log('err', err)
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_org_leaves_for_super_admin", "POST", req.body, err.sqlMessage, null, companyName);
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
    setErrorLogs(apiType, "get_org_leaves_for_super_admin", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function getDurationForBackdatedCompoffLeaveUpdated(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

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
        "CALL `get_duration_for_backdated_compoff_leave_updated` (?)"[req.params.empid],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getDurationForBackdatedCompoffLeaveUpdated");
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
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getDurationForBackdatedCompoffLeaveUpdated");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
async function getLeavesToView(req, res) {

  try {

    let dbName = await getDatebaseName(req.params.companyName);

    let companyName = req.params.companyName;

    var listOfConnections = {};

    if (dbName) {

      listOfConnections =
        connection.checkExistingDBConnection(companyName);

      if (!listOfConnections.succes) {

        listOfConnections[companyName] =
          await connection.getNewDBConnection(
            companyName,
            dbName
          );
      }

      listOfConnections[companyName].query(

        "CALL `get_leaves_to_view` (?,?)",

        [
          req.params.empid,
          req.params.roleid
        ],

        async function (err, result, fields) {

          console.log('err', err);

          if (err) {

            res.send({
              code: 500,
              status: false,
              data: 'Internal server error'
            });

            setErrorLogs(
              apiType,
              "get_leaves_to_view",
              "GET",
              req.params,
              err.sqlMessage,
              null,
              companyName
            );

          } else {

            if (result && result.length > 0) {

              res.send({
                status: true,
                data: result[0]
              });

            } else {

              res.send({
                status: false,
                data: []
              });
            }
          }
        }
      );

    } else {

      res.send({
        status: false,
        Message: "Database Name is missed"
      });
    }

  } catch (e) {

    let companyName = req.params.companyName;

    setErrorLogs(
      apiType,
      "get_leaves_to_view",
      "GET",
      JSON.stringify(req.params),
      e.message,
      null,
      companyName
    );

    return res.status(500).send({
      status: false,
      message: 'Internal server catch error'
    });
  }
}