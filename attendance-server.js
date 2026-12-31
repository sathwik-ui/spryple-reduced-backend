const bodyParser = require("body-parser");
const express = require("express");
const fs = require("fs");
const path = require("path");
const fileUpload = require("express-fileupload");
const nodemailer = require("nodemailer");
const crypto = require('crypto');
const app = new express();
// app.use(helmet());
app.use(bodyParser.json());
app.use(
  bodyParser.urlencoded({
    limit: "5mb",
    extended: true,
  })
);
var connection = require("./config/databaseConnection");
const crm = require("./crm-server");
var con = connection.switchDatabase();
var con_params = connection.get_selected_con();
async function getmainconnection() {
  con = await connection.switchDatabase();
}
getmainconnection();
const AWS = require('aws-sdk');
const aws_keys = connection.get_aws_keys();
const s3 = new AWS.S3(aws_keys);
const { S3Client, GetObjectCommand } = require("@aws-sdk/client-s3");
app.use(bodyParser.json({ limit: "5mb" }));
app.use(fileUpload());
app.all("*", function (req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "*");
  res.header("Access-Control-Allow-Methods", "*");
  return next();
});
const apiType = "ATTENDANCEAPI";
const common = require('./common-server');
const { equal } = require("assert/strict");
var global_url = connection.get_global_url();
var dbError = "Database Name is missed.";
var save_success = "Data saved successfully.";
var get_success = "Data fetched successfully.";
var no_data = "No data found.";
var no_response = "there is no response from api call.";
var procedure_error = "Procedure execution failed.";
var catch_error = "Internal server catch error.";


module.exports = {
  getEmployeeAttendanceNotifications: getEmployeeAttendanceNotifications,
  getrolescreenfunctionalities: getrolescreenfunctionalities,
  getallemployeeslist: getallemployeeslist,
  getEmployeeCurrentShifts: getEmployeeCurrentShifts,
  getemployeeattendancedashboard: getemployeeattendancedashboard,
  getEmployeeShiftByDates: getEmployeeShiftByDates,
  getEmployeeWeekoffsHolidaysForAttendance:
    getEmployeeWeekoffsHolidaysForAttendance,
  getemployeeattendanceregularization: getemployeeattendanceregularization,
  setemployeeattendanceregularization: setemployeeattendanceregularization,
  deleteAttendanceRequestById: deleteAttendanceRequestById,
  getAttendanceMonthlyReport: getAttendanceMonthlyReport,
  getpendingattendanceregularizations: getpendingattendanceregularizations,
  getpendingattendanceregularizationsML:getpendingattendanceregularizationsML,
  getEmployeesByManagerId: getEmployeesByManagerId,
  getemployeeshift: getemployeeshift,
  getAttendanceRegularizationByManagerId:
    getAttendanceRegularizationByManagerId,
  setattendanceapprovalstatus: setattendanceapprovalstatus,
  getallemployeeslistByManagerId: getallemployeeslistByManagerId,
  getAttendanceSummaryReport: getAttendanceSummaryReport,
  getAttendanceDetailsByAttendanceId: getAttendanceDetailsByAttendanceId,
  getEmployeeConfigureShifts: getEmployeeConfigureShifts,
  setEmployeeConfigureShift: setEmployeeConfigureShift,
  getEmployeeLateAttendanceReport: getEmployeeLateAttendanceReport,
  getAttendanceRegularizationsHistoryForManager:
    getAttendanceRegularizationsHistoryForManager,
  setEmployeeAttendance: setEmployeeAttendance,
  getrolescreenfunctionalitiesforrole: getrolescreenfunctionalitiesforrole,
  getSideNavigation: getSideNavigation,
  getShiftsByEmpIdAndDates: getShiftsByEmpIdAndDates,
  getEmployeeShiftSwapping: getEmployeeShiftSwapping,
  setEmployeeShiftSwapping: setEmployeeShiftSwapping,
  getEmployeesByShiftdates: getEmployeesByShiftdates,
  updateEmployeeShiftSwapping: updateEmployeeShiftSwapping,
  deleteEmployeeShiftSwapping: deleteEmployeeShiftSwapping,
  getShiftsEmployeesDetailReportByDate: getShiftsEmployeesDetailReportByDate,
  getShiftsWiseEmployeesCountsByDates: getShiftsWiseEmployeesCountsByDates,
  attendanceRequestBehalfEmail: attendanceRequestBehalfEmail,
  setErrorLogs: setErrorLogs,
  getBranchWiseShiftsWiseEmployeesCountsByDates:
    getBranchWiseShiftsWiseEmployeesCountsByDates,
  getBranchwiseAttendanceMonthlyReport: getBranchwiseAttendanceMonthlyReport,
  getShiftsEmployeesLocationWiseDetailReportByDate:
    getShiftsEmployeesLocationWiseDetailReportByDate,
  setEmployeeWeekoffs: setEmployeeWeekoffs,
  getEmployeeWeekoffConfigure: getEmployeeWeekoffConfigure,
  getEmployeeShiftsHistory: getEmployeeShiftsHistory,
  getEmployeeWeekoffsHistory: getEmployeeWeekoffsHistory,
  getHalfdayShiftTimings: getHalfdayShiftTimings,
  //**regularization */

  getLeavetypeIdForRegularization: getLeavetypeIdForRegularization,
  deleteAttendanceForRegularization: deleteAttendanceForRegularization,
  getEmployeesForRegularization: getEmployeesForRegularization,
  setAttendanceRegularization: setAttendanceRegularization,
  setLeaveRegularization: setLeaveRegularization,
  getPendingAttendanceRegularizationsForManager:
    getPendingAttendanceRegularizationsForManager,
  setRegularizationByManager: setRegularizationByManager,
  getManagerWorkLocation: getManagerWorkLocation,
  getRotationShiftSequences: getRotationShiftSequences,
  setRotationShiftSequence: setRotationShiftSequence,
  getLocationWiseEmployeesForManagers: getLocationWiseEmployeesForManagers,
  getEmployeesForRotationShiftAssignment:
    getEmployeesForRotationShiftAssignment,
  getEmployeePermissions: getEmployeePermissions,
  setEmployeePermission: setEmployeePermission,
  getPermissionsForApproval: getPermissionsForApproval,
  getPermissionsHistory: getPermissionsHistory,
  getLocationsForReportingManager: getLocationsForReportingManager,
  setEmployeeRotationShiftMapping: setEmployeeRotationShiftMapping,
  getAssignedEmployeeRotationShiftMapping:
    getAssignedEmployeeRotationShiftMapping,
  setEmployeeRotationShiftReMapping: setEmployeeRotationShiftReMapping,
  getEmployeeRotationShiftReMapping: getEmployeeRotationShiftReMapping,
  getLocationWiseAttendanceSummaryReport:
    getLocationWiseAttendanceSummaryReport,
  getEmployeesForReportsRoleAssignment: getEmployeesForReportsRoleAssignment,
  setReportsUserLocationsMapping: setReportsUserLocationsMapping,
  getReportsuserLocationsMapping: getReportsuserLocationsMapping,
  getReportsuserEmployeesList: getReportsuserEmployeesList,
  getEmployeeLateAttendanceReportForReportsuser:
    getEmployeeLateAttendanceReportForReportsuser,
  getAttendanceMonthlyReportForReportsuser:
    getAttendanceMonthlyReportForReportsuser,
  getAttendanceSummaryReportForReportsuser:
    getAttendanceSummaryReportForReportsuser,
  setRegularizationWeekoffs: setRegularizationWeekoffs,
  getEmployeeHalfdayAttendanceLeaveDetails:
    getEmployeeHalfdayAttendanceLeaveDetails,
  getHalfdayEmployeesForRegularization: getHalfdayEmployeesForRegularization,
  setemployeeattendanceregularizationForWeb:
    setemployeeattendanceregularizationForWeb,
  setAttendanceRegularizationNew: setAttendanceRegularizationNew,
  getFutureDatesShiftReports: getFutureDatesShiftReports,
  getCurrentdayAttendanceSummaryReport: getCurrentdayAttendanceSummaryReport,
  getCurrentdayAttendanceDetailsReport: getCurrentdayAttendanceDetailsReport,
  getEmployeslistByLocationId: getEmployeslistByLocationId,
  getAttendanceOTReport: getAttendanceOTReport,
  getAttendanceDetailedMonthlyReport: getAttendanceDetailedMonthlyReport,
  getShiftsForRotationSequence: getShiftsForRotationSequence,
  getAttendanceDetailedSummaryReport: getAttendanceDetailedSummaryReport,
  getLocationWiseDetailedAttendanceMonthlyReport:
    getLocationWiseDetailedAttendanceMonthlyReport,

  /** done list */
  getAttendanceDetailedMonthlyReportForReportsuser:
    getAttendanceDetailedMonthlyReportForReportsuser,
  getMissedOutPunchesReport: getMissedOutPunchesReport,
  getMissedOutPunchesReportforHR: getMissedOutPunchesReportforHR,
  getEmployeesForDiscrepanciesRegularization: getEmployeesForDiscrepanciesRegularization,
  setDiscrepanciesAttendanceRegularization: setDiscrepanciesAttendanceRegularization,
  getExtradaysAndPenaltiesReport: getExtradaysAndPenaltiesReport,
  getAdminLateAttendanceReport: getAdminLateAttendanceReport,
  setEmployeeWebAttendanceInOut: setEmployeeWebAttendanceInOut,
  getEmployeeExtraWorkHourRequests: getEmployeeExtraWorkHourRequests,
  setemployeeExtraWorkHoursRequest: setemployeeExtraWorkHoursRequest,
  getEmployeeExtraHourRequestsForApproval,
  setApproveExtraHourRequest,
  getEmployeeHourRequestsHistory,
  setUploadPassiveUsersThroughExcel,
  getDailyPunchReport: getDailyPunchReport,
  getEmployeeDailyPunchReport: getEmployeeDailyPunchReport,
  getPunchMissesReport: getPunchMissesReport,
  getEmpAttendanceDetails: getEmpAttendanceDetails,
  getActiveEmployeesListForBiometricMapping: getActiveEmployeesListForBiometricMapping,
  getActiveLeavesForDetailedReport: getActiveLeavesForDetailedReport,
  /** */
  getActiveEmployeesByLocation: getActiveEmployeesByLocation,
  getRmTeamWorklocations: getRmTeamWorklocations,
  getSourceWiseEmployeesCounts: getSourceWiseEmployeesCounts,
  getExtradaysandPenaltiesReportAdmin: getExtradaysandPenaltiesReportAdmin,
  getAttendanceRegularizationHistory: getAttendanceRegularizationHistory,
  getLocationWiseProductiveHoursAttendanceMonthlyReport:getLocationWiseProductiveHoursAttendanceMonthlyReport,
  getAttendanceApprovalHistoryAdmin:getAttendanceApprovalHistoryAdmin
};

// async function getEmployeeAttendanceNotifications(req, res) {
//     try {
//         let  dbName = await getDatebaseName(req.body.companyName)
//         let companyName = req.body.companyName;

//         var listOfConnections = {};
//        if(dbName){
//             listOfConnections= connection.checkExistingDBConnection(companyName)
//             if(!listOfConnections.succes) {
//                 listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
//             }

//             listOfConnections[companyName].query("CALL `get_employee_attendance_notifications` (?,?,?)", [req.body.manager_id, req.body.employee_id, req.body.date],

//                 async function (err, result, fields) {

//                 if (err) {
//                     let errorLogArray = [];
//                     errorLogArray.push("ATTENDANCEAPI");
//                     errorLogArray.push("getEmployeeAttendanceNotifications");
//                     errorLogArray.push("GET");
//                     errorLogArray.push("");
//                     errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
//                     errorLogArray.push(null);
//                     errorLogArray.push(companyName);
//                     errorLogArray.push(dbName);
//                     errorLogs(errorLogArray);
//                     res.send({status:false});
//                 }
//                 else{
//                     if (result && result.length > 0) {
//                         res.send({ status: true, data: result[0] })
//                     } else {
//                         res.send({ status: false, data: [] });
//                     }

//                 }
//                 })
//         }
//         else {
//            res.send({status: false,Message:'Database Name is missed'})
//         }
//     }
//     catch (e) {
//             // console.log('getemployeeattendancedashboard');
//             let companyName =req.body.companyName;
//             let  dbName = await getDatebaseName(companyName)
//             let errorLogArray = [];
//             errorLogArray.push("ATTENDANCEAPI");
//             errorLogArray.push("getEmployeeAttendanceNotifications");
//             errorLogArray.push("GET");
//             errorLogArray.push("");
//             errorLogArray.push( e.message);
//             errorLogArray.push(null);
//             errorLogArray.push(companyName);
//             errorLogArray.push(dbName);
//             errorLogs(errorLogArray);
//         }
// }

/*Get Role Screen Functionalities*/
async function getrolescreenfunctionalities(req, res) {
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
        "CALL `getrolescreenfunctionalities` (?,?)",
        [req.body.empid, req.body.moduleid],
        async function (err, result, fields) {
          if (err) {
            setErrorLogs(apiType, "getrolescreenfunctionalities", "POST", req.body, err.sqlMessage, null, companyName);
            res.send({ status: 500, data: 'Internal server error' });
          } else {

            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false, data: 'Data not found' });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "getrolescreenfunctionalities", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**Get All Employees List
 *
 */

async function getallemployeeslist(req, res) {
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
        "CALL `get_all_employees_list`()",
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_all_employees_list", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.send({ status: false, data: 'Data not found' });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_all_employees_list", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

async function getActiveEmployeesListForBiometricMapping(req, res) {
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
        "CALL `get_active_employees_list_for_biometric_mapping`(?)",
        [req.params.locationid],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_active_employees_list_for_biometric_mapping", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.send({ status: false, data: 'Data not found' });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_active_employees_list_for_biometric_mapping", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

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

// get_attendance_level1_approver_emails_dev

// async function getAttendanceLevel1ApproverEmails(companyName, worktype) {
//   try {
//     const dbName = await getDatebaseName(companyName);
//     let listOfConnections = {};

//     if (!dbName) {
//       return {
//         status: false,
//         message: "Database Name is missed"
//       };
//     }

//     listOfConnections = connection.checkExistingDBConnection(companyName);

//     if (!listOfConnections.succes) {
//       listOfConnections[companyName] = await connection.getNewDBConnection(
//         companyName,
//         dbName
//       );
//     }

//     const dbConnection = listOfConnections[companyName];

//     const result = await new Promise((resolve, reject) => {
//       dbConnection.query(
//         "CALL `get_attendance_level1_approver_emails_dev`(?)",
//         [worktype],
//         (err, result) => {
//           if (err) {
//             reject(err);
//           } else {
//             resolve(result);
//           }
//         }
//       );
//     });

//     if (result && result.length > 0) {
//       return {
//         status: true,
//         data: result[0]
//       };
//     }

//     return {
//       status: false,
//       data: "Data not found"
//     };

//   } catch (e) {
//     setErrorLogs(
//       apiType,
//       "get_employee_current_shifts",
//       "POST",
//       JSON.stringify({ companyName, worktype }),
//       e.message,
//       null,
//       companyName
//     );

//     return {
//       status: false,
//       message: "Internal server catch error"
//     };
//   }
// }


async function getAttendanceLevel1ApproverEmails(companyName, worktype) {
  try {
    const dbName = await getDatebaseName(companyName);
    let listOfConnections = {};

    if (!dbName) {
      return {
        status: false,
        message: "Database Name is missed"
      };
    }

    listOfConnections = connection.checkExistingDBConnection(companyName);

    if (!listOfConnections.succes) {
      listOfConnections[companyName] = await connection.getNewDBConnection(
        companyName,
        dbName
      );
    }

    const dbConnection = listOfConnections[companyName];

    const result = await new Promise((resolve, reject) => {
      dbConnection.query(
        "CALL `get_attendance_level1_approver_emails_dev`(?)",
        [worktype],
        (err, result) => {
          if (err) {
            reject(err);
          } else {
            resolve(result[0]);
          }
        }
      );
    });

    if (result && result.length > 0) {
      const emails = [];
      let approver_name = "";

      if (result.length > 1) {
        // Multiple approvers
        result.forEach(item => {
          if (item.officeemail) {
            emails.push(item.officeemail);
          }
        });

        approver_name = result[0].approver_role_name;

      } else if (result.length === 1) {
        // Single approver
        approver_name = result[0].approver_name;

        if (result[0].officeemail) {
          emails.push(result[0].officeemail);
        }
      }

      return {
        status: true,
        emails,
        approver_name
      };
    }

    return {
      status: false,
      data: "Data not found"
    };

  } catch (e) {
    setErrorLogs(
      apiType,
      "get_attendance_level1_approver_emails",
      "POST",
      JSON.stringify({ companyName, worktype }),
      e.message,
      null,
      companyName
    );

    return {
      status: false,
      message: "Internal server catch error"
    };
  }
}

// get_attendance_all_level_approvers_is_final

async function getAttendanceAllLevelApproversIsFinalEmails(companyName, attendanceid,currentLevel) {
  try {
    console.log("currentLevel",currentLevel)
    const dbName = await getDatebaseName(companyName);
    let listOfConnections = {};

    if (!dbName) {
      return {
        status: false,
        message: "Database Name is missed"
      };
    }

    listOfConnections = connection.checkExistingDBConnection(companyName);

    if (!listOfConnections.succes) {
      listOfConnections[companyName] = await connection.getNewDBConnection(
        companyName,
        dbName
      );
    }

    const dbConnection = listOfConnections[companyName];

    const result = await new Promise((resolve, reject) => {
      dbConnection.query(
        "CALL `get_attendance_all_level_approvers_is_final`(?)",
        [attendanceid],
        (err, result) => {
          if (err) {
            reject(err);
          } else {
            resolve(result[0]);
          }
        }
      );
    });

    if (result && result.length > 0) {
      console.log("testresult")
      const emails = [];
      let approver_name = "";
      let datas = await getNextApprovalLevel(result,currentLevel)
      console.log("testresult",datas)

     return datas
      //   // Multiple approvers
      //   result.forEach(item => {
      //     if (item.officeemail) {
      //       emails.push(item.officeemail);
      //     }
      //   });

      //   approver_name = result[0].approver_role_name;

      // } else if (result.length === 1) {
      //   // Single approver
      //   approver_name = result[0].approver_name;

      //   if (result[0].officeemail) {
      //     emails.push(result[0].officeemail);
      //   }
      // }

      // return {
      //   status: true,
      //   emails,
      //   approver_name
      // };
    }

    return {
      status: false,
      data: "Data not found"
    };

  } catch (e) {
    setErrorLogs(
      apiType,
      "get_attendance_level1_approver_emails",
      "POST",
      JSON.stringify({ companyName, worktype }),
      e.message,
      null,
      companyName
    );

    return {
      status: false,
      message: "Internal server catch error"
    };
  }
}


async function getNextApprovalLevel(data, currentLevel) {
    const nextLevel = Number(currentLevel) + 1;
     console.log("nextLevelData",nextLevel)
    const nextLevelData = await data.filter(
        item => item.level == nextLevel
    );
  console.log("nextLevelData",nextLevelData)
    // No next level → current level is final
    if (nextLevelData.length == 0) {
        return {
            level: null,
            is_final_level: true,
            approver_name: null,
            emails: []
        };
    }

    // Remove empty emails and duplicate emails
    const emails = [
        ...new Set(
            nextLevelData
                .map(item => item.officeemail)
                .filter(email => email && email.trim() !== "")
        )
    ];

    let approverName;

    if (nextLevelData.length === 1) {
        // Only one approver
        approverName = nextLevelData[0].approver_name;
    } else {
        // Multiple approvers → role name
        approverName = nextLevelData[0].approver_role_name;
    }

    return {
        level: nextLevel,
        is_final_level: nextLevelData.some(
            item => item.is_final_level === 1
        ),
        approver_name: approverName,
        emails: emails
    };
}
/**@param employee_id */
async function getEmployeeCurrentShifts(req, res) {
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
        "CALL `get_employee_current_shifts`(?)", [req.body.employee_id],
        async function (err, result) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_employee_current_shifts", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.send({ status: false, data: 'Data not found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_employee_current_shifts", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**
 *@param manager_id *@param employee_id *@param date */

async function getemployeeattendancedashboard(req, res) {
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
        "CALL `get_employee_attendance_dashboard_v3` (?,?,?)",
        [req.body.manager_id, req.body.employee_id, req.body.date],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_employee_attendance_dashboard", "POST", req.body, err.sqlMessage, null, companyName);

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
    setErrorLogs(apiType, "get_employee_attendance_dashboard", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**@param employee_id in, `fromd_date` date,in `to_date` date)*/
async function getEmployeeShiftByDates(req, res) {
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
        "CALL `get_employee_shift_by_dates`(?,?,?)",
        [req.body.employee_id, req.body.fromd_date, req.body.to_date],
        async function (err, result) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_employee_shift_by_dates", "POST", req.body, err.sqlMessage, null, companyName);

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
    setErrorLogs(apiType, "get_employee_shift_by_dates", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

/**@param employee_id */
async function getEmployeeWeekoffsHolidaysForAttendance(req, res) {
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
        "CALL `get_employee_weekoffs_holidays_for_attendance`(?,?)",
        [req.body.employee_id, req.body.is_it_an_edit_action],
        async function (err, result) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_employee_weekoffs_holidays_for_attendance", "POST", req.body, err.sqlMessage, null, companyName);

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
    setErrorLogs(apiType, "get_employee_weekoffs_holidays_for_attendance", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**Get employee_attendance_regularization
 **@employee_id  parameters
 * **/

async function getemployeeattendanceregularization(req, res) {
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
        "CALL `get_employee_attendance_regularization_ml_dev` (?)",
        [req.params.employee_id],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_employee_attendance_regularization", "GET", req.params, err.sqlMessage, null, companyName);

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
    setErrorLogs(apiType, "get_employee_attendance_regularization", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/** setemployeeattendanceregularization
 * `id` int(11),
 `empid` int(11),
 `shiftid` int(11),
 `fromdate` date,
 `todate` date,
 `logintime` datetime,
 `logouttime` datetime,
 `worktype` int(11),
 `reason` varchar(255),
 `raisedby` int(11),
 `approvercomments` varchar(255),
 `actionby` int(11),
 `status` varchar(32)
 *  */
async function setemployeeattendanceregularization(req, res) {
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
        "CALL `set_employee_attendance_regularization` (?,?,?,?,?,?,?,?,?,?,?,?,?)",
        [
          req.body.id,
          req.body.empid,
          parseInt(req.body.shiftid),
          req.body.fromdate,
          req.body.todate,
          req.body.logintime,
          req.body.logouttime,
          req.body.worktype,
          req.body.reason,
          parseInt(req.body.raisedby),
          req.body.approvercomments,
          req.body.actionby,
          req.body.status,
        ],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "set_employee_attendance_regularization", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result[0][0].validity_status == 0) {
              res.send({
                status: true,
                data: result[0][0],
                message: "duplicate",
              });
            } else if (result[0][0].validity_status == 2) {
              res.send({ status: true, data: result[0][0], message: "update" });
              if (
                emailData.emails.rm_email != null ||
                emailData.emails.rm_email != ""
              ) {
                editedAttendanceRequestEmail(emailData, companyName);
              }
            } else {
              if (emailData.isBehalf == true) {
                res.send({ status: true, data: result[0][0], message: "save" });
                if (
                  emailData.emails.emp_email != null ||
                  emailData.emails.emp_email != ""
                ) {
                  attendanceRequestBehalfEmail(emailData, companyName);
                }
              } else {
                res.send({ status: true, data: result[0][0], message: "save" });
                if (
                  emailData.emails.rm_email != null &&
                  emailData.emails.rm_email != ""
                ) {
                  attendanceRequestEmail(emailData, companyName);
                }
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
    setErrorLogs(apiType, "set_employee_attendance_regularization", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

//**delete_employee_attendance_regularization */
async function deleteAttendanceRequestById(req, res) {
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
        "CALL `delete_employee_attendance_regularization` (?)",
        [req.body.id],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "delete_employee_attendance_regularization", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result[0][0].successState == 0) {
              res.send({
                status: true,
                message: "Attendance request deleted successfully.",
              });
              if (emailData.emails.rm_email != null || "") {
                deleteAttendanceRequestEmail(emailData);
              }
            } else {
              res.send({
                status: true,
                message: "Unable to attendance request deleted.",
              });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "delete_employee_attendance_regularization", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**
 *
 `get_attendance_monthly_report`(
 `manager_employee_id` int(11),
 `employee_id` int(11),
 `calendar_date` datetime
 )
 *@param manager_employee_id *@param employee_id *@param date */

async function getAttendanceMonthlyReport(req, res) {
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
        "CALL `get_attendance_monthly_report_v3` (?,?,?,?,?,?,?)",
        [
          req.body.manager_employee_id,
          req.body.location_id,
          req.body.employee_id,
          req.body.calendar_date,
          req.body.date_filter_type,
          req.body.start_date,
          req.body.end_date,
        ],
        // listOfConnections[companyName].query("CALL `get_location_wise_attendance_monthly_report` (?,?,?)", [req.body.manager_employee_id, req.body.employee_id, req.body.calendar_date],

        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_attendance_monthly_report", "POST", req.body, err.sqlMessage, null, companyName);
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
    setErrorLogs(apiType, "get_attendance_monthly_report", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**get_pending_attendance_regularizations(23) for manager
 **@employee_id  parameters
 */

async function getpendingattendanceregularizations(req, res) {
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
        "CALL `get_pending_attendance_regularizations` (?)",
        [req.params.employee_id],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_pending_attendance_regularizations", "GET", req.params, err.sqlMessage, null, companyName);
          }
          if (result && result.length > 0) {
            res.send({ data: result[0], status: true });
          } else {
            res.send({ status: false, data: 'Data not found' });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_pending_attendance_regularizations", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**get_pending_attendance_regularizations(23) for manager
 **@employee_id  parameters
 */

async function getpendingattendanceregularizationsML(req, res) {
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
        "CALL `get_pending_attendance_regularizations_ml_dev` (?,?)",
        [req.params.employee_id,req.params.role_id],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_pending_attendance_regularizations_ml_dev", "GET", req.params, err.sqlMessage, null, companyName);
          }
          if (result && result.length > 0) {
            res.send({ data: result[0], status: true });
          } else {
            res.send({ status: false, data: 'Data not found' });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_pending_attendance_regularizations", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**get_employees_for_reporting_manager for manager
 **@employee_id  parameters
 *@designation_id  parameters
 */
async function getEmployeesByManagerId(req, res) {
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
        "CALL `get_employees_for_reporting_manager` (?,?)",
        [req.params.employee_id, "All"],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_employees_for_reporting_manager", "GET", req.params, err.sqlMessage, null, companyName);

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
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_employees_for_reporting_manager", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/** Get Shift Detaild By Employee Id
 * @employee_id Parameter */
async function getemployeeshift(req, res) {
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
        "CALL `get_employee_shift` (?)",
        [req.params.employee_id],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_employee_shift", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result) {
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
  } catch {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_employee_shift", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function getAttendanceRegularizationByManagerId(req, res) {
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
        "CALL `get_manager_on_behalf_of_employee_attendance_regularizations` (?)", [req.params.manager_employee_id],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_manager_on_behalf_of_employee_attendance_regularizations", "GET", req.params, err.sqlMessage, null, companyName);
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
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_manager_on_behalf_of_employee_attendance_regularizations", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/** setattendanceapprovalstatus
 `set_attendance_approval_status`(
 `id` int(11),
 `approver_comments` varchar(255),
 `action_by` int(11),
 `approval_status` varchar(32)
 ) */
async function setattendanceapprovalstatus(req, res) {
  try {
    let emailData = req.body;
    let dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    console.log("test",req.body)
    let approver_emails  =  await getAttendanceAllLevelApproversIsFinalEmails(req.body.companyName,Number(req.body.id),req.body.empData.current_level)
    // console.log("testgetAttendanceAllLevelApproversIsFinalEmails",emails)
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
        "CALL `set_attendance_approval_status_ml_dev` (?,?,?,?)",
        [
          req.body.id,
          req.body.approvercomments,
          req.body.actionby,
          req.body.approvelstatus,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).json({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_attendance_approval_status", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            res.status(200).json({ status: true, message: "Attendnace approved successfully" });

            if (
              req.body.emailData.emp_email != '' &&
              req.body.emailData.emp_email != null
            ) {
              if (req.body.approvelstatus == "Approved" && (approver_emails.is_final_level) ) {
                approveAttendanceRequestEmail(emailData, companyName);
              }
              else if(req.body.approvelstatus == "Approved" && !(approver_emails.is_final_level) && approver_emails.emails.length>0 ){
                 approveAttendanceRequestEmailbeforeFinal(emailData, companyName,approver_emails);
              }
               else if (req.body.approvelstatus == "Rejected") {
                rejectedAttendanceRequestEmail(emailData, companyName);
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
    setErrorLogs(apiType, "set_attendance_approval_status", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**Get All Employees List
 * @param rm_id
 */

async function getallemployeeslistByManagerId(req, res) {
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
        "CALL `get_employees_for_managers` (?)",
        [req.body.rm_id],
        async function (err, result, fields) {
          if (err) {
            console.log("get_employees_for_managers-err", err);
            setErrorLogs(
              apiType,
              "get_employees_for_managers",
              "GET",
              req.body,
              err,
              null,
              companyName
            );
            res.send({ status: false, message: "UnableToRequest" });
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
    setErrorLogs(
      apiType,
      "get_employees_for_managers",
      "GET",
      req.body,
      e.message,
      null,
      companyName
    );
  }
}

/**
 *@param manager_empid *@param employee *@param fromdate *@param todate */

async function getAttendanceSummaryReport(req, res) {
  try {
    let dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let location_id = req.body.location == '0' || req.body.location == undefined ? null : req.body.location;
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
        "CALL `get_attendance_summary_report_v3` (?,?,?,?,?)",
        [
          req.body.manager_empid,
          req.body.employee,
          req.body.fromdate,
          req.body.todate,
          location_id
        ],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_attendance_summary_report", "POST", req.body, err.sqlMessage, null, companyName);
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
    setErrorLogs(apiType, "get_attendance_summary_report", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**
 *@param attendanceid  */

// async function getAttendanceDetailsByAttendanceId(req, res) {
//   try {
//     let dbName = await getDatebaseName(req.body.companyName);
//     let companyName = req.body.companyName;

//     var listOfConnections = {};
//     if (dbName) {
//       listOfConnections = connection.checkExistingDBConnection(companyName);
//       if (!listOfConnections.succes) {
//         listOfConnections[companyName] = await connection.getNewDBConnection(
//           companyName,
//           dbName
//         );
//       }
//       listOfConnections[companyName].query( "CALL `get_attendance_details_report` (?)", [req.body.attendanceid], async function (err, result, fields) {
//           if (err) {
//             res.send({ code: 500, status: false, data: 'Internal server error' });
//             setErrorLogs(apiType, "get_attendance_details_report", "POST", req.body, err.sqlMessage, null, companyName);
//           } else {
//             if (result && result.length > 0) {
//               /** Start: code changes done by pavan on 18-11-2024 to enhance with CRM punched images in attendance */

//               let details = result[0][0].details? JSON.parse(result[0][0].details):[];   
//                 if(details[0].punchdetails && details[0].punchdetails.length){                
//                   let minObjCrm = details[0].punchdetails.reduce((min, obj) => ((obj.attd_dtl_id < min.attd_dtl_id && obj.attendancesource && obj.attendancesource?.toLowerCase() !=  'lite') ? obj : min), details[0].punchdetails[0]);               
//                   let maxObjCrm = details[0].punchdetails.reduce((min, obj) => ((obj.attd_dtl_id > min.attd_dtl_id && obj.attendancesource && obj.attendancesource?.toLowerCase() !=  'lite'  && obj.category?.toLowerCase() ==  'out') ? obj : min), details[0].punchdetails[0]);
//                   minObjCrm = minObjCrm.category == 'in'? minObjCrm:null;
//                   maxObjCrm = maxObjCrm.category == 'out'? maxObjCrm:null;

//                   let minObjLite = details[0].punchdetails.reduce((min, obj) => ((obj.attd_dtl_id < min.attd_dtl_id && obj.attendancesource && obj.attendancesource?.toLowerCase() ==  'lite' && obj.category?.toLowerCase() ==  'in') ? obj : min), details[0].punchdetails[0]);               
//                   let maxObjLite = details[0].punchdetails.reduce((min, obj) => ((obj.attd_dtl_id > min.attd_dtl_id && obj.attendancesource && obj.attendancesource?.toLowerCase() ==  'lite' && obj.category?.toLowerCase() ==  'out') ? obj : min), details[0].punchdetails[0]);
//                   minObjLite = minObjLite.category == 'in'? minObjLite:null;
//                   maxObjLite = maxObjLite.category == 'out'? maxObjLite:null;

//                   if(minObjCrm && minObjCrm.punch_file_name && minObjCrm.punch_file_path){
//                     if(!details[0].punchin_image || (minObjLite && minObjCrm.attd_dtl_id < minObjLite.attd_dtl_id ))
//                         details[0].punchin_image = (await  crm.getCrmImageCapturedAsync({filepath:minObjCrm.punch_file_path,filename:minObjCrm.punch_file_name},companyName))?.image; 
//                   }

//                   if(maxObjCrm && maxObjCrm.punch_file_name && maxObjCrm.punch_file_path){
//                     if(!details[0].punchout_image || (maxObjLite && maxObjCrm.attd_dtl_id > maxObjLite.attd_dtl_id ))
//                         details[0].punchout_image = (await  crm.getCrmImageCapturedAsync({filepath:maxObjCrm.punch_file_path,filename:maxObjCrm.punch_file_name},companyName))?.image; 
//                   }

//               }
//               result[0][0].details = JSON.stringify(details);              
//               /** End: code changes by pavan */
//               res.send({ status: true, data: result[0] });
//             } else {
//               res.send({ status: false, data: [] });
//             }
//           }
//         }
//       );
//     } else {
//       res.send({ status: false, Message: "Database Name is missed" });
//     }
//   } catch (e) {
//     let companyName = req.body.companyName;
//     setErrorLogs(apiType, "get_attendance_details_report", "POST", JSON.stringify(req.body), e.message, null, companyName);
//     return res.status(500).send({ status: false, message: 'Internal server catch error' });
//   }
// }


async function getAttendanceDetailsByAttendanceId(req, res) {
  const apiName = "get_attendance_details_report";
  try {
    const { companyName, attendanceid } = req.body;
    if (!companyName) {
      return res.status(400).send({
        status: false,
        message: "Company name is required",
      });
    }
    const dbName = await getDatebaseName(companyName);
    if (!dbName) {
      return res.send({
        status: false,
        message: "Database Name is missed",
      });
    }
    /** Get DataBase Connection */
    let listOfConnections = connection.checkExistingDBConnection(companyName);
    if (!listOfConnections?.succes) {
      listOfConnections[companyName] =
        await connection.getNewDBConnection(companyName, dbName);
    }
    const db = listOfConnections[companyName];
    /** */
    const result = await new Promise((resolve, reject) => {
      db.query(
        "CALL `get_attendance_details_report` (?)",
        [attendanceid],
        (err, rows) => {
          if (err) return reject(err);
          resolve(rows);
        }
      );
    });
    if (!result || result.length === 0 || !result[0]?.length) {
      return res.send({ status: false, data: [] });
    }
    const rowData = result[0][0];
    if (!rowData?.details) {
      return res.send({ status: true, data: result[0] });
    }
    let details = [];
    try {
      details = JSON.parse(rowData.details);
    } catch {
      details = [];
    }

    if (!details?.length || !details[0]?.punchdetails?.length) {
      rowData.details = JSON.stringify(details);
      return res.send({ status: true, data: result[0] });
    }
    const punchDetails = details[0].punchdetails;
    let minCrmIn = null;
    let maxCrmOut = null;
    let minLiteIn = null;
    let maxLiteOut = null;
    /** */
    for (const record of punchDetails) {
      const category = record.category?.toLowerCase();
      const source = record.attendancesource?.toLowerCase();
      if (source === "lite") {
        if (category === "in") {
          if (!minLiteIn || record.attd_dtl_id < minLiteIn.attd_dtl_id) {
            minLiteIn = record;
          }
        }
        if (category === "out") {
          if (!maxLiteOut || record.attd_dtl_id > maxLiteOut.attd_dtl_id) {
            maxLiteOut = record;
          }
        }
      }
      else {
        if (category === "in") {
          if (!minCrmIn || record.attd_dtl_id < minCrmIn.attd_dtl_id) {
            minCrmIn = record;
          }
        }
        if (category === "out") {
          if (!maxCrmOut || record.attd_dtl_id > maxCrmOut.attd_dtl_id) {
            maxCrmOut = record;
          }
        }
      }
    }

    /**
     * CRM Punch IN
     *  */
    if (
      minCrmIn &&
      minCrmIn.punch_file_name &&
      minCrmIn.punch_file_path &&
      (!details[0].punchin_image ||
        (minLiteIn && minCrmIn.attd_dtl_id < minLiteIn.attd_dtl_id))
    ) {
      const img = await crm.getCrmImageCapturedAsync(
        {
          filepath: minCrmIn.punch_file_path,
          filename: minCrmIn.punch_file_name,
        },
        companyName
      );

      details[0].punchin_image = img?.image || null;
    }

    /**  CRM Punch OUT*/
    if (
      maxCrmOut &&
      maxCrmOut.punch_file_name &&
      maxCrmOut.punch_file_path &&
      (!details[0].punchout_image ||
        (maxLiteOut && maxCrmOut.attd_dtl_id > maxLiteOut.attd_dtl_id))
    ) {
      const img = await crm.getCrmImageCapturedAsync(
        {
          filepath: maxCrmOut.punch_file_path,
          filename: maxCrmOut.punch_file_name,
        },
        companyName
      );

      details[0].punchout_image = img?.image || null;
    }

    /**Lite App  S3 Bucket Stored Images */
    const allLite = punchDetails.some(
      (x) => x.attendancesource?.toLowerCase() === "lite"
    );

    if (allLite) {
      if (!details[0].punchin_image && minLiteIn) {
        const s3Path =
          minLiteIn.punch_file_path + minLiteIn.punch_file_name;
        console.log("gg", details[0].punchin_loc, process.env.AWS_BUCKET_NAME)

        const liteImage = await getBase64FromS3(
          minLiteIn.punch_file_path.split("/")[0],
          details[0].punchin_loc,
        );

        details[0].punchin_image = liteImage || null;
      }

      // Lite OUT fallback
      if (!details[0].punchout_image && maxLiteOut) {
        const s3Path =
          maxLiteOut.punch_file_path + maxLiteOut.punch_file_name;

        const liteImageOut = await getBase64FromS3(
          maxLiteOut.punch_file_path.split("/")[0],
          details[0].punchout_loc,
        );

        details[0].punchout_image = liteImageOut || null;
      }
    }

    rowData.details = JSON.stringify(details);

    return res.send({
      status: true,
      data: result[0],
    });
  } catch (error) {
    setErrorLogs(
      apiName,
      "get_attendance_details_report",
      "POST",
      req.body,
      error.message,
      null,
      req.body?.companyName
    );

    return res.status(500).send({
      status: false,
      message: "Internal server error",
    });
  }
}

/**
 `get_employee_late_attendance_report`(
 'manager_empid'
     `employee_id` int(11),
     `shift_id` int(11),
     `from_date` date,
     `to_date` date
 )
 */
async function getEmployeeLateAttendanceReport(req, res) {
  try {
    let dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let location_id = req.body.location_id == '0' || req.body.location_id == null ? null : req.body.location_id;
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
        "CALL `get_employee_late_attendance_report` (?,?,?,?,?,?)",
        [
          req.body.manager_empid,
          req.body.employee_id,
          req.body.shift_id,
          req.body.from_date,
          req.body.to_date,
          location_id
        ],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_employee_late_attendance_report", "POST", req.body, err.sqlMessage, null, companyName);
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
    setErrorLogs(apiType, "get_employee_late_attendance_report", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function getAttendanceRegularizationsHistoryForManager(req, res) {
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
        "CALL `get_attendance_regularizations_history_for_manager` (?)",
        [req.params.employee_id],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_attendance_regularizations_history_for_manager", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false, data: 'Data not found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_attendance_regularizations_history_for_manager", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
/**attendance Excel Data insert Method  set_employee_attendance

 */

async function setEmployeeAttendance(req, res) {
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
        "CALL `set_employee_attendance` (?,?)",
        [Number(req.params.rmid), JSON.stringify(req.body)],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_employee_attendance", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result) {
              res.send({ status: true, data: result[0][0].successstate });
            } else {
              res.send({ status: false, data: 'there is no response from api call' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_employee_attendance", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/*Get Role Screen Functionalities Based On Role*/
async function getrolescreenfunctionalitiesforrole(req, res) {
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
        "CALL `getrolescreenfunctionalities_for_role` (?,?)",
        [req.body.roleid, req.body.moduleid],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "getrolescreenfunctionalities_for_role", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false, data: 'Data not found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "getrolescreenfunctionalities_for_role", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function getSideNavigation(req, res) {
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
        "CALL `SidenaveOne` (?)",
        [req.body.empid],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("ATTENDANCEAPI");
            errorLogArray.push("getSideNavigation");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false, message: "unableToUpload" });
          } else {
            if (result && result.length > 0) {
              for (let i = 0; i < result[0].length; i++) {
                if (!result[0][i].children) {
                  result[0][i].children = JSON.stringify(result[0][i].children);
                }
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
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("ATTENDANCEAPI");
    errorLogArray.push("getSideNavigation");
    errorLogArray.push("GET");
    errorLogArray.push("");
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**new  attendance request mail to manager */
function attendanceRequestEmail(mailData, companyName,emails) {
  let fdate =
    (new Date(mailData.fromdate).getDate() < 10
      ? "0" + new Date(mailData.fromdate).getDate()
      : new Date(mailData.fromdate).getDate()) +
    "-" +
    (new Date(mailData.fromdate).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.fromdate).getMonth() + 1)
      : new Date(mailData.fromdate).getMonth() + 1) +
    "-" +
    new Date(mailData.fromdate).getFullYear();
  let tdate =
    (new Date(mailData.todate).getDate() < 10
      ? "0" + new Date(mailData.todate).getDate()
      : new Date(mailData.todate).getDate()) +
    "-" +
    (new Date(mailData.todate).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.todate).getMonth() + 1)
      : new Date(mailData.todate).getMonth() + 1) +
    "-" +
    new Date(mailData.todate).getFullYear();
  var companyName = companyName;
  try {
    let email = mailData.emails.rm_email;
    let reportingemail = mailData.emails.rm_reporting_email;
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
       <title>Attendance Request</title></head>
       <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
       <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
     
       <p style="color:black">Hi ${emails.approver_name},</p>
   
       <p style="color:black">A new attendance request by ${mailData.emails.emp_name}, is awaiting your approval. </p>
       
       <table border="1" style='border-collapse:collapse;color:black'>
       <tbody>
       <tr>
       <td width="30%"><b>Shift</b></td>
       <td>${mailData.shiftname}</td>
        </tr>
 
        <tr>
        <td width="30%"><b>Work Type</b></td>
        <td>${mailData.worktypename}</td>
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
          <td width="30%"><b>Reason</b></td>
          <td>${mailData.reason}</td>
           </tr>
 
       </tbody>
       </table>
 
        <p style="color:black">Best regards,</p>
        <p style="color:black">${mailData.emails.emp_name}</p>
       <hr style="border: 0; border-top: 3px double #8c8c8c"/>
       <p style="color:black">Click here to perform a quick action on this request: <a href="${url}" >${url} </a></p>  
       </div></body>
       </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: emails.emails,
      cc:email,
      //cc:reportingemail!=null?reportingemail:'',
      subject: "Attendance Request by" + " " + mailData.emails.emp_name,
      html: html,
    };
    transporter.sendMail(mailOptions, async function (error, info) {
      if (error) {
        let dbName = await getDatebaseName(companyName);
        let errorLogArray = [];
        errorLogArray.push("ATTENDANCEAPI");
        errorLogArray.push("attendanceRequestEmail");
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
    console.log("attendanceRequestEmail :", e);
  }
}


function approveAttendanceRequestEmailbeforeFinal(mailData, companyName,emails) {
  try {
    var date_time = new Date();
    var companyName = companyName;
    let fdate =
      (new Date(mailData.empData.fromdate).getDate() < 10
        ? "0" + new Date(mailData.empData.fromdate).getDate()
        : new Date(mailData.empData.fromdate).getDate()) +
      "-" +
      (new Date(mailData.empData.fromdate).getMonth() + 1 < 10
        ? "0" + (new Date(mailData.empData.fromdate).getMonth() + 1)
        : new Date(mailData.empData.fromdate).getMonth() + 1) +
      "-" +
      new Date(mailData.empData.fromdate).getFullYear();
    let tdate =
      (new Date(mailData.empData.todate).getDate() < 10
        ? "0" + new Date(mailData.empData.todate).getDate()
        : new Date(mailData.empData.todate).getDate()) +
      "-" +
      (new Date(mailData.empData.todate).getMonth() + 1 < 10
        ? "0" + (new Date(mailData.empData.todate).getMonth() + 1)
        : new Date(mailData.empData.todate).getMonth() + 1) +
      "-" +
      new Date(mailData.empData.todate).getFullYear();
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
    let approvereason =
      mailData.approvercomments != undefined || null
        ? mailData.approvercomments
        : "";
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
    var html = `<html>
      <head>
      <title>Approve Attendance Request for Level ${emails.level}</title></head>
      <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
      <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
    
      <p style="color:black">Hi ${emails.approver_name},</p>
  
      <p style="color:black">An attendance request by  ${mailData.emailData.emp_name} .</p>
      
      <table border="1" style='border-collapse:collapse;color:black'>
      <tbody>
      <tr>
      <td width="30%"><b>Shift</b></td>
      <td>${mailData.empData.shift}</td>
       </tr>

       <tr>
       <td width="30%"><b>Work Type</b></td>
       <td>${mailData.empData.worktype}</td>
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
          <td width="30%"><b>Approved Date</b></td>
          <td>${current_date}</td>
           </tr>

          <tr>
         <td width="30%"><b>Reason</b></td>
         <td>${approvereason}</td>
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
      to: emails.emails,
      // cc:
      //cc:reportingemail!=null?reportingemail:'',
      subject:
        "Attendance Request by" + " " + mailData.emailData.emp_name,
      html: html,
    };
    transporter.sendMail(mailOptions, async function (error, info) {
      if (error) {
        let dbName = await getDatebaseName(companyName);
        let errorLogArray = [];
        errorLogArray.push("ATTENDANCEAPI");
        errorLogArray.push("approveAttendanceRequestEmail");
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
    console.log("approveAttendanceRequestEmail :", e);
  }
}
/** approve attendance mail to employee */
function approveAttendanceRequestEmail(mailData, companyName) {
  try {
    var date_time = new Date();
    var companyName = companyName;
    let fdate =
      (new Date(mailData.empData.fromdate).getDate() < 10
        ? "0" + new Date(mailData.empData.fromdate).getDate()
        : new Date(mailData.empData.fromdate).getDate()) +
      "-" +
      (new Date(mailData.empData.fromdate).getMonth() + 1 < 10
        ? "0" + (new Date(mailData.empData.fromdate).getMonth() + 1)
        : new Date(mailData.empData.fromdate).getMonth() + 1) +
      "-" +
      new Date(mailData.empData.fromdate).getFullYear();
    let tdate =
      (new Date(mailData.empData.todate).getDate() < 10
        ? "0" + new Date(mailData.empData.todate).getDate()
        : new Date(mailData.empData.todate).getDate()) +
      "-" +
      (new Date(mailData.empData.todate).getMonth() + 1 < 10
        ? "0" + (new Date(mailData.empData.todate).getMonth() + 1)
        : new Date(mailData.empData.todate).getMonth() + 1) +
      "-" +
      new Date(mailData.empData.todate).getFullYear();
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
    let approvereason =
      mailData.approvercomments != undefined || null
        ? mailData.approvercomments
        : "";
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
    var html = `<html>
      <head>
      <title>Approve Attendance Request</title></head>
      <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
      <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
    
      <p style="color:black">Hi ${mailData.emailData.emp_name},</p>
  
      <p style="color:black">An attendance request by you has been approved by ${mailData.emailData.rm_name}.</p>
      
      <table border="1" style='border-collapse:collapse;color:black'>
      <tbody>
      <tr>
      <td width="30%"><b>Shift</b></td>
      <td>${mailData.empData.shift}</td>
       </tr>

       <tr>
       <td width="30%"><b>Work Type</b></td>
       <td>${mailData.empData.worktype}</td>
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
          <td width="30%"><b>Approved Date</b></td>
          <td>${current_date}</td>
           </tr>

          <tr>
         <td width="30%"><b>Reason</b></td>
         <td>${approvereason}</td>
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
      //cc:reportingemail!=null?reportingemail:'',
      subject:
        "Attendance Request Approved by" + " " + mailData.emailData.rm_name,
      html: html,
    };
    transporter.sendMail(mailOptions, async function (error, info) {
      if (error) {
        let dbName = await getDatebaseName(companyName);
        let errorLogArray = [];
        errorLogArray.push("ATTENDANCEAPI");
        errorLogArray.push("approveAttendanceRequestEmail");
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
    console.log("approveAttendanceRequestEmail :", e);
  }
}

function rejectedAttendanceRequestEmail(mailData, companyName) {
  try {
    var date_time = new Date();
    var companyName = companyName;
    let fdate =
      (new Date(mailData.empData.fromdate).getDate() < 10
        ? "0" + new Date(mailData.empData.fromdate).getDate()
        : new Date(mailData.empData.fromdate).getDate()) +
      "-" +
      (new Date(mailData.empData.fromdate).getMonth() + 1 < 10
        ? "0" + (new Date(mailData.empData.fromdate).getMonth() + 1)
        : new Date(mailData.empData.fromdate).getMonth() + 1) +
      "-" +
      new Date(mailData.empData.fromdate).getFullYear();
    let tdate =
      (new Date(mailData.empData.todate).getDate() < 10
        ? "0" + new Date(mailData.empData.todate).getDate()
        : new Date(mailData.empData.todate).getDate()) +
      "-" +
      (new Date(mailData.empData.todate).getMonth() + 1 < 10
        ? "0" + (new Date(mailData.empData.todate).getMonth() + 1)
        : new Date(mailData.empData.todate).getMonth() + 1) +
      "-" +
      new Date(mailData.empData.todate).getFullYear();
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
    var html = `<html>
      <head>
      <title>Rejected Attendance Request</title></head>
      <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
      <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
    
      <p style="color:black">Hi ${mailData.emailData.emp_name},</p>
  
      <p style="color:black">An attendance request by you has been Rejected  by ${mailData.emailData.rm_name}.</p>
      
      <table border="1" style='border-collapse:collapse;color:black'>
      <tbody>
      <tr>
      <td width="30%"><b>Shift</b></td>
      <td>${mailData.empData.shift}</td>
       </tr>

       <tr>
       <td width="30%"><b>Work Type</b></td>
       <td>${mailData.empData.worktype}</td>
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
          <td width="30%"><b>Rejected Date</b></td>
          <td>${current_date}</td>
           </tr>

          <tr>
         <td width="30%"><b>Reason</b></td>
         <td>${mailData.approvercomments}</td>
          </tr>

      </tbody>
      </table>
      <p style="color:black">Best regards,</p>
      <p style="color:black">${mailData.emailData.rm_name}</p>
      <hr style="border: 0; border-top: 3px double #8c8c8c"/>
      </div></body>
      </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      //cc:reportingemail!=null?reportingemail:'',
      subject:
        "Attendance Request Rejected  by " + "" + mailData.emailData.rm_name,
      html: html,
    };
    transporter.sendMail(mailOptions, async function (error, info) {
      if (error) {
        let dbName = await getDatebaseName(companyName);
        let errorLogArray = [];
        errorLogArray.push("ATTENDANCEAPI");
        errorLogArray.push("rejectedAttendanceRequestEmail");
        errorLogArray.push("SEND");
        errorLogArray.push("");
        errorLogArray.push(error);
        errorLogArray.push(null);
        errorLogArray.push(companyName);
        errorLogArray.push(dbName);
        errorLogs(errorLogArray);
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("rejectedAttendanceRequestEmail :", e);
  }
}

function editedAttendanceRequestEmail(mailData, companyName) {
  let fdate =
    (new Date(mailData.fromdate).getDate() < 10
      ? "0" + new Date(mailData.fromdate).getDate()
      : new Date(mailData.fromdate).getDate()) +
    "-" +
    (new Date(mailData.fromdate).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.fromdate).getMonth() + 1)
      : new Date(mailData.fromdate).getMonth() + 1) +
    "-" +
    new Date(mailData.fromdate).getFullYear();
  let tdate =
    (new Date(mailData.todate).getDate() < 10
      ? "0" + new Date(mailData.todate).getDate()
      : new Date(mailData.todate).getDate()) +
    "-" +
    (new Date(mailData.todate).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.todate).getMonth() + 1)
      : new Date(mailData.todate).getMonth() + 1) +
    "-" +
    new Date(mailData.todate).getFullYear();
  // let fdate =new Date(mailData.fromdate).getDate()+'-'+(new Date(mailData.fromdate).getMonth()+1) +'-'+new Date(mailData.fromdate).getFullYear()
  // let tdate =new Date(mailData.todate).getDate()+'-'+(new Date(mailData.todate).getMonth()+1) +'-'+new Date(mailData.todate).getFullYear()
  var companyName = companyName;
  try {
    let email = mailData.emails.rm_email;
    let reportingemail = mailData.emails.rm_reporting_email;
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
      <title>edited Attendance Request</title></head>
      <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
      <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
    
      <p style="color:black">Hi ${mailData.emails.rm_name},</p>
  
      <p style="color:black">An attendance request edited by ${mailData.emails.emp_name} is awaiting your approval</p>
      
      <table border="1" style='border-collapse:collapse;color:black'>
      <tbody>
      <tr>
      <td width="30%"><b>Shift</b></td>
      <td>${mailData.shiftname}</td>
       </tr>

       <tr>
       <td width="30%"><b>Work Type</b></td>
       <td>${mailData.worktypename}</td>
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
         <td width="30%"><b>Reason</b></td>
         <td>${mailData.reason}</td>
          </tr>

      </tbody>
      </table>

       <p style="color:black">Best regards,</p>
  
      <p style="color:black">${mailData.emails.emp_name}</p>
      <hr style="border: 0; border-top: 3px double #8c8c8c"/>
       <p style="color:black">Click here to perform a quick action on this request: <a href="${url}" >${url} </a></p>  
     
      </div></body>
      </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      //cc:reportingemail!=null?reportingemail:'',
      subject: "Edited Attendance request by " + " " + mailData.emails.emp_name,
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
    console.log("editedAttendanceRequestEmail :", e);
  }
}

function deleteAttendanceRequestEmail(mailData) {
  let fdate =
    (new Date(mailData.fromdate).getDate() < 10
      ? "0" + new Date(mailData.fromdate).getDate()
      : new Date(mailData.fromdate).getDate()) +
    "-" +
    (new Date(mailData.fromdate).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.fromdate).getMonth() + 1)
      : new Date(mailData.fromdate).getMonth() + 1) +
    "-" +
    new Date(mailData.fromdate).getFullYear();
  let tdate =
    (new Date(mailData.todate).getDate() < 10
      ? "0" + new Date(mailData.todate).getDate()
      : new Date(mailData.todate).getDate()) +
    "-" +
    (new Date(mailData.todate).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.todate).getMonth() + 1)
      : new Date(mailData.todate).getMonth() + 1) +
    "-" +
    new Date(mailData.todate).getFullYear();
  // let fdate =new Date(mailData.fromdate).getDate()+'-'+(new Date(mailData.fromdate).getMonth()+1) +'-'+new Date(mailData.fromdate).getFullYear()
  // let tdate =new Date(mailData.todate).getDate()+'-'+(new Date(mailData.todate).getMonth()+1) +'-'+new Date(mailData.todate).getFullYear()
  try {
    let email = mailData.emails.rm_email;
    let reportingemail = mailData.emails.rm_reporting_email;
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
      <title>Delete Attendance Request</title></head>
      <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
      <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
    
      <p style="color:black">Hi ${mailData.emails.rm_name},</p>
  
      <p style="color:black">An attendance request deleted by ${mailData.emails.emp_name}.</p>
      
      <table border="1" style='border-collapse:collapse;color:black'>
      <tbody>
      <tr>
      <td width="30%"><b>Shift</b></td>
      <td>${mailData.shiftname}</td>
       </tr>

       <tr>
       <td width="30%"><b>Work Type</b></td>
       <td>${mailData.worktypename}</td>
        </tr>

        <tr>
        <td width="30%"><b>From Date</b></td>
        <td>${fdate}</td>
         </tr>

         <tr>
         <td width="30%"><b>To Date</b></td>
         <td>${tdate}</td>
          </tr>
      </tbody>
      </table>

       <p style="color:black">Best regards,</p>
  
      <p style="color:black">${mailData.emails.emp_name}</p>
      <hr style="border: 0; border-top: 3px double #8c8c8c"/>
      </div></body>
      </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      //cc:reportingemail!=null?reportingemail:'',
      subject:
        "Deleted Attendance request by " + " " + mailData.emails.emp_name,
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
    console.log("deleteAttendanceRequestEmail :", e);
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

/** phase 2 procedures */
/** get shift details by employee id and dates
 *@param empid  *@param fromdate *@param todate */

async function getShiftsByEmpIdAndDates(req, res) {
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
        "CALL `get_employee_shift_by_empid_dates` (?,?,?)",
        [req.body.empid, req.body.fromdate, req.body.todate],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_employee_shift_by_empid_dates", "POST", req.body, err.sqlMessage, null, companyName);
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
    setErrorLogs(apiType, "get_employee_shift_by_empid_dates", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
/** get Employees Shift Swapping */
async function getEmployeeShiftSwapping(req, res) {
  try {
    let companyName = req.body.companyName;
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
        "CALL `get_employee_shift_swapping` (?,?)",
        [req.body.empid_value, req.body.rm_id_value],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_employee_shift_swapping", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false, data: 'Data not found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_employee_shift_swapping", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
/**set employee shift change request */
async function setEmployeeShiftSwapping(req, res) {
  try {
    let companyName = req.body.companyName;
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
        "CALL `set_employee_shift_swapping` (?,?,?,?,?,?,?,?,?)",
        [
          req.body.id_value,
          req.body.empid_value,
          req.body.from_shiftid_value,
          req.body.to_shiftid_value,
          req.body.fromdate_value,
          req.body.todate_value,
          req.body.reason_value,
          req.body.raisedby_value,
          req.body.status_value,
        ],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "set_employee_shift_swapping", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result[0][0].successstate == 0) {
              res.send({ status: true, data: result[0][0].successstate });
            } else if (result[0][0].successstate == 1) {
              res.send({ status: true, data: result[0][0].successstate });
            } else if (result[0][0].successstate == 2) {
              res.send({ status: true, data: result[0][0].successstate });
            } else {
              res.send({ status: false, data: 'Data not found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_employee_shift_swapping", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/** get Employees By Shift dates */
async function getEmployeesByShiftdates(req, res) {
  try {
    let companyName = req.body.companyName;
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
        "CALL `get_employees_by_shiftdates` (?,?,?,?,?)",
        [
          req.body.empid_value,
          req.body.to_shiftid_value,
          req.body.rm_id_value,
          req.body.fromdate_value,
          req.body.todate_value,
        ],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_employees_by_shiftdates", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false, data: 'Data not found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_employees_by_shiftdates", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**update Employee Shift Swapping */
async function updateEmployeeShiftSwapping(req, res) {
  try {
    let companyName = req.body.companyName;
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
        "CALL `update_employee_shift_swapping` (?,?,?,?,?,?)",
        [
          req.body.id_value,
          req.body.swap_empid_value,
          req.body.swap_emp_shiftid,
          req.body.approvercomments_value,
          req.body.actionby_value,
          req.body.status_value,
        ],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "update_employee_shift_swapping", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result[0][0].successstate == 0) {
              res.send({ status: true, data: result[0][0].successstate });
            } else if (result[0][0].successstate == 1) {
              res.send({ status: true, data: result[0][0].successstate });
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
    setErrorLogs(apiType, "update_employee_shift_swapping", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/** delete employee shift change request */
async function deleteEmployeeShiftSwapping(req, res) {
  try {
    let companyName = req.body.companyName;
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
        "CALL `delete_employee_shift_swapping` (?)",
        [req.body.id_value],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "delete_employee_shift_swapping", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result) {
              res.send({ status: true });
            } else {
              res.send({ status: false, data: 'Data not found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "delete_employee_shift_swapping", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

/**get Shifts wise Employees Detail Report By Date */
async function getShiftsEmployeesDetailReportByDate(req, res) {
  try {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let locationId = req.body.location_id == undefined || req.body.location_id == null || req.body.location_id == '0 ' ? null : req.body.location_id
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
        "CALL `get_shifts_employees_detail_report_by_date` (?,?,?)",
        [req.body.rm_id_value, req.body.date_value, locationId],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_shifts_employees_detail_report_by_date", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false, data: 'Data not found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_shifts_employees_detail_report_by_date", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**get Shifts Wise Employees Counts By Dates */
async function getShiftsWiseEmployeesCountsByDates(req, res) {
  try {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let location_id = req.body.location_id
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
        "CALL `get_shifts_wise_Employees_Counts_by_dates` (?,?,?,?)",

        [
          req.body.rm_id_value,
          req.body.from_date_value,
          req.body.to_date_value,
          req.body.location_id
        ],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_shifts_wise_Employees_Counts_by_dates", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false, data: 'Data not found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_shifts_wise_Employees_Counts_by_dates", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**new  attendance request behalf mail to employee */
function attendanceRequestBehalfEmail(mailData, companyName,emails) {
  let fdate =
    (new Date(mailData.fromdate).getDate() < 10
      ? "0" + new Date(mailData.fromdate).getDate()
      : new Date(mailData.fromdate).getDate()) +
    "-" +
    (new Date(mailData.fromdate).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.fromdate).getMonth() + 1)
      : new Date(mailData.fromdate).getMonth() + 1) +
    "-" +
    new Date(mailData.fromdate).getFullYear();
  let tdate =
    (new Date(mailData.todate).getDate() < 10
      ? "0" + new Date(mailData.todate).getDate()
      : new Date(mailData.todate).getDate()) +
    "-" +
    (new Date(mailData.todate).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.todate).getMonth() + 1)
      : new Date(mailData.todate).getMonth() + 1) +
    "-" +
    new Date(mailData.todate).getFullYear();
  var companyName = companyName;
  try {
    let email = mailData.emails.emp_email;
    let reportingemail = mailData.emails.rm_reporting_email;
    let emails_data = emails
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
       <title>Attendance Request Behalf</title></head>
       <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
       <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
     
       <p style="color:black">Hi ${emails_data.approver_name},</p>
   
       <p style="color:black">A new Attendance request behalf of you by ${mailData.emails.rm_name}. </p>
       
       <table border="1" style='border-collapse:collapse;color:black'>
       <tbody>
       <tr>
       <td width="30%"><b>Shift</b></td>
       <td>${mailData.shiftname}</td>
        </tr>
 
        <tr>
        <td width="30%"><b>Work Type</b></td>
        <td>${mailData.worktypename}</td>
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
          <td width="30%"><b>Reason</b></td>
          <td>${mailData.reason}</td>
           </tr>
 
       </tbody>
       </table>
 
        <p style="color:black">Best regards,</p>
        <p style="color:black">${mailData.emails.rm_name}</p>
       </div>
       </body>
       </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      //cc:reportingemail!=null?reportingemail:'',
      subject: "Attendance request behalf of" + " " + mailData.emails.emp_name,
      html: html,
    };
    transporter.sendMail(mailOptions, async function (error, info) {
      if (error) {
        let dbName = await getDatebaseName(companyName);
        let errorLogArray = [];
        errorLogArray.push("ATTENDANCEAPI");
        errorLogArray.push("attendanceRequestBehalfEmail");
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

/**Branch wise - get Shifts Wise Employees Counts By Dates */
async function getBranchWiseShiftsWiseEmployeesCountsByDates(req, res) {
  try {
    let companyName = req.body.companyName;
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
        "CALL `get_shifts_wise_managers_Employees_Counts_by_dates` (?,?,?,?)",

        [
          req.body.rm_id_value,
          req.body.from_date_value,
          req.body.to_date_value,
          req.body.location_id,
        ],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_shifts_wise_managers_Employees_Counts_by_dates", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false, data: 'Data not found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_shifts_wise_managers_Employees_Counts_by_dates", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**get Shifts Employees Location Wise Detail Report By Date */
async function getShiftsEmployeesLocationWiseDetailReportByDate(req, res) {
  try {
    let companyName = req.body.companyName;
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
        "CALL `get_shifts_employees_location_wise_detail_report_by_date` (?,?,?)",

        [req.body.rm_id_value, req.body.location_id, req.body.date_value],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_shifts_employees_location_wise_detail_report_by_date", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false, data: 'Data not found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_shifts_employees_location_wise_detail_report_by_date", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**get branch wise attendance monthly report */
async function getBranchwiseAttendanceMonthlyReport(req, res) {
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
        "CALL `get_location_wise_attendance_monthly_report_v3` (?,?,?,?,?)",
        [
          req.body.manager_employee_id,
          req.body.location_id,
          req.body.employee_id,
          req.body.from_date,
          req.body.to_date
        ],

        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_location_wise_attendance_monthly_report", "POST", req.body, err.sqlMessage, null, companyName);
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
    setErrorLogs(apiType, "get_location_wise_attendance_monthly_report", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**get branch wise monthly summary report */
async function getLocationWiseAttendanceSummaryReport(req, res) {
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
        "CALL `get_location_wise_attendance_summary_report` (?,?,?,?)",
        [
          req.body.manager_empid,
          req.body.fromdate,
          req.body.toDate,
          req.body.location_id,
        ],

        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_location_wise_attendance_summary_report", "POST", req.body, err.sqlMessage, null, companyName);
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
    setErrorLogs(apiType, "get_location_wise_attendance_summary_report", "POST", JSON.stringify(req.body), e.message, null, companyName);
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

async function getEmployeeAttendanceNotifications(req, res) {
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
        "CALL `get_employee_attendance_notifications` (?,?,?)",
        [req.body.manager_id, req.body.employee_id, req.body.date],

        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_employee_attendance_notifications", "POST", req.body, err.sqlMessage, null, companyName);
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
    setErrorLogs(apiType, "get_employee_attendance_notifications", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**set Employee Weekoffs configuration*/
async function setEmployeeWeekoffs(req, res) {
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
        "CALL `set_employee_weekoffs` (?,?)",
        [
          // req.body.from_date,
          // req.body.to_date,
          req.body.weekoffs,
          req.body.empids,
        ],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "set_employee_weekoffs", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result[0][0].successstate == 1) {
              res.send({ status: true, message: "dataSaved" });
            } else {
              res.send({ status: false, message: "UnableToSave" });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_employee_weekoffs", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**get Employees Weekoffs configuration*/
async function getEmployeeWeekoffConfigure(req, res) {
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
        "CALL `get_employee_weekoffs_for_manager_or_department_new` (?,?,?)",
        [req.body.location_id, req.body.manager_empid, req.body.department_id],
        // [req.body. location_id, req.body.manager_empid, req.body.department_id, req.body.section_id],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_employee_weekoffs_for_manager_or_department", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] || [] });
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
    setErrorLogs(apiType, "get_employee_weekoffs_for_manager_or_department", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
/*** get employees shift configuration */
async function getEmployeeConfigureShifts(req, res) {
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
        "CALL `get_employee_shifts_for_manager_or_department` (?,?,?)",
        [req.body.manager_empid, req.body.department_id, req.body.location_id],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_employee_shifts_for_manager_or_department", "POST", req.body, err.sqlMessage, null, companyName);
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
    setErrorLogs(apiType, "get_employee_shifts_for_manager_or_department", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
/*** set employees shift configuration */
async function setEmployeeConfigureShift(req, res) {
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
        "CALL `set_employee_shifts` (?,?,?,?)",
        [
          req.body.shift_id,
          req.body.from_date,
          req.body.to_date,
          req.body.empids,
        ],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "set_employee_shifts", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result[0][0].successstate == 1) {
              res.send({ status: true, message: "dataSaved" });
            } else {
              res.send({ status: true, message: "UnableToSave" });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_employee_shifts", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**get Employee Shifts History */
async function getEmployeeShiftsHistory(req, res) {
  try {
    let companyName = req.body.companyName;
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
        "CALL `get_employee_shifts_history` (?)",
        [req.body.employee_id],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_employee_shifts_history", "POST", req.body, err.sqlMessage, null, companyName);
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
    setErrorLogs(apiType, "get_employee_shifts_history", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**get Employee weekoff History */
async function getEmployeeWeekoffsHistory(req, res) {
  try {
    let companyName = req.body.companyName;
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
        "CALL `get_employee_weekoffs_history` (?)",
        [req.body.employee_id],
        async function (err, result, fields) {
          if (err) {
            console.log("getEmployeeWeekoffsHistory-errr-", err);
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_employee_weekoffs_history", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false, data: 'Data not found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_employee_weekoffs_history", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**get Half day Shift Timings */
async function getHalfdayShiftTimings(req, res) {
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
        "CALL `get_halfday_shift_timings` (?)",
        [req.params.shift_id],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_halfday_shift_timings", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false, data: 'Data not found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_halfday_shift_timings", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
/** getLeavetypeIdForRegularization*/
async function getLeavetypeIdForRegularization(req, res) {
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
        "CALL `get_leavetype_id_for_regularization` (?)",
        [req.body.employee_id],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_leavetype_id_for_regularization", "POST", req.body, err.sqlMessage, null, companyName);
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
    setErrorLogs(apiType, "get_leavetype_id_for_regularization", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
/** */
async function deleteAttendanceForRegularization(req, res) {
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
        "CALL `delete_attendance_for_regularization` (?,?)",
        [req.body.empid, req.body.regularaizedate],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "delete_attendance_for_regularization", "POST", req.body, err.sqlMessage, null, companyName);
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
    setErrorLogs(apiType, "delete_attendance_for_regularization", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
/** */
async function setAttendanceRegularization(req, res) {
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
        "CALL `set_attendance_regularization` (?,?,?,?,?,?,?,?,?,?,?,?)",
        [
          req.body.empid,
          req.body.shiftid,
          req.body.fromdate,
          req.body.todate,
          req.body.logintime,
          req.body.logouttime,
          req.body.worktype,
          req.body.raisedby,
          req.body.approvercomments,
          req.body.actionby,
          req.body.status,
          req.body.halfday,
        ],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "set_attendance_regularization", "POST", req.body, err.sqlMessage, null, companyName);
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
    setErrorLogs(apiType, "set_attendance_regularization", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/** setLeaveRegularization*/
async function setLeaveRegularization(req, res) {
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
      console.log("set_leave_regularization_v2", req.body);
      listOfConnections[companyName].query(

        // "CALL `set_leave_regularization` (?,?,?,?,?,?,?,?,?,?)", 
        "CALL `set_leave_regularization_v2` (?,?,?,?,?,?,?,?,?,?,?)",
        [
          req.body.employee_id,
          req.body.leavetype,
          req.body.fromdate,
          req.body.todate,
          req.body.fromhalfdayleave,
          req.body.tohalfdayleave,
          req.body.leavecount,
          req.body.leavestatus,
          req.body.contactnumber,
          req.body.regularization_date,
          req.body.actionby
        ],
        async function (err, result, fields) {

          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "set_leave_regularization", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            console.log("set_leave_regularization_v2", result)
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
    setErrorLogs(apiType, "set_leave_regularization", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**getPendingAttendanceRegularizationsForManager */
async function getPendingAttendanceRegularizationsForManager(req, res) {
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
        "CALL `get_pending_attendance_regularizations_for_manager` (?)",
        [req.body.empid],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_pending_attendance_regularizations_for_manager", "POST", req.body, err.sqlMessage, null, companyName);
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
    setErrorLogs(apiType, "get_pending_attendance_regularizations_for_manager", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**setRegularizationByManager */
async function setRegularizationByManager(req, res) {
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
        "CALL `set_attendance_regularization` (?,?,?,?,?,?,?,?,?,?,?)",
        [
          req.body.empid,
          req.body.shiftid,
          req.body.fromdate,
          req.body.todate,
          req.body.logintime,
          req.body.logouttime,
          req.body.worktype,
          req.body.raisedby,
          req.body.approvercomments,
          req.body.actionby,
          req.body.status,
        ],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "set_attendance_regularization", "POST", req.body, err.sqlMessage, null, companyName);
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
    setErrorLogs(apiType, "set_attendance_regularization", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**getManagerWorkLocation */
async function getManagerWorkLocation(req, res) {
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
        "CALL `get_manager_work_location` (?)",
        [req.body.manager_id_value],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_manager_work_location", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0][0] });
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
    setErrorLogs(apiType, "get_manager_work_location", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**get Rotation Shift Sequences */
async function getRotationShiftSequences(req, res) {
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
        "CALL `get_rotation_shift_sequences` (?,?)",
        [req.body.manager_id_value, req.body.location_id_value],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_rotation_shift_sequences", "POST", req.body, err.sqlMessage, null, companyName);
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
    setErrorLogs(apiType, "get_rotation_shift_sequences", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**set Rotation Shift Sequence */
async function setRotationShiftSequence(req, res) {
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
        "CALL `set_rotation_shift_sequence` (?,?,?,?,?)",
        [
          req.body.id_value,
          req.body.location_id_value,
          req.body.sequence_name_value,
          JSON.stringify(req.body.shift_sequence_value),
          req.body.created_by_value,
        ],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "set_rotation_shift_sequence", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0][0] });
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
    setErrorLogs(apiType, "set_rotation_shift_sequence", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/** getLocationWiseEmployeesForManagers */
async function getLocationWiseEmployeesForManagers(req, res) {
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
        "CALL `get_location_wise_employees_for_managers` (?,?)",
        [req.body.rm_id, req.body.location_id],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_location_wise_employees_for_managers", "POST", req.body, err.sqlMessage, null, companyName);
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
    setErrorLogs(apiType, "get_location_wise_employees_for_managers", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

/** get_employees_for_rotation_shift_assignment */
async function getEmployeesForRotationShiftAssignment(req, res) {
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
        "CALL `get_employees_for_rotation_shift_assignment` (?,?)",
        [req.body.manager_employee_id, req.body.location_id_value],
        async function (err, result, fields) {
          if (err) {
            console.log("getLocationWiseEmployeesForManagers-err", err);
            setErrorLogs(
              apiType,
              "getLocationWiseEmployeesForManagers",
              "POST",
              req.body,
              err,
              null,
              companyName
            );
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
    setErrorLogs(
      apiType,
      "getLocationWiseEmployeesForManagers",
      "POST",
      req.body,
      e.message,
      null,
      companyName
    );
  }
}

/**set Employee Permission */
async function setEmployeePermission(req, res) {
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
        "CALL `set_employee_permission` (?,?,?,?,?,?,?,?)",
        [
          req.body.id,
          req.body.employee_id_value,
          req.body.usage_date_value,
          req.body.permission_duration_value,
          req.body.remarks_value,
          req.body.submission_status_value,
          req.body.applied_by_value,
          req.body.approved_by_value,
        ],
        async function (err, result, fields) {
          if (err) {
            setErrorLogs(
              apiType,
              "setEmployeePermission",
              "POST",
              req.body,
              err,
              null,
              companyName
            );

            res.send({ status: false });
          } else {
            if (result && result.length > 0 && result[0].length > 0) {
              res.send({ status: true, data: result[0][0] });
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
    setErrorLogs(
      apiType,
      "setEmployeePermission",
      "POST",
      req.body,
      e.message,
      null,
      companyName
    );
  }
}

/**get_permissions_for_approval */
async function getPermissionsForApproval(req, res) {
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
        "CALL `get_permissions_for_approval` (?)",
        [req.body.manager_id],
        async function (err, result, fields) {
          if (err) {
            console.log("getPermissionsForApproval-errorr--", err);
            setErrorLogs(
              apiType,
              "getPermissionsForApproval",
              "POST",
              req.body,
              err,
              null,
              companyName
            );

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
    setErrorLogs(
      apiType,
      "getPermissionsForApproval",
      "POST",
      req.body,
      e.message,
      null,
      companyName
    );
  }
}

/**get_permissions_history */
async function getPermissionsHistory(req, res) {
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
        "CALL `get_permissions_history` (?)",
        [req.body.manager_id],
        async function (err, result, fields) {
          if (err) {
            console.log("getPermissionsHistory-errorr--", err);
            setErrorLogs(
              apiType,
              "getPermissionsHistory",
              "POST",
              req.body,
              err,
              null,
              companyName
            );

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
    setErrorLogs(
      apiType,
      "getPermissionsHistory",
      "POST",
      req.body,
      e.message,
      null,
      companyName
    );
  }
}

/**get_employee_permissions */
async function getEmployeePermissions(req, res) {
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
        "CALL `get_employee_permissions` (?)",
        [req.body.employee_id],
        async function (err, result, fields) {
          if (err) {
            console.log("getEmployeePermissions-errorr--", err);
            setErrorLogs(
              apiType,
              "getEmployeePermissions",
              "POST",
              req.body,
              err,
              null,
              companyName
            );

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
    setErrorLogs(
      apiType,
      "getEmployeePermissions",
      "POST",
      req.body,
      e.message,
      null,
      companyName
    );
  }
}

/**get Locations For Reporting Manager */
async function getLocationsForReportingManager(req, res) {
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
        "CALL `get_locations_for_reporting_manager` (?)",
        [req.params.manager_employee_id],
        async function (err, result, fields) {
          if (err) {
            console.log("get_locations_for_reporting_manager-errorr--", err);
            setErrorLogs(
              apiType,
              "get_locations_for_reporting_manager",
              "GET",
              req.params,
              err,
              null,
              companyName
            );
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
    setErrorLogs(
      apiType,
      "get_locations_for_reporting_manager",
      "GET",
      req.params,
      e.message,
      null,
      companyName
    );
  }
}
/**set Employee Rotation Shift Mapping */
async function setEmployeeRotationShiftMapping(req, res) {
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
        "CALL `set_employee_rotation_shift_mapping` (?,?,?,?,?)",
        [
          req.body.crssm_id_value,
          req.body.employee_id_value,
          req.body.effective_date_value,
          req.body.start_shift_id_value,
          req.body.user_id_value,
        ],
        async function (err, result, fields) {
          if (err) {
            console.log("setEmployeeRotationShiftMapping-errorr--", err);
            setErrorLogs(
              apiType,
              "setEmployeeRotationShiftMapping",
              "POST",
              req.body,
              err,
              null,
              companyName
            );
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0][0] });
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
    setErrorLogs(
      apiType,
      "setEmployeeRotationShiftMapping",
      "POST",
      req.body,
      e.message,
      null,
      companyName
    );
  }
}
/* getEmployee Rotation Shift Mapping */
async function getAssignedEmployeeRotationShiftMapping(req, res) {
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
        "CALL `get_employee_rotation_shift_mapping` (?,?)",
        [req.body.location_id_value, req.body.manager_id_value],
        async function (err, result, fields) {
          if (err) {
            console.log(
              "getAssignedEmployeeRotationShiftMapping-errorr--",
              err
            );
            setErrorLogs(
              apiType,
              "getAssignedEmployeeRotationShiftMapping",
              "POST",
              req.body,
              err,
              null,
              companyName
            );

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
    setErrorLogs(
      apiType,
      "getEmployeeRotationShiftMapping",
      "POST",
      req.body,
      e.message,
      null,
      companyName
    );
  }
}

/**set Employee Rotation Shift ReMapping */
async function setEmployeeRotationShiftReMapping(req, res) {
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
        "CALL `set_employee_rotation_shift_remapping` (?,?,?,?,?)",
        [
          req.body.crssm_id_value,
          req.body.employee_id_value,
          req.body.user_id_value,
          req.body.start_shift_id_value,
          req.body.applicable_date_value,
        ],
        async function (err, result, fields) {
          if (err) {
            console.log("setEmployeeRotationShiftReMapping-errorr--", err);
            setErrorLogs(
              apiType,
              "setEmployeeRotationShiftReMapping",
              "POST",
              req.body,
              err,
              null,
              companyName
            );
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0][0] });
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
    setErrorLogs(
      apiType,
      "setEmployeeRotationShiftReMapping",
      "POST",
      req.body,
      e.message,
      null,
      companyName
    );
  }
}
/* getEmployee Rotation Shift ReMapping */
async function getEmployeeRotationShiftReMapping(req, res) {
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
        "CALL `get_employee_rotation_shift_reschedule` (?,?)",
        [req.body.location_id_value, req.body.manager_employee_id],
        async function (err, result, fields) {
          if (err) {
            setErrorLogs(
              apiType,
              "getEmployeeRotationShiftReMapping",
              "POST",
              req.body,
              err,
              null,
              companyName
            );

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
    setErrorLogs(
      apiType,
      "getEmployeeRotationShiftReMapping",
      "POST",
      req.body,
      e.message,
      null,
      companyName
    );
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
            let errorLogArray = [];
            errorLogArray.push("LMSAPI");
            errorLogArray.push("getdaystobedisabledfromdate");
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
    errorLogArray.push("getdaystobedisabledfromdate");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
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

// getEmployeesForReportsRoleAssignment

async function getEmployeesForReportsRoleAssignment(req, res) {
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
        "CALL `get_employees_for_reports_role_assignment` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            setErrorLogs(
              apiType,
              "getEmployeesForReportsRoleAssignment",
              "GET",
              {},
              " (" + err.errno + ") " + err.sqlMessage,
              null,
              companyName
            );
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
    await common.setErrorLogs(
      apiType,
      "getEmployeesForReportsRoleAssignment",
      "get",
      req.params,
      e.message,
      null,
      companyName,
      null
    );
    res.send({ status: false, Message: e.message });
  }
}

// setReportsUserLocationsMapping

async function setReportsUserLocationsMapping(req, res) {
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
        "CALL `set_reportsuser_locations_mapping` (?,?)",
        [req.body.employee_id, JSON.stringify(req.body.location_ids)],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_reportsuser_locations_mapping", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.send({ status: false, data: [], message: 'there is no response from api call' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_reportsuser_locations_mapping", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

// getReportsuserLocationsMapping

async function getReportsuserLocationsMapping(req, res) {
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
        "CALL `get_reportsuser_locations_mapping` (?)",
        [req.body.id],

        async function (err, result, fields) {
          if (err) {
            console.log("get_reportsuser_locations_mapping-err-", err);
            setErrorLogs(
              apiType,
              "getReportsuserLocationsMapping",
              "POST",
              req.body,
              err,
              null,
              companyName
            );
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
    setErrorLogs(
      apiType,
      "getReportsuserLocationsMapping",
      "POST",
      req.body,
      e.message,
      null,
      companyName
    );
  }
}

async function getReportsuserEmployeesList(req, res) {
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
        "CALL `get_reportsuser_employees_list` (?)",
        [req.body.remployee_id],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_reportsuser_employees_list", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.send({ status: false, data: [], message: 'there is no response from api call' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_reportsuser_employees_list", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

// getEmployeeLateAttendanceReportForReportsuser

async function getEmployeeLateAttendanceReportForReportsuser(req, res) {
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
        "CALL `get_employee_late_attendance_report_for_reportsuser` (?,?,?,?,?)",
        [
          req.body.rempid,
          req.body.employee_id,
          req.body.shift_id,
          req.body.from_date,
          req.body.to_date,
        ],
        async function (err, result, fields) {
          if (err) {
            console.log(
              "get_employee_late_attendance_report_for_reportsuser-err-r",
              err
            );
            let errorLogArray = [];
            errorLogArray.push("ATTENDANCEAPI");
            errorLogArray.push("getEmployeeLateAttendanceReportForReportsuser");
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
    errorLogArray.push("ATTENDANCEAPI");
    errorLogArray.push("getEmployeeLateAttendanceReportForReportsuser");
    errorLogArray.push("GET");
    errorLogArray.push("");
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

// get AttendanceMonthlyReportForReportsuser

async function getAttendanceMonthlyReportForReportsuser(req, res) {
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
        "CALL `get_attendance_monthly_report_for_reportsuser` (?,?,?)",
        [req.body.remployee_id, req.body.employee_id, req.body.calendar_date],
        // listOfConnections[companyName].query("CALL `get_location_wise_attendance_monthly_report` (?,?,?)", [req.body.manager_employee_id, req.body.employee_id, req.body.calendar_date],

        async function (err, result, fields) {
          if (err) {
            console.log(
              "get_attendance_monthly_report_for_reportsuser-err-",
              err
            );
            let errorLogArray = [];
            errorLogArray.push("ATTENDANCEAPI");
            errorLogArray.push("getAttendanceMonthlyReportForReportsuser");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body.id));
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
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("ATTENDANCEAPI");
    errorLogArray.push("getAttendanceMonthlyReportForReportsuser");
    errorLogArray.push("GET");
    errorLogArray.push("");
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getAttendanceSummaryReportForReportsuser(req, res) {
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
        "CALL `get_attendance_summary_report_for_reportsuser` (?,?,?,?)",
        [
          req.body.rempid,
          req.body.employee,
          req.body.fromdate,
          req.body.todate,
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("ATTENDANCEAPI");
            errorLogArray.push("getAttendanceSummaryReportForReportsuser");
            errorLogArray.push("GET");
            errorLogArray.push(req.params.manager_employee_id);
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false, message: "UnableToApprove" });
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
    errorLogArray.push("ATTENDANCEAPI");
    errorLogArray.push("getAttendanceSummaryReportForReportsuser");
    errorLogArray.push("GET");
    errorLogArray.push("");
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/*****---------------- */

/* getEmployee Rotation Shift ReMapping */
async function getEmployeesForRegularization(req, res) {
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
        "CALL `get_employees_for_regularization` (?,?,?)",
        [req.body.empid, req.body.roleid, req.body.location_id],
        async function (err, result, fields) {
          if (err) {
            console.log("get_employees_for_regularization-errorr--", err);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({
                status: true,
                data: result[0],
                week_off_option: result[1],
              });
            } else {
              res.send({ status: false, data: [], week_off_option: [] });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    setErrorLogs(
      apiType,
      "get_employees_for_regularization",
      "POST",
      req.body,
      e.message,
      null,
      req.body.companyName
    );
  }
}

/*** set Regularization Weekoffs */
async function setRegularizationWeekoffs(req, res) {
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
        "CALL `set_regularization_weekoffs` (?)",
        [JSON.stringify(req.body)],
        async function (err, result, fields) {
          if (err) {
            setErrorLogs(apiType, "setRegularizationWeekoffs", "POST", req.body, err, null, companyName);
            res.send({ status: false });
          } else {
            if (result && result[0][0].successstate == 1) {
              res.send({ status: true, data: result[0][0] });
            } else {
              res.send({ status: false, data: result[0][0] });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    setErrorLogs(apiType, "setRegularizationWeekoffs", "POST", req.body, e.message, null, companyName);
  }
}

/***get Employee Halfday Attendance Leave Details */
async function getEmployeeHalfdayAttendanceLeaveDetails(req, res) {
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
        "CALL `get_employee_halfday_attendance_leave_details` (?,?)",
        [req.body.employee_id, req.body.check_date],
        async function (err, result, fields) {
          if (err) {
            console.log(
              "getEmployeeHalfdayAttendanceLeaveDetails-errorr--",
              err
            );
            setErrorLogs(
              apiType,
              "getEmployeeHalfdayAttendanceLeaveDetails",
              "POST",
              req.body,
              err,
              null,
              companyName
            );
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
    setErrorLogs(
      apiType,
      "getEmployeeHalfdayAttendanceLeaveDetails",
      "POST",
      req.body,
      e.message,
      null,
      companyName
    );
  }
}

/* get half day Employees For Regularization */
async function getHalfdayEmployeesForRegularization(req, res) {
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
        // "CALL `get_employees_for_halfday_regularization` (?,?,?)",
        "CALL `get_employees_for_halfday_regularization_v2` (?,?,?)",
        [req.body.empid, req.body.roleid, req.body.location_id],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employees_for_halfday_regularization", "POST", req.body, err.sqlMessage, null, req.body.companyName);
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
    setErrorLogs(apiType, "get_employees_for_halfday_regularization", "POST", req.body, e.message, null, req.body.companyName);
  }
}

async function setemployeeattendanceregularizationForWeb(req, res) {
  let emailData = req.body;
  try {
    let dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let emails = await getAttendanceLevel1ApproverEmails(req.body.companyName,req.body.worktype)
    console.log("emails",emails.emails)
    console.log("emails_approver_name:",emails.approver_name)
    var listOfConnections = {};
    console.log("emails",emails)
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `set_employee_attendance_regularization_for_web_ml_dev` (?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
        [
          req.body.id,
          req.body.empid,
          parseInt(req.body.shiftid),
          req.body.fromdate,
          req.body.todate,
          req.body.logintime,
          req.body.logouttime,
          req.body.worktype,
          req.body.reason,
          parseInt(req.body.raisedby),
          req.body.approvercomments,
          req.body.actionby,
          req.body.status,
          req.body.halfday,
        ],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_employee_attendance_regularization_for_web", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result[0][0].validity_status == 0) {
              res.send({
                status: true,
                data: result[0][0],
                message: "duplicate",
              });
            } else if (result[0][0].validity_status == 2) {
              res.send({ status: true, data: result[0][0], message: "update" });
              if (
                // emailData.emails.rm_email != null ||
                // emailData.emails.rm_email != ""
                emails.emails?.length >0
              ) {
                editedAttendanceRequestEmail(emailData, companyName,emails);
              }
            } else if (result[0][0].validity_status == 4) {
              res.send({
                status: true,
                data: result[0][0],
                message: "duplicate",
              });
            }
            else {
              if (emailData.isBehalf == true) {
                res.send({ status: true, data: result[0][0], message: "save" });
                if (
                  emailData.emails.emp_email != null ||
                  emailData.emails.emp_email != ""
                    // emails.email.length >0
                ) {
                  attendanceRequestBehalfEmail(emailData, companyName);
                }
              } else {
                res.send({ status: true, data: result[0][0], message: "save" });
                if (
                  // emailData.emails.rm_email != null &&
                  // emailData.emails.rm_email != ""
                    emails.emails?.length >0
                ) {
                  attendanceRequestEmail(emailData, companyName,emails);
                }
              }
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
    setErrorLogs(apiType, "set_employee_attendance_regularization_for_web", "POST", e.message, null, null, companyName);
  }
}

/** */
async function setAttendanceRegularizationNew(req, res) {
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
      console.log("set_attendance_leave_regularization_v2", JSON.stringify(req.body.input_data))
      listOfConnections[companyName].query(
        // "CALL `set_attendance_regularization` (?)",
        "CALL `set_attendance_leave_regularization_v2` (?)",

        [JSON.stringify(req.body.input_data)],

        async function (err, result, fields) {
          if (err) {
            console.log("setAttendanceRegularizationNew-errorr--", err);
            setErrorLogs(
              apiType,
              "setAttendanceRegularizationNew",
              "POST",
              req.body,
              err,
              null,
              companyName
            );
            res.send({ status: false });
          } else {
            console.log("set_attendance_leave_regularization_v2", result);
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
    setErrorLogs(
      apiType,
      "setAttendanceRegularization",
      "POST",
      req.body,
      e.message,
      null,
      companyName
    );
  }
}

async function getFutureDatesShiftReports(req, res) {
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
        "CALL `get_employee_late_attendance_report` (?,?,?,?,?)",
        [
          req.body.manager_empid,
          req.body.employee_id,
          req.body.shift_id,
          req.body.from_date,
          req.body.to_date,
        ],
        async function (err, result, fields) {
          if (err) {
            console.log("get_employee_late_attendance_report-err", err);
            let errorLogArray = [];
            errorLogArray.push("ATTENDANCEAPI");
            errorLogArray.push("getFutureDatesShiftReports");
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
    errorLogArray.push("ATTENDANCEAPI");
    errorLogArray.push("getFutureDatesShiftReports");
    errorLogArray.push("GET");
    errorLogArray.push("");
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
async function getCurrentdayAttendanceSummaryReport(req, res) {
  try {
    let dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let employee_id = req.body.employeeId;
    let location_id = req.body.location;
    let manager_employee_id = req.body.managerId;
    let reports_user_id = req.body.reports_user_id;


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
        "CALL `get_currentday_attendance_summary_report` (?,?,?,?)",
        [location_id, manager_employee_id, reports_user_id, employee_id],
        async function (err, result, fields) {
          if (err) {
            res.send({ status: false });
            setErrorLogs(apiType, "get_currentday_attendance_summary_report", "POST", req.body, err.message, null, req.body.companyName);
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
    setErrorLogs(
      apiType,
      "get_currentday_attendance_summary_report",
      "POST",
      req.body,
      e.message,
      null,
      req.body.companyName
    );
  }
}

async function getCurrentdayAttendanceDetailsReport_old(req, res) {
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
        "CALL `get_currentday_attendance_details_report` (?)",
        [req.body.attendanceid],
        async function (err, result, fields) {
          if (err) {
            console.log("get_currentday_attendance_details_report", err);
            let errorLogArray = [];
            errorLogArray.push("ATTENDANCEAPI");
            errorLogArray.push("get_currentday_attendance_details_report");
            errorLogArray.push("GET");
            errorLogArray.push(req.body.attendanceid);
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false, message: "UnableToGet" });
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
    errorLogArray.push("ATTENDANCEAPI");
    errorLogArray.push("get_currentday_attendance_details_report");
    errorLogArray.push("GET");
    errorLogArray.push("");
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getCurrentdayAttendanceDetailsReport(req, res) {
  try {
    let dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let prefix = 'data:image/png;base64,';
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
        "CALL `get_currentday_attendance_details_report` (?)",
        [req.body.attendanceid],
        async function (err, result, fields) {
          if (err) {
            console.log("get_currentday_attendance_details_report", err);
            let errorLogArray = [];
            errorLogArray.push("ATTENDANCEAPI");
            errorLogArray.push("get_currentday_attendance_details_report");
            errorLogArray.push("GET");
            errorLogArray.push(req.body.attendanceid);
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false, message: "UnableToGet" });
          } else {
            if (result && result.length > 0) {
              /** Start: code changes done by pavan on 24-07-2025 to enhance with CRM punched images in attendance */
              if (!result || result.length === 0 || !result[0]?.length) {
                return res.send({ status: false, data: [] });
              }
              const rowData = result[0][0];
              if (!rowData?.details) {
                return res.send({ status: true, data: result[0] });
              }
              let details = [];
              try {
                details = JSON.parse(rowData.details);
              } catch {
                details = [];
              }

              if (!details?.length || !details[0]?.punchdetails?.length) {
                rowData.details = JSON.stringify(details);
                return res.send({ status: true, data: result[0] });
              }
              const punchDetails = details[0].punchdetails;
              let minCrmIn = null;
              let maxCrmOut = null;
              let minLiteIn = null;
              let maxLiteOut = null;
              /** */
              for (const record of punchDetails) {
                const category = record.category?.toLowerCase();
                const source = record.attendancesource?.toLowerCase();
                if (source === "lite") {
                  if (category === "in") {
                    if (!minLiteIn || record.attd_dtl_id < minLiteIn.attd_dtl_id) {
                      minLiteIn = record;
                    }
                  }
                  if (category === "out") {
                    if (!maxLiteOut || record.attd_dtl_id > maxLiteOut.attd_dtl_id) {
                      maxLiteOut = record;
                    }
                  }
                }
                else {
                  if (category === "in") {
                    if (!minCrmIn || record.attd_dtl_id < minCrmIn.attd_dtl_id) {
                      minCrmIn = record;
                    }
                  }
                  if (category === "out") {
                    if (!maxCrmOut || record.attd_dtl_id > maxCrmOut.attd_dtl_id) {
                      maxCrmOut = record;
                    }
                  }
                }
              }

              /**
               * CRM Punch IN
               *  */
              if (
                minCrmIn &&
                minCrmIn.punch_file_name &&
                minCrmIn.punch_file_path &&
                (!details[0].punchin_image ||
                  (minLiteIn && minCrmIn.attd_dtl_id < minLiteIn.attd_dtl_id))
              ) {
                const img = await crm.getCrmImageCapturedAsync(
                  {
                    filepath: minCrmIn.punch_file_path,
                    filename: minCrmIn.punch_file_name,
                  },
                  companyName
                );

                details[0].punchin_image = img?.image || null;
              }

              /**  CRM Punch OUT*/
              if (
                maxCrmOut &&
                maxCrmOut.punch_file_name &&
                maxCrmOut.punch_file_path &&
                (!details[0].punchout_image ||
                  (maxLiteOut && maxCrmOut.attd_dtl_id > maxLiteOut.attd_dtl_id))
              ) {
                const img = await crm.getCrmImageCapturedAsync(
                  {
                    filepath: maxCrmOut.punch_file_path,
                    filename: maxCrmOut.punch_file_name,
                  },
                  companyName
                );

                details[0].punchout_image = img?.image || null;
              }

              /**Lite App  S3 Bucket Stored Images */
              const allLite = punchDetails.some(
                (x) => x.attendancesource?.toLowerCase() === "lite"
              );

              if (allLite) {
                if (!details[0].punchin_image && minLiteIn) {
                  const s3Path =
                    minLiteIn.punch_file_path + minLiteIn.punch_file_name;
                  console.log("gg", details[0].punchin_loc, process.env.AWS_BUCKET_NAME)

                  const liteImage = await getBase64FromS3(
                    minLiteIn.punch_file_path.split("/")[0],
                    details[0].punchin_loc,
                  );

                  details[0].punchin_image = liteImage || null;
                }

                // Lite OUT fallback
                if (!details[0].punchout_image && maxLiteOut) {
                  const s3Path =
                    maxLiteOut.punch_file_path + maxLiteOut.punch_file_name;

                  const liteImageOut = await getBase64FromS3(
                    maxLiteOut.punch_file_path.split("/")[0],
                    details[0].punchout_loc,
                  );

                  details[0].punchout_image = liteImageOut || null;
                }
              }

              rowData.details = JSON.stringify(details);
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
    errorLogArray.push("ATTENDANCEAPI");
    errorLogArray.push("get_currentday_attendance_details_report");
    errorLogArray.push("GET");
    errorLogArray.push("");
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}



async function getEmployeslistByLocationId(req, res) {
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
        "CALL `get_employees_from_locations` (?)",
        [req.body.location_id],
        async function (err, result, fields) {
          if (err) {
            console.log("get_employees_from_locations-err", err);
            setErrorLogs(
              apiType,
              "get_employees_from_locations",
              "GET",
              req.body,
              err,
              null,
              companyName
            );
            res.send({ status: false, message: "UnableToRequest" });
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
    setErrorLogs(
      apiType,
      "get_employees_from_locations",
      "GET",
      req.body,
      e.message,
      null,
      companyName
    );
  }
}

/**getAttendanceOTReport */
async function getAttendanceOTReport(req, res) {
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
        "CALL `get_attendance_ot_report` (?,?,?)",
        [req.body.location, req.body.month, req.body.year],
        async function (err, result, fields) {
          if (err) {
            setErrorLogs(
              apiType,
              "get_attendance_ot_report",
              "GET",
              req.body,
              err,
              null,
              companyName
            );
            res.send({ status: false, message: "UnableToRequest" });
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
    setErrorLogs(
      apiType,
      "get_attendance_ot_report",
      "GET",
      req.body,
      e.message,
      null,
      companyName
    );
  }
}

/**
 * Adds the designation held at the end of the report period as the fourth value of each employee row,
 * the way get_attendance_detailed_monthly_report_v5 returns it. The first two rows are dates and day names.
 */
function addDesignationToMonthlyReport(pool, calendarDate, result, callback) {
  pool.query(
    `SELECT e.empid AS code, COALESCE(NULLIF(dm.display_name, ''), dm.designation) AS designation
     FROM employee e
     JOIN employee_designations ed ON ed.empid = e.id
     JOIN designationsmaster dm ON dm.id = ed.designationid
     WHERE ed.effectivestartdate <= LEAST(LAST_DAY(?), CURDATE())
       AND (ed.effectiveenddate IS NULL OR ed.effectiveenddate >= LEAST(LAST_DAY(?), CURDATE()))
     ORDER BY ed.effectivestartdate, ed.id`,
    [calendarDate, calendarDate],
    (err, rows) => {
      if (err) return callback(err);
      const designations = new Map(rows.map((r) => [String(r.code), r.designation]));
      result[0].slice(2).forEach((row) => {
        const values = JSON.parse(row.result);
        values.splice(3, 0, designations.get(String(values[1])) || '');
        row.result = JSON.stringify(values);
      });
      callback(null, result);
    }
  );
}

// getAttendanceDetailedMonthlyReport
async function getAttendanceDetailedMonthlyReport(req, res) {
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

      const pool = listOfConnections[companyName];
      const reportParams = [req.body.manager_id, req.body.employee_id, req.body.calendar_date, req.body.location_id];
      pool.query(
        "CALL `get_attendance_detailed_monthly_report_v5` (?,?,?,?)",
        reportParams,
        async function sendReport(err, result, fields) {
          if (err && err.errno === 1305 && err.sqlMessage.includes("_v5")) {
            // company databases created before v5 only have the original procedure, which has no designation
            pool.query("CALL `get_attendance_detailed_monthly_report` (?,?,?,?)", reportParams, (e, rows) =>
              e ? sendReport(e) : addDesignationToMonthlyReport(pool, req.body.calendar_date, rows, sendReport)
            );
          } else if (err) {
            console.log("get_attendance_detailed_monthly_report-err-", err);
            let errorLogArray = [];
            errorLogArray.push("ATTENDANCEAPI");
            errorLogArray.push("getAttendanceDetailedMonthlyReport");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body.id));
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
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("ATTENDANCEAPI");
    errorLogArray.push("getAttendanceDetailedMonthlyReport");
    errorLogArray.push("GET");
    errorLogArray.push("");
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**get_shifts_for_rotation_sequence */
async function getShiftsForRotationSequence(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
    let rotationId = req.params.rid;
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
        "CALL `get_shifts_for_rotation_sequence` (?)",
        [rotationId],
        async function (err, result, fields) {
          if (err) {
            console.log("get_shifts_for_rotation_sequence-err", err);
            setErrorLogs(
              apiType,
              "get_attendance_ot_report",
              "GET",
              req.params,
              err,
              null,
              companyName
            );
            res.send({ status: false, message: "UnableToRequest" });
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
    setErrorLogs(
      apiType,
      "get_attendance_ot_report",
      "GET",
      req.params,
      e.message,
      null,
      companyName
    );
  }
}

// getAttendanceDetailedSummaryReport

async function getAttendanceDetailedSummaryReport(req, res) {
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
        "CALL `get_attendance_detailed_summary_report` (?,?)",
        [req.body.empname, req.body.calenderDate],
        async function (err, result, fields) {
          if (err) {
            console.log("getAttendanceDetailedSummaryReport", err);
            let errorLogArray = [];
            errorLogArray.push("ATTENDANCEAPI");
            errorLogArray.push("getAttendanceDetailedSummaryReport");
            errorLogArray.push("GET");
            errorLogArray.push(req.body.attendanceid);
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false, message: "UnableToGet" });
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
    errorLogArray.push("ATTENDANCEAPI");
    errorLogArray.push("getAttendanceDetailedSummaryReport");
    errorLogArray.push("GET");
    errorLogArray.push("");
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

// get LocationWiseDetailedAttendanceMonthlyReport

async function getLocationWiseDetailedAttendanceMonthlyReport(req, res) {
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
        "CALL `get_location_wise_detailed_attendance_monthly_report_v3` (?,?,?,?)",
        [
          req.body.manager_employee_id,
          req.body.location_id,
          req.body.employee_id,
          req.body.calendar_date,
        ],

        async function (err, result, fields) {
          if (err) {
            console.log("get_attendance_detailed_monthly_report-err-", err);
            let errorLogArray = [];
            errorLogArray.push("ATTENDANCEAPI");
            errorLogArray.push(
              "getLocationWiseDetailedAttendanceMonthlyReport"
            );
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body.id));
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
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("ATTENDANCEAPI");
    errorLogArray.push("getLocationWiseDetailedAttendanceMonthlyReport");
    errorLogArray.push("GET");
    errorLogArray.push("");
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

// get AttendanceDetailedMonthlyReportForReportsuser

async function getAttendanceDetailedMonthlyReportForReportsuser(req, res) {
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
        "CALL `get_attendance_detailed_monthly_report_for_reportsuser` (?,?,?)",
        [req.body.remployee_id, req.body.employee_id, req.body.calendar_date],

        async function (err, result, fields) {
          if (err) {
            console.log(
              "get_attendance_detailed_monthly_report_for_reportsuser-err-",
              err
            );
            let errorLogArray = [];
            errorLogArray.push("ATTENDANCEAPI");
            errorLogArray.push(
              "get_attendance_detailed_monthly_report_for_reportsuser"
            );
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body.id));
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
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("ATTENDANCEAPI");
    errorLogArray.push(
      "get_attendance_detailed_monthly_report_for_reportsuser"
    );
    errorLogArray.push("GET");
    errorLogArray.push("");
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**getMissedOutPunchesReport  */
async function getMissedOutPunchesReport(req, res) {
  try {
    let dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let location_id = req.body.location_id == undefined || '' ? null : req.body.location_id;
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
        "CALL `get_missed_out_punches_report` (?,?,?,?)",
        [req.body.remployee_id, req.body.employee_id, req.body.calendar_date, location_id],

        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: procedure_error });
            setErrorLogs(apiType, "get_missed_out_punches_report", "POST", req.body, err.sqlMessage, null, companyName);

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
      res.send({ status: false, Message: dbError });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_missed_out_punches_report", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: catch_error });

  }
}

async function getMissedOutPunchesReportforHR(req, res) {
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
        "CALL `get_missed_out_punches_by_location_report` (?,?,?)",
        [req.body.location_id, req.body.employee_id, req.body.calendar_date],

        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: procedure_error });
            setErrorLogs(apiType, "get_missed_out_punches_by_location_report", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.status(200).send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, data: [], message: no_data });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: dbError });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_payroll_sections", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getEmployeesForDiscrepanciesRegularization(req, res) {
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
        "CALL `get_employees_for_discrepancies_regularization_v4` (?,?,?)",
        [req.body.empid, req.body.roleid, req.body.location_id],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: procedure_error });
            setErrorLogs(apiType, "get_employees_for_discrepancies_regularization", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.status(200).send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: no_data });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: dbError });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_employees_for_discrepancies_regularization", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

/** */

// async function setDiscrepanciesAttendanceRegularization(req, res) {
//   try {
//     const decryptedData = await common.decryptData(req.body.encryptedData);
//     const params = [JSON.stringify(decryptedData.input_data)];
//     const result = await common.executeStoredProcedure(decryptedData, "set_discrepancies_attendance_regularization", params, "POST");

//     if (result && result.length > 0) {
//       return res.status(200).send({ status: true, data: result[0], message: save_success });
//     }
//     return res.status(200).send({ status: false, message: no_response });

//   } catch (error) {
//     return res.status(500).send({ status: false, message: catch_error });
//   }
// }

async function setDiscrepanciesAttendanceRegularization(req, res) {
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
      console.log("set_discrepancies_attendance_regularization_v2", JSON.stringify(req.body.input_data))
      listOfConnections[companyName].query(
        //  "CALL `set_discrepancies_attendance_regularization` (?)",
        "CALL `set_discrepancies_attendance_regularization_v2` (?)",
        [JSON.stringify(req.body.input_data)],

        async function (err, result, fields) {

          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_discrepancies_attendance_regularization", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            console.log("set_discrepancies_attendance_regularization_v2 result", result)
            if (result && result.length > 0) {
              console.log("set_discrepancies_attendance_regularization_v2 result", result)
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
    setErrorLogs(apiType, "set_discrepancies_attendance_regularization", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/** */
// async function getExtradaysAndPenaltiesReport(req, res) {
//   try {
//     let manager_id = req.body.manager_id;
//     let emp_id = req.body.emp_id;
//     let month = req.body.month;
//     let year = req.body.year;
//     let flag = req.body.type;
//     let dbName = await getDatebaseName(req.body.companyName);
//     let companyName = req.body.companyName;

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
//         "CALL `get_extradays_and_penalties_report` (?,?,?,?,?)",[manager_id,emp_id,month,year,flag],

//         async function (err, result, fields) {
//           if (err) {
//             res.send({ code: 500, status: false, message:'API call failed' });
//             setErrorLogs( apiType,"get_extradays_and_penalties_report","POST",req.body,err.sqlMessage,null,companyName);
//           } else {
//             if (result && result[0].length > 0) {
//               res.send({ status: true, data: result[0] });
//             } else {
//               res.status(200).send({ status: false , message: 'No data found' });
//             }
//           }
//         }
//       );
//     } else {
//       res.send({ status: false, Message: "Database Name is missed" });
//     }
//   } catch (e) {
//     let companyName = req.body.companyName;
//     setErrorLogs( apiType,"get_extradays_and_penalties_report","POST",req.body,e.message,null,companyName);
//     return res.status(500).send({ status: false, message: 'Internal server catch error' });
//   }
// }

async function getExtradaysAndPenaltiesReport(req, res) {

  try {
    const decryptedData = await common.decryptData(req.body.encryptedData);
    let empid = decryptedData.emp_id == '' ? null : decryptedData.emp_id;
    const params = [decryptedData.manager_id, empid, decryptedData.month, decryptedData.year, decryptedData.type, decryptedData.location_id];
    const result = await common.executeStoredProcedure(decryptedData, "get_extradays_and_penalties_report", params, "GET");
    if (result && result[0].length > 0) {
      return res.status(200).send({ status: true, data: result[0] });
    }
    return res.status(200).send({ status: true, message: no_data, data: [] });

  } catch (error) {
    return res.status(500).send({ status: false, message: catch_error });
  }
}
async function getExtradaysandPenaltiesReportAdmin(req, res) {

  try {
    const decryptedData = await common.decryptData(req.body.encryptedData);
    let empid = decryptedData.emp_id == '' ? null : decryptedData.emp_id;
    const params = [decryptedData.manager_id, empid, decryptedData.month, decryptedData.year, decryptedData.type, decryptedData.location_id];
    console.log("response", params)
    const result = await common.executeStoredProcedure(decryptedData, "get_extradays_and_penalties_report_superadmin", params, "GET");
    if (result && result[0].length > 0) {
      console.log("res", result)
      return res.status(200).send({ status: true, data: result[0] });
    }
    return res.status(200).send({ status: true, message: no_data, data: [] });

  } catch (error) {
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getAdminLateAttendanceReport(req, res) {
  let companyName = req.body.companyName || '';
  try {
    let params = {
      manager_employee_id: req.body.manager_employee_id,
      location_id: req.body.location_id,
      employee_id: req.body.employee_id,
      from_date: req.body.from_date,
      to_date: req.body.to_date,
    }
    let results = await common.execProcedureOnDb('get_location_wise_late_attendance_report', params, companyName, 'GET');

    if (results.err)
      res.send({ status: false, message: results.err });
    else if (results.result) {
      res.send({ data: results.result, status: true });
    }
  }
  catch (e) {
    await common.setErrorLogs(apiType, 'getAdminLateAttendanceReport', 'post', req.body, e.message, null, companyName, null);
    res.send({ status: false, Message: e.message });
  }
}


async function setEmployeeWebAttendanceInOut(req, res) {

  let companyName = req.body.companyName || '';
  let img_res = null;
  let params = null;
  try {
    if (req.body.web_punch_enabled && req.body.web_punch_enabled == 2) {
      if (req.body.image && req.body.image.length && req.body.file_name && req.body.file_name.toString().length && req.body.file_path_id) {
        let img_params = { filename: req.body.file_name, filepath: req.body.file_path, companyName: companyName };
        img_res = await setPunchImage(req.body.image, img_params);
        if (!img_res || img_res.status == false) {
          res.send({ status: false, message: 'The system was unable to save the image. Please try again or contact admin.' });
          return;
        }
      }
      else {
        res.send({ status: false, message: 'Image is mandatory, Please check once' });
        return;
      }
    }

    params = {
      employee_id: req.body.employee_id || null,
      attendance_date: req.body.attendance_date || null,
      datetime_value: req.body.datetime_value || null,
      in_or_out: req.body.in_or_out || null,
      web_punch_enabled: req.body.web_punch_enabled || null,
      file_name: req.body.file_name || null,
      file_path_id: req.body.file_path_id || null,
      notes: req.body.notes || null,
    }
    let results = await common.execProcedureOnDb('set_employee_web_attendance', params, companyName, 'GET');
    if (results.err)
      res.send({ status: false, message: results.err });
    else if (results.result) {
      res.send({ data: results.result, img_res: img_res, status: true });
    }
  }
  catch (e) {
    await common.setErrorLogs(apiType, 'setEmployeeWebAttendanceInOut', 'post', params, e.message, null, companyName, null);
    res.send({ status: false, Message: e.message });
  }
}


async function getEmployeeExtraWorkHourRequests(req, res) {
  try {
    var employee_id_value = req.params.employee_id_value;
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
        "CALL `get_employee_extra_work_hour_requests` (?)", [employee_id_value], async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employee_extra_work_hour_requests", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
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
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_employee_extra_work_hour_requests", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function setemployeeExtraWorkHoursRequest(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [
      value.id_value,
      value.employee_id_value,
      value.work_date_value,
      value.work_duration_value,
      value.request_status_value,
      value.action_by_value,
    ];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'set_employee_extra_work_hours_request(?,?,?,?,?,?)',
      parameters,
      procedureName: 'set_employee_extra_work_hours_request',
      methodType: 'POST',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "set_employee_extra_work_hours_request", "POST", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }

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
    if (methodType == 'POST') {
      setErrorLogs(apiType, procedureName, methodType, req.body, error.message, null, companyName);
    } else {
      setErrorLogs(apiType, procedureName, methodType, req.params, error.message, null, companyName);
    }

    res.status(500).send({ status: false, message: catch_error });
    return { success: false };
  }
}

async function getEmployeeExtraHourRequestsForApproval(req, res) {
  try {
    const companyName = req.params.companyName;
    const value = req.params;
    const parameters = [value.rmid];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_employee_extra_hour_requests_for_approval(?)',
      parameters,
      procedureName: 'get_employee_extra_hour_requests_for_approval',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "get_employee_extra_hour_requests_for_approval", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }

}

async function setApproveExtraHourRequest(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [value.id_value, value.action_by, value.status_value, value.reason_value,];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'set_approve_extra_hour_request(?,?,?,?)',
      parameters,
      procedureName: 'set_approve_extra_hour_request',
      methodType: 'POST',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "set_approve_extra_hour_request", "POST", req.body, e.message, null, req.body.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }

}

async function getEmployeeHourRequestsHistory(req, res) {
  try {
    const companyName = req.params.companyName;
    const value = req.params;
    const parameters = [value.rmid];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_employee_hour_requests_history(?)',
      parameters,
      procedureName: 'get_employee_hour_requests_history',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "get_employee_hour_requests_history", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }

}

async function setApproveExtraHourRequest(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [value.id_value, value.action_by, value.status_value, value.reason_value,];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'set_approve_extra_hour_request(?,?,?,?)',
      parameters,
      procedureName: 'set_approve_extra_hour_request',
      methodType: 'POST',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "set_approve_extra_hour_request", "POST", req.body, e.message, null, req.body.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }

}

async function setUploadPassiveUsersThroughExcel(req, res) {
  try {
    const companyName = req.body.companyName;
    const parameters = [JSON.stringify(req.body)];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'set_upload_passive_users_through_excel(?)',
      parameters,
      procedureName: 'set_upload_passive_users_through_excel',
      methodType: 'POST',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }
  } catch (e) {
    setErrorLogs(apiType, "set_upload_passive_users_through_excel", "POST", JSON.stringify(req.body), e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }




}

async function getEmployeeDailyPunchReport(req, res) {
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
        "CALL `get_employee_daily_punch_report` (?,?,?)",
        [req.body.emp_id_value, req.body.from_date, req.body.to_date],

        async function (err, result, fields) {
          if (err && err.errno === 1064 && /near 'NULL' at line 1$/.test(err.sqlMessage)) {
            // the procedure has no punch columns to build: no shift assigned on the from date
            res.send({ status: false, data: [] });
          } else if (err) {
            console.log("get_employee_daily_punch_report-err-", err);
            let errorLogArray = [];
            errorLogArray.push("ATTENDANCEAPI");
            errorLogArray.push("get_employee_daily_punch_report");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body.id));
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
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("ATTENDANCEAPI");
    errorLogArray.push("get_employee_daily_punch_report");
    errorLogArray.push("GET");
    errorLogArray.push("");
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}


async function getPunchMissesReport(req, res) {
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
        "CALL `get_punch_misses_report` (?,?,?,?,?)",
        [req.body.manager_id_value, req.body.shiftid, req.body.location, req.body.from_date, req.body.to_date],

        async function (err, result, fields) {
          if (err) {
            console.log("get_punch_misses_report-err-", err);
            let errorLogArray = [];
            errorLogArray.push("ATTENDANCEAPI");
            errorLogArray.push("get_punch_misses_report");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body.id));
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
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("ATTENDANCEAPI");
    errorLogArray.push("get_punch_misses_report");
    errorLogArray.push("GET");
    errorLogArray.push("");
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
async function getDailyPunchReport(req, res) {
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
        "CALL `get_daily_punch_report` (?,?,?,?)",
        [req.body.manager_id_value, req.body.shiftid, req.body.location, req.body.calender_date],

        async function (err, result, fields) {
          if (err) {
            console.log("get_daily_punch_report-err-", err);
            let errorLogArray = [];
            errorLogArray.push("ATTENDANCEAPI");
            errorLogArray.push("getDailyPunchReport");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body.id));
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
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("ATTENDANCEAPI");
    errorLogArray.push("getDailyPunchReport");
    errorLogArray.push("GET");
    errorLogArray.push("");
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getEmpAttendanceDetails(req, res) {
  let companyName = req.params.companyName || '';
  try {

    let params = {
      empid: req.params.empid,
      date_selected: req.params.date_selected,
    }
    let results = await common.execProcedureOnDb('get_emp_attendance_details', params, companyName, 'GET');

    if (results.err)
      res.send({ status: false, message: results.err });
    else if (results.result) {
      let attd_details = (results.result[0] && results.result[0].attendance_details) ? JSON.parse(results.result[0].attendance_details) : null;
      if (attd_details && attd_details.length) {
        for (let c = 0; c < attd_details.length; c++) {
          attd_details[c].image = null;
          if (attd_details[c].punch_file_name && attd_details[c].punch_file_path) {
            let file_params = {
              filepath: attd_details[c].punch_file_path,
              filename: attd_details[c].punch_file_name
            }
            let image_data = await crm.getCrmImageCapturedAsync(file_params, companyName);
            attd_details[c].image = (image_data && image_data.image) ? image_data.image : null;

          }
        }
      }

      res.send({ data: results.result, attd_details: attd_details, status: true });
    }
  }
  catch (e) {
    await common.setErrorLogs(apiType, 'getEmpAttendanceDetails', 'get', req.params, e.message, null, companyName, null);
    res.send({ status: false, Message: e.message });

  }

}


async function setPunchImage(image, params) {
  let companyName = params.companyName || '';
  return new Promise(async (resolve, reject) => {
    try {
      if (!image) {
        reject({ status: false, message: "No bill image provided" });
      }

      let arr = image.split(',');
      let mimeMatch = arr[0].match(/:(.*?);/);
      let buffer = Buffer.from(arr[1], "base64");

      let file = {
        name: params.filename,
        data: buffer,
        size: buffer.length,
        encoding: "7bit",
        tempFilePath: "",
        truncated: false,
        mimetype: mimeMatch ? mimeMatch[1] : "application/octet-stream",
        md5: crypto.createHash('md5').update(buffer).digest("hex"),
        mv: function (destPath) {
          return new Promise((resolve, reject) => {
            fs.writeFile(destPath, buffer, (err) => {
              if (err) resolve({ status: false, message: "Upload Failed", error: err });
              else resolve();
            });
          });
        }
      };

      let folderName = params.filepath;
      if (!folderName) {
        resolve({ status: false, message: "File path is missing" });
      }

      // Handle local file storage (Non-production)
      if (con_params.tag !== 'production') {
        if (!fs.existsSync(folderName)) {
          fs.mkdirSync(folderName, { recursive: true });
        }

        let filePath = path.resolve(__dirname, folderName, file.name);
        try {
          await file.mv(filePath);
          resolve({ status: true, message: "Image Uploaded Successfully" });
        } catch (error) {
          common.setErrorLogs(apiType, 'setPunchImage', 'POST', params, error, null, companyName, null);
          resolve({ status: false, message: "Upload Failed" });
        }
      }

      // Handle AWS S3 file upload (Production)
      if (con_params.tag === 'production') {
        let bkt_params = { Bucket: folderName, Key: file.name, Body: buffer };
        s3.upload(bkt_params, function (error, data) {
          if (error) {
            common.setErrorLogs(apiType, 'setPunchImage', 'POST', params, error, null, companyName, null);
            resolve({ status: false, message: "Upload Failed" });
          }
          resolve({ status: true, message: "Image Uploaded Successfully" });
        });
      }
    }
    catch (err) {
      common.setErrorLogs(apiType, 'setPunchImage', 'POST', params, err, null, companyName, null);
      resolve({ status: false, message: err.message });
    }
  });
}
/***
 * getActiveLeavesForDetailedReport
 */
async function getActiveLeavesForDetailedReport(req, res) {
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
        "CALL `get_active_leaves_for_detailed_report`()",
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_active_leaves_for_detailed_report", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.send({ status: false, data: 'Data not found' });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_active_leaves_for_detailed_report", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}



async function getBase64FromS3(bucket, path) {
  const s3CLients = new S3Client({
    region: "ap-south-1",
    credentials: {
      accessKeyId: aws_keys.accessKeyId,
      secretAccessKey: aws_keys.secretAccessKey
    }
  });

  try {
    const command = new GetObjectCommand({
      Bucket: bucket,
      Key: path
    });

    const response = await s3CLients.send(command);
    // console.log("re",response)

    // convert stream to buffer
    const chunks = [];
    for await (const chunk of response.Body) {
      chunks.push(chunk);
    }

    const buffer = Buffer.concat(chunks);
    const base64 = buffer.toString("base64");

    // full base64 image string
    const base64Image = `${base64}`;
    return base64Image

  } catch (err) {
    console.error("S3 Error:", err);
    return null
  }
}

/** */
async function getActiveEmployeesByLocation(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
    const locationId = !req.params.location_id || req.params.location_id === '0' || req.params.location_id === 'null' ? null : req.params.location_id;
    // console.log("req.params.location_id",req.params.location_id == 0 || 'null' || null ?null:req.params.location_id)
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
        "CALL `get_active_employees_by_location`(?,?)",
        [req.params.manager_id, locationId],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_active_employees_by_location", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.send({ status: false, data: 'Data not found' });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_active_employees_by_location", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}
async function getRmTeamWorklocations(req, res) {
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
        "CALL `get_rm_team_worklocations`(?)",
        [req.params.manager_id],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_rm_team_worklocations", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.send({ status: false, data: 'Data not found' });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_rm_team_worklocations", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}
async function getSourceWiseEmployeesCounts(req, res) {
  try {

    const companyName = req.body.companyName;

    const params = {
      p_managers: req.body.managers,
      p_locations: req.body.locations,
      start_date: req.body.start_date,
      end_date: req.body.end_date,
      is_summary: Number(req.body.is_summary),
      column_type: req.body.column_type,
      date_selected: req.body.date_selected
    };

    const results = await common.execProcedureOnDb(
      'get_source_wise_employees_counts_on_selected_dates',
      params,
      companyName,
      'POST',
      res
    );

    return res.send(results);

  } catch (error) {

    return res.status(500).send({
      status: false,
      error: error
    });

  }
}
/**getAttendanceRegularizationHistory for Manager & HR Manager  */
async function getAttendanceRegularizationHistory(req, res) {
  try {

    const companyName = req.body.companyName;

    const params = {
      employee_id: req.body.empid,
      role_id: req.body.roleid,
      location: req.body.location,
      fromDate: req.body.fromdate,
      toDate: req.body.todate,
    };
    console.log("params", params)
    const results = await common.execProcedureOnDb(
      'get_regularized_records',
      params,
      companyName,
      'POST',
      res
    );
    console.log("results", results)
    return res.send(results);

  } catch (error) {

    return res.status(500).send({
      status: false,
      error: error
    });

  }
}

/** */
async function getLocationWiseProductiveHoursAttendanceMonthlyReport(req, res) {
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
        "CALL `get_location_wise_productive_hours_monthly_report_v3` (?,?,?,?)",
        [
          req.body.manager_employee_id,
          req.body.location_id,
          req.body.employee_id,
          req.body.calendar_date,
        ],

        async function (err, result, fields) {
          if (err) {
            console.log("get_location_wise_productive_hours_monthly_report-err-", err);
            let errorLogArray = [];
            errorLogArray.push("ATTENDANCEAPI");
            errorLogArray.push(
              "get_location_wise_productive_hours_monthly_report"
            );
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body.id));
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
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("ATTENDANCEAPI");
    errorLogArray.push("get_location_wise_productive_hours_monthly_report");
    errorLogArray.push("GET");
    errorLogArray.push("");
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}


/**getAttendanceApprovalHistoryAdmin  */
async function getAttendanceApprovalHistoryAdmin(req, res) {
  console.log("test",req.body)
  try {
    let dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let location_id = req.body.location_id == undefined || '' ? null : req.body.location_id;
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
        "CALL `get_attendance_regularizations_history_for_admin_ml` (?,?,?,?)",
        [req.body.remployee_id, req.body.employee_id, req.body.calendar_date, location_id],

        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: procedure_error });
            setErrorLogs(apiType, "get_attendance_regularizations_history_for_admin_dev1", "POST", req.body, err.sqlMessage, null, companyName);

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
      res.send({ status: false, Message: dbError });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_missed_out_punches_report", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: catch_error });

  }
}