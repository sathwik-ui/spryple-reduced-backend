const bodyParser = require("body-parser");
const express = require("express");
const fileUpload = require("express-fileupload");
// const helmet = require('helmet');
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
const apiType = "ADMINAPI";

/*Get Role Master*
 **@paramater department_id */
app.post("/api/getRolesByDepartment", function (req, res) {
  try {
    con.query(
      "CALL `getrolemaster_by_dept` (?)",
      [req.body.department_id],
      function (err, result, fields) {
        if (result.length > 0) {
          res.send({ data: result[0], status: true });
        } else {
          res.send({ status: false, data: [] });
        }
      }
    );
  } catch (e) {
    console.log("getrolemaster :", e);
  }
});

module.exports = {
  getstatuslist: getstatuslist,
  setDesignation: setDesignation,
  putDesignation: putDesignation,
  putDepartments: putDepartments,
  setDepartment: setDepartment,
  updateStatus: updateStatus,
  designationStatus: designationStatus,
  getactiveWorkLocation: getactiveWorkLocation,
  setHolidays: setHolidays,
  getHolidysFilter: getHolidysFilter,
  deleteHoliday: deleteHoliday,
  putHolidays: putHolidays,
  putCompanyInformation: putCompanyInformation,
  setCompanyInformation: setCompanyInformation,
  getStates: getStates,
  getCities: getCities,

  getWorkLocation: getWorkLocation,
  updateStatusall: updateStatusall,
  setWorkLocation: setWorkLocation,
  getIntegrationEmpidsLookup: getIntegrationEmpidsLookup,
  setIntegrationEmpidsLookup: setIntegrationEmpidsLookup,
  getAttendenceMessages: getAttendenceMessages,
  setAttendenceMessages: setAttendenceMessages,
  getActiveShiftIds: getActiveShiftIds,
  updateShiftStatus: updateShiftStatus,
  getAllShifts: getAllShifts,
  setShiftMaster: setShiftMaster,
  getShiftsDetailsById: getShiftsDetailsById,
  getEMSMessages: getEMSMessages,
  setEMSMessages: setEMSMessages,
  getModulesWithScreens: getModulesWithScreens,
  getScreenWithFunctionalities: getScreenWithFunctionalities,
  getRoleScreenfunctionalitiesByRoleId: getRoleScreenfunctionalitiesByRoleId,
  getrolemaster: getrolemaster,
  getscreensmaster: getscreensmaster,
  getfunctionalitiesmaster: getfunctionalitiesmaster,
  getscreenfunctionalitiesmaster: getscreenfunctionalitiesmaster,
  setRoleAccess: setRoleAccess,
  setRoleMaster: setRoleMaster,
  getReportingManager: getReportingManager,
  getrolescreenfunctionalities: getrolescreenfunctionalities,
  setHolidaysMaster: setHolidaysMaster,
  errorLogs: errorLogs,
  getActiveProgramsMaster: getActiveProgramsMaster,
  getActiveProgramTypes: getActiveProgramTypes,
  getActiveBranchCities: getActiveBranchCities,
  getShiftsForChangeByEmpID: getShiftsForChangeByEmpID,
  getEmsPolicies: getEmsPolicies,
  getExitManagementMessages: getExitManagementMessages,
  setExitMessages: setExitMessages,
  getActiveShiftValuesForPolicies: getActiveShiftValuesForPolicies,
  getLeavesForDeductionConfiguration: getLeavesForDeductionConfiguration,
  setEmsRuleValues: setEmsRuleValues,
  setCompanyClient: setCompanyClient,
  getCompanyClients: getCompanyClients,
  getbiometricdata: getbiometricdata,
  getLeavesForDeductionConfigurationforRegularization:
    getLeavesForDeductionConfigurationforRegularization,
  setVariableDaConfiguration: setVariableDaConfiguration,
  getVariableDAConfiguration: getVariableDAConfiguration,
  getactiveWorkLocationForGeneralManager:
    getactiveWorkLocationForGeneralManager,
  getActiveModules: getActiveModules,
  getReportsuserLocationMappingStatus: getReportsuserLocationMappingStatus,
  getEmployeeListBasedonlocationIdandDepartmentId:
    getEmployeeListBasedonlocationIdandDepartmentId,
  getEmployeeLoginDataById: getEmployeeLoginDataById,
  setDepartDesignMapping: setDepartDesignMapping,
  getDepartDesigMapping: getDepartDesigMapping,
  getMappingstatuslists: getMappingstatuslists,
  setNewDesignationMapping: setNewDesignationMapping,
  getLeaveCycleYear: getLeaveCycleYear,
  getEmsPoliciesNew: getEmsPoliciesNew,
  setAttendanceExtraDaysSlab, setAttendanceExtraDaysSlab,
  getAttendanceExtraDaysSlabDetails: getAttendanceExtraDaysSlabDetails,
  getPenaltiesDesignationsMapping: getPenaltiesDesignationsMapping,
  setPenaltiesDesignationsMapping: setPenaltiesDesignationsMapping,
  setOrganizationLeavePolicy: setOrganizationLeavePolicy,
  getCompanyLeavePolicies: getCompanyLeavePolicies,
  getOrganizationLeavePolicies: getOrganizationLeavePolicies,
  getCompanyDesignations: getCompanyDesignations,
  setDesignationLeavePolicyMapping: setDesignationLeavePolicyMapping,
  setchangeCompanyLeavePolicy: setchangeCompanyLeavePolicy,
  toggleLeavePolicy: toggleLeavePolicy,
  getShiftTypes: getShiftTypes,
  getDepartmentSections: getDepartmentSections,
  setDepartmentSection: setDepartmentSection,
  setMlevelConfigurations: setMlevelConfigurations,
  getMlevelConfigurations: getMlevelConfigurations,
  getActiveLeaveTypesForMlevel: getActiveLeaveTypesForMlevel,
  getMlevelApprovers: getMlevelApprovers,
  getEmployeesforMlevel: getEmployeesforMlevel,
  setLeaveApprovalLevel: setLeaveApprovalLevel,
  getLeaveApprovalLevels: getLeaveApprovalLevels,
  getAttendanceApprovalLevels: getAttendanceApprovalLevels,
  revertToOneLevelLeaveApproval: revertToOneLevelLeaveApproval,
  setAttendanceApprovalConfig: setAttendanceApprovalConfig

};

async function getstatuslist(req, res) {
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
        "CALL `get_status_list` (null)",
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getstatuslist");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false, data: [] });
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("getstatuslist");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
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

/*set Designation*/
async function setDesignation(req, res) {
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
      infoDesignationMaster.designation = req.body.designationName;
      infoDesignationMaster.status = 1;
      infoDesignationMaster.created_by = req.body.created_by;
      infoDesignationMaster.created_on = req.body.created_on;
      infoDesignationMaster.updated_on = null;
      infoDesignationMaster.updated_by = null;
      listOfConnections[companyName].query(
        "CALL `setmastertable` (?,?,?)",
        ["designationsmaster", dbName, JSON.stringify(infoDesignationMaster)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("setDesignation");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({
              status: false,
              message: "Unable to insert designation",
            });
          } else {
            res.send({
              status: true,
              message: "Designation added successfully",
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("setDesignation");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/*set Designation*/
async function putDesignation(req, res) {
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
      infoDesignationMaster.designation = req.body.name;
      infoDesignationMaster.display_name = req.body.displayName;
      infoDesignationMaster.status = req.body.status;
      infoDesignationMaster.created_on = req.body.created_on;
      infoDesignationMaster.created_by = req.body.created_by;
      infoDesignationMaster.updated_on = req.body.updated_on;
      infoDesignationMaster.updated_by = req.body.updated_by;
      listOfConnections[companyName].query(
        "CALL `updatemastertable` (?,?,?,?)",
        [
          "designationsmaster",
          "id",
          req.body.id,
          JSON.stringify(infoDesignationMaster),
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("putDesignation");
            errorLogArray.push("PUT");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({
              status: false,
              message: "Unable to update designation",
            });
          } else {
            res.send({
              status: true,
              message: "Designation updated successfully",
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("putDesignation");
    errorLogArray.push("PUT");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/*Set Departments*/
async function putDepartments(req, res) {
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
      let info = {};
      info.id = req.body.id;
      info.deptname = req.body.name;
      info.depthead = null;
      info.headcount = 0;
      info.status = req.body.status;
      info.created_on = req.body.created_on;
      info.created_by = req.body.created_by;
      info.updated_on = req.body.updated_on;
      info.updated_by = req.body.updated_by;
      listOfConnections[companyName].query(
        "CALL `updatemastertable` (?,?,?,?)",
        ["departmentsmaster", "id", req.body.id, JSON.stringify(info)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("putDepartments");
            errorLogArray.push("PUT");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({
              status: false,
              message: "Unable to update departments",
            });
          } else {
            res.send({
              status: true,
              message: "Department updated successfully",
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("putDepartments");
    errorLogArray.push("PUT");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/*set Department*/
async function setDepartment(req, res) {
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
      let info = {};
      // info.DeptId=20,
      info.deptname = req.body.departmentName;
      info.depthead = null;
      info.headcount = null;
      info.status = 1;
      info.created_by = req.body.created_by;
      info.created_on = req.body.created_on;
      info.updated_on = null;
      info.updated_by = null;

      listOfConnections[companyName].query(
        "CALL `setmastertable` (?,?,?)",
        ["departmentsmaster", dbName, JSON.stringify(info)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("setDepartment");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false, message: "Unable to add department" });
          } else {
            res.send({
              status: true,
              message: "Departments added successfully",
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("setDepartment");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function updateStatus(req, res) {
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
      if (
        req.body.status === 1 ||
        (!req.body.isexists.result && req.body.isexists.status)
      ) {
        listOfConnections[companyName].query(
          "CALL `updatestatus` (?,?,?)",
          ["departmentsmaster", req.body.id, req.body.status],
          async function (err, result, fields) {
            if (err) {
              let errorLogArray = [];
              errorLogArray.push("AdminAPI");
              errorLogArray.push("updateStatus");
              errorLogArray.push("PUT");
              errorLogArray.push(JSON.stringify(req.body));
              errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
              errorLogArray.push(null);
              errorLogArray.push(companyName);
              errorLogArray.push(dbName);
              errorLogs(errorLogArray);
              res.send({
                status: false,
                message:
                  "We are unable to " +
                  req.body.status +
                  " this department please try again later",
              });
            } else {
              res.send({
                status: true,
                message: "Department is " + req.body.status + " successfully",
              });
            }
          }
        );
      } else if (req.body.isexists.status == false) {
        res.send({
          status: false,
          message:
            "We are unable to " +
            req.body.status +
            " this department please try again later",
        });
      } else {
        res.send({
          status: false,
          message:
            "This department have Active employees. So we are unable to inactivate this department now. Please move those employee to another department and try again",
        });
      }
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("AdminAPI");
    errorLogArray.push("updateStatus");
    errorLogArray.push("PUT");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**
 * Update designation status
 * @id
 * @status
 *
 * */
async function designationStatus(req, res) {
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
      if (
        req.body.status === 1 ||
        (!req.body.isexists.result && req.body.isexists.status)
      ) {
        listOfConnections[companyName].query(
          "CALL `updatestatus` (?,?,?)",
          ["designationsmaster", req.body.id, req.body.status],
          async function (err, result, fields) {
            if (err) {
              res.send({ code: 500, status: false, message: 'API call failed' });
              setErrorLogs(apiType, "updatestatus-designationsmaster", "POST", req.body, err.sqlMessage, null, companyName);

            } else {
              res.send({
                status: true,
                message: "Designation is " + req.body.status + " successfully",
              });
            }
          }
        );
      } else if (req.body.isexists.status == false) {
        res.send({
          status: false,
          message:
            "We are unable to " +
            req.body.status +
            " this designation please try again later",
        });
      } else {
        res.send({
          status: false,
          message:
            "This designation have active employees. So we are unable to inactivate this designation now. Please move those employee to another designation and try again",
        });
      }
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "updatestatus-designationsmaster", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

/*Get Work Location*/
async function getactiveWorkLocation(req, res) {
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
      var id = null;
      listOfConnections[companyName].query(
        "CALL `getcompanyworklocation` (?)",
        [id],
        async function (err, result, fields) {
          if (err) {
            console.log("getcompanyworklocation-err", err);
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getactiveWorkLocation");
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
              var data =
                JSON.parse(result[0][0].json) == null
                  ? []
                  : JSON.parse(result[0][0].json);
              var resultdata = [];
              var inactive = [];

              for (var i = 0; i < data.length; i++) {
                if (data[i].status == 1) {
                  resultdata.push(data[i]);
                } else {
                  inactive.push(data[i]);
                }
              }
              res.send({ data: resultdata, status: true });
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("getactiveWorkLocation");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/*set Holidays*/

async function setHolidays(req, res) {
  try {
    let dbName = await getDatebaseName(req.body[0].companyName);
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
      // switchDatabase(req.params.companyName);
      let tname = "holidaysmaster";
      let info = {};
      let reqData = req.body;
      let k = 0;
      if (req.body.holidayDate == null) {
        reqData.forEach((element) => {
          info.description = element.description;
          info.date = element.date;
          let days = [
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ];
          let hDate = new Date(element.date);
          info.date =
            hDate.getFullYear() +
            "-" +
            (hDate.getMonth() + 1) +
            "-" +
            hDate.getDate();
          info.day = days[hDate.getDay()];

          info.year = hDate.getFullYear();
          info.leave_cycle_year = new Date().getFullYear();

          info.location = element.location;
          info.created_by = element.created_by;
          info.created_on = element.created_on;
          info.updated_by = null;
          info.updated_on = null;
          listOfConnections[companyName].query(
            "CALL `setmastertable` (?,?,?)",
            [tname, dbName, JSON.stringify(info)],
            async function (err, result, fields) {
              k += 1;
              if (err) {
                let errorLogArray = [];
                errorLogArray.push("AdminAPI");
                errorLogArray.push("setHolidays");
                errorLogArray.push("POST");
                errorLogArray.push(JSON.stringify(req.body));
                errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
                errorLogArray.push(null);
                errorLogArray.push(companyName);
                errorLogArray.push(dbName);
                errorLogs(errorLogArray);
                res.send({
                  status: false,
                  message: "Unable to insert holidays",
                });
              } else {
                if (k === reqData.length) {
                  res.send({
                    status: true,
                    message: "Holidays added successfully",
                  });
                }
              }
            }
          );
        });
      } else {
        res.send({ status: false, message: "Unable to insert holidays" });
      }
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("AdminAPI");
    errorLogArray.push("setHolidays");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/*Get Holidays filter */
async function getHolidysFilter(req, res) {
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
        "CALL `getholidaysbyfilter` (?,?,?,?,?)",
        [
          req.params.year === "null" ? null : req.params.year,
          req.params.locationId === "null" ? null : req.params.locationId,
          req.params.future_only == 1 ? 1 : 0,
          req.params.page,
          req.params.size,
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getHolidysFilter");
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("getHolidysFilter");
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
 * Delete Holiday
 * */
async function deleteHoliday(req, res) {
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
        "CALL `deleteholidays` (?)",
        [req.params.holidayId],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("deleteHoliday");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false, message: "Unable to delete holiday" });
          } else {
            res.send({ status: true, message: "Holiday deleted successfully" });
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("deleteHoliday");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/*set Holidays*/
async function putHolidays(req, res) {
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
      // switchDatabase(req.params.companyShortName)
      var con = connection.switchDatabase(req.params.companyShortName);
      let tname = "holidaysmaster";
      let info = {};
      info.description = req.body.description;
      info.date = req.body.date;
      let days = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ];
      let hDate = new Date(req.body.date);
      info.date =
        hDate.getFullYear() +
        "-" +
        (hDate.getMonth() + 1) +
        "-" +
        hDate.getDate();
      info.day = days[hDate.getDay()];
      info.year = hDate.getFullYear();
      info.location = req.body.branch;
      info.created_by = req.body.created_by;
      info.created_on = req.body.created_on;
      info.updated_on = req.body.updated_on;
      info.updated_by = req.body.updated_by;
      listOfConnections[companyName].query(
        "CALL `updatemastertable` (?,?,?,?)",
        [tname, "id", req.body.id, JSON.stringify(info)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("putHolidays");
            errorLogArray.push("PUT");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false, message: "Unable to update holidays" });
          } else {
            res.send({ status: true, message: "Holiday updated successfully" });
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
    errorLogArray.push("putHolidays");
    errorLogArray.push("PUT");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**
 * put comapny information
 * **/
async function putCompanyInformation(req, res) {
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
      let companyInformation = {};
      companyInformation.CompanyName = req.body.companyname;
      companyInformation.CompanyWebsite = req.body.companywebsite;
      companyInformation.cin = req.body.cin;
      companyInformation.gstnumber = req.body.gstnumber;
      companyInformation.established_date = req.body.established_date;
      companyInformation.primarycontactnumber = req.body.primarycontactnumber;
      companyInformation.secondarycontactnumber =
        req.body.secondarycontactnumber;
      companyInformation.PrimaryContactEmail = req.body.primarycontactemail;
      companyInformation.Address1 = req.body.address1;
      companyInformation.Address2 = req.body.address2 ? req.body.address2 : " ";
      companyInformation.Country = req.body.country;
      companyInformation.State = req.body.state;
      companyInformation.City = req.body.city;
      companyInformation.Pincode = req.body.pincode;
      companyInformation.updated_by = req.body.updated_by;
      companyInformation.updated_on = req.body.updated_on;

      listOfConnections[companyName].query(
        "CALL `updatemastertable` (?,?,?,?)",
        [
          "companyinformation",
          "Id",
          req.body.id,
          JSON.stringify(companyInformation),
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("putCompanyInformation");
            errorLogArray.push("PUT");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({
              status: false,
              message: "Unable to update company information",
            });
          } else {
            res.send({
              status: true,
              message: "Company Information updated Successfully",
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("putCompanyInformation");
    errorLogArray.push("PUT");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/*Set comapny information*/
async function setCompanyInformation(req, res) {
  let dbName = await getDatebaseName(req.body.companyName);
  let companyName = req.body.companyName;

  var listOfConnections = {};
  if (dbName) {
    try {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      let companyInformation = {};
      companyInformation.companyname = req.body.companyname;
      companyInformation.companywebsite = req.body.companywebsite;
      companyInformation.cin = req.body.cin;
      companyInformation.gstnumber = req.body.gstnumber;
      companyInformation.established_date = req.body.established_date;
      companyInformation.primarycontactnumber = req.body.primarycontactnumber;
      companyInformation.secondarycontactnumber =
        req.body.secondarycontactnumber;
      companyInformation.primarycontactemail = req.body.primarycontactemail;
      companyInformation.address1 = req.body.address1;
      companyInformation.address2 = req.body.address2 ? req.body.address2 : "";
      companyInformation.country = req.body.country;
      companyInformation.state = req.body.state;
      companyInformation.city = req.body.city;
      companyInformation.pincode = req.body.pincode;
      companyInformation.created_by = req.body.created_by;
      companyInformation.created_on = req.body.created_on;
      companyInformation.updated_on = null;
      companyInformation.updated_by = null;
      listOfConnections[companyName].query(
        "CALL `setmastertable` (?,?,?)",
        [
          "companyinformation",
          req.body.companyDBName,
          JSON.stringify(companyInformation),
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("setCompanyInformation");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({
              status: false,
              message: "Unable to add company information",
            });
          } else {
            res.send({
              status: true,
              message: "Company Information added successfully",
            });
          }
        }
      );
    } catch (e) {
      let companyName = req.body.companyName;
      let dbName = await getDatebaseName(companyName);
      let errorLogArray = [];
      errorLogArray.push("AdminAPI");
      errorLogArray.push("setCompanyInformation");
      errorLogArray.push("POST");
      errorLogArray.push(JSON.stringify(req.body));
      errorLogArray.push(e.message);
      errorLogArray.push(null);
      errorLogArray.push(companyName);
      errorLogArray.push(dbName);
      errorLogs(errorLogArray);
    }
  } else {
    res.send({ status: false, Message: "Database Name is missed" });
  }
}

/**getstates */
async function getStates(req, res) {
  let id = req.params.id;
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
        "CALL `getstatesforcountry`(?)",
        [id],
        async function (error, result, fields) {
          if (error) {
            console.log("getstatesforcountry-errr--", error);
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getStates");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + error.errno + ") " + error.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            res.send({ data: result[0], status: true });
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("getStates");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
/**get Cities */
async function getCities(req, res) {
  let id = req.params.id;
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
        "CALL `getcitiesforstate`(?)",
        [id],
        async function (error, result, fields) {
          if (error) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getCities");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + error.errno + ") " + error.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            res.send({ data: result[0], status: true });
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("getCities");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}



/*Get Work Location*/
async function getWorkLocation(req, res) {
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
      var id = null;
      listOfConnections[companyName].query(
        "CALL `getcompanyworklocation` (?)",
        [id],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getWorkLocation");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result.length > 0) {
              var data = JSON.parse(result[0][0].json);
              res.send({ data: data, status: true });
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("getWorkLocation");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function updateStatusall(req, res) {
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
      if (
        req.body.status === "Active" ||
        (!req.body.isexists.result && req.body.isexists.status)
      ) {
        listOfConnections[companyName].query(
          "CALL `updatestatus` (?,?,?)",
          [req.body.checktable, req.body.id, req.body.status],
          async function (err, result, fields) {
            if (err) {
              let errorLogArray = [];
              errorLogArray.push("AdminAPI");
              errorLogArray.push("updateStatusall");
              errorLogArray.push("POST");
              errorLogArray.push(JSON.stringify(req.body));
              errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
              errorLogArray.push(null);
              errorLogArray.push(companyName);
              errorLogArray.push(dbName);
              errorLogs(errorLogArray);
              res.send({
                status: false,
                message:
                  "We are unable to " +
                  req.body.status +
                  " this department please try again later",
              });
            } else {
              res.send({
                status: true,
                message: "Department is " + req.body.status + " successfully",
              });
            }
          }
        );
      } else if (req.body.isexists.status == false) {
        res.send({
          status: false,
          message:
            "We are unable to " +
            req.body.status +
            " this department please try again later",
        });
      } else {
        res.send({
          status: false,
          message:
            "This department have Active employees. So we are unable to inactivate this department now. Please move those employee to another department and try again",
        });
      }
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("AdminAPI");
    errorLogArray.push("updateStatusall");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/*set Work Location*/
async function setWorkLocation(req, res) {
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
      // if (req.body.id == "" || req.body.id == null) {
      //   let infoLocationsMaster = {
      //     id: req.body.id,
      //     branchCode: "",
      //     address1: req.body.address1 ? req.body.address1 : "",
      //     address2: req.body.address2 ? req.body.address2 : "",
      //     location: req.body.location ? req.body.location : "",
      //     pincode: req.body.pincode ? req.body.pincode : "",
      //     city: req.body.cityId,
      //     state: req.body.stateId,
      //     country: req.body.country,
      //     prefix: req.body.prefix ? req.body.prefix : "",
      //     seed: req.body.seed,
      //     status: req.body.status ? req.body.status : 1,
      //     created_by: req.body.created_by,
      //   };
      // } else {
      //   let infoLocationsMaster = {
      //     id: req.body.id,
      //     branchCode: "",
      //     address1: req.body.address1 ? req.body.address1 : "",
      //     address2: req.body.address2 ? req.body.address2 : "",
      //     location: req.body.location ? req.body.location : "",
      //     pincode: req.body.pincode ? req.body.pincode : "",
      //     city: req.body.cityId,
      //     state: req.body.stateId,
      //     country: req.body.country,
      //     prefix: req.body.prefix ? req.body.prefix : "",
      //     seed: req.body.seed,
      //     status: req.body.status ? req.body.status : 1,
      //     updated_by: req.body.created_by,
      //   };
      // }

      let data = JSON.stringify(req.body);
      listOfConnections[companyName].query(
        "CALL `setcompanyworklocation` (?)",
        [data],
        async function (err, result, fields) {


          if (err) {
            console.log("set company work location-error-", err);
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("setWorkLocation");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false, message: "Unable to add work location" });
          } else {
            if (result) {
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
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("AdminAPI");
    errorLogArray.push("setWorkLocation");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**
 *
 *@param boon_emp_id *@param biometric_id */
async function getIntegrationEmpidsLookup(req, res) {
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
        "CALL `get_integration_empids_lookup` (?,?)",
        [req.body.boon_emp_id, req.body.biometric_id, req.body.calendar_date],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getTerminationCategory");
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
    errorLogArray.push("getTerminationCategory");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**
 *
 *@param boon_emp_id *@param biometric_id */

async function setIntegrationEmpidsLookup(req, res) {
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
        "CALL `set_integration_empids_lookup` (?,?)",
        [req.body.boon_emp_id, req.body.biometric_id],
        async function (err, result, fields) {
          if (err) {
            console.log("set_integration_empids_lookup-error--", err);
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("setIntegrationEmpidsLookup");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            const spData = result && result[0] && result[0][0];

            if (!spData) {
              return res.send({ status: false, message: "Unable to process mapping" });
            }
            //  console.log("SP Response:", spData);
            let status = spData.successstate === 1 ? true : false;
            return res.send({
              status: status,   //  only insert = true
              id: spData.id,
              message: spData.message
            });
            // if (result && result.length > 0) {
            //   console.log("set_integration_empids_lookup-success--", result[0]);
            //   res.send({
            //     status: true,
            //     message: result[0][0].message,
            //   });
            // } else {
            //   res.send({ status: false, message: "Unable to Mapping." });
            // }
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
    errorLogArray.push("setIntegrationEmpidsLookup");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

//**@param code ,*@param pagenumber, @param pagesize **/
async function getAttendenceMessages(req, res) {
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
        "CALL `get_attendance_messages` (?,?,?)",
        [req.body.code, req.body.pagenumber, req.body.pagesize],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getAttendenceMessages");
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
    errorLogArray.push("getAttendenceMessages");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

//**@param jsonData */
async function setAttendenceMessages(req, res) {
  let data = JSON.stringify(req.body);
  try {
    let dbName = await getDatebaseName(req.body[0].companyName);
    let companyName = req.body[0].companyName;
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
        "CALL `set_attendance_messages` (?)",
        [data],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("setAttendenceMessages");
            errorLogArray.push("POST");
            errorLogArray.push(data);
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false, data: "unableToSave" });
          } else {
            res.send({ status: true, data: "dataSaved" });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body[0].companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("AdminAPI");
    errorLogArray.push("setAttendenceMessages");
    errorLogArray.push("POST");
    errorLogArray.push(data);
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**Get All Active Shifts */
async function getActiveShiftIds(req, res) {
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
        "CALL `get_active_shift_ids`",
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getActiveShiftIds");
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
              res.send({ data: [], status: false });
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("getActiveShiftIds");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function setShiftMaster(req, res) {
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
        "CALL `set_shift_master` (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
        [
          req.body.id,
          req.body.shift_name,
          req.body.shift_type_id,
          req.body.mhfhdp,
          req.body.mhffdp,
          req.body.prdt,

          req.body.podt,
          req.body.shiftdescription,
          req.body.from_time,
          req.body.to_time,
          req.body.total_hours,

          req.body.grace_intime,
          req.body.grace_outtime,
          // req.body.max_lates,
          // req.body.leave_deduction_count,
          // req.body.leavetype_for_deduction,
          req.body.overtimeduration,
          req.body.status,
          req.body.created_by,
          // req.body.halfday_hours,
          // req.body.fullday_hours,
        ],

        async function (err, result, fields) {

          if (err) {

            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_shift_master", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result[0][0]?.statuscode == 0) {
              res.send({ status: true, statusCode: result[0][0]?.statuscode, message: 'Data saved successfully.', data: result[0][0] });
            }
            else if (result[0][0]?.statuscode == 1) {
              res.status(200).send({ status: false, statusCode: result[0][0]?.statuscode, message: 'Shift already exists.' });
            }
            else {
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
    setErrorLogs(apiType, "set_shift_master", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
/**Get All SHifts */
async function getAllShifts(req, res) {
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
        "CALL `get_all_shifts`",
        async function (err, result, fields) {

          if (err) {
            console.log("get_all_shifts--err--", err);
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getAllShifts");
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("getAllShifts");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
/**Update Shift Status
 **@shift_id  parameters
 **@status_value parameters

 * **/

async function updateShiftStatus(req, res) {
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
        "CALL `update_shift_status` (?,?)",
        [req.body.shift_id, req.body.status_value],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("updateShiftStatus");
            errorLogArray.push("PUT");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false, message: "unableToUpdate" });
          } else {
            if (result[0][0].updateStatus == 0) {
              res.send({ status: false, message: "alreadyAssigned" });
            } else {
              res.send({ status: true, message: "statusUpdated" });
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
    errorLogArray.push("updateShiftStatus");
    errorLogArray.push("PUT");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**Get getShiftsDetailsById
 **@shift_id  parameters
 * **/

async function getShiftsDetailsById(req, res) {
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
        "CALL `get_shifts_details_by_id` (?)",
        [req.params.shift_id],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getShiftsDetailsById");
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("getShiftsDetailsById");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**EMS messagemaster */
async function getEMSMessages(req, res) {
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
        "CALL `get_ems_messages` (?,?,?)",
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
async function setEMSMessages(req, res) {
  let data = JSON.stringify(req.body);
  try {
    let dbName = await getDatebaseName(req.body[0].companyName);
    let companyName = req.body[0].companyName;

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
        "CALL `set_ems_messages` (?)",
        [data],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("setEMSMessages");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
            res.send({ status: false, data: "unableToSave" });
          } else {
            res.send({ status: true, data: "dataSaved" });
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
    errorLogArray.push("setEMSMessages");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/*Get Modules Screens Master*/
async function getModulesWithScreens(req, res) {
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
        "CALL `get_modules_screens` ()",
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getModulesWithScreens");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result.length > 0) {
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("getModulesWithScreens");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/*Get Screens Functionalities*/
async function getScreenWithFunctionalities(req, res) {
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
        "CALL `get_screens_functionalities` (?)",
        [req.params.moduleId],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getScreenWithFunctionalities");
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("getScreenWithFunctionalities");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/*Get Role Screen Functionalities By Role Id*/
async function getRoleScreenfunctionalitiesByRoleId(req, res) {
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
        "CALL `get_screens_functionalities_for_role` (?)",
        [req.params.roleId],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getRoleScreenfunctionalitiesByRoleId");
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("getRoleScreenfunctionalitiesByRoleId");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/*Get Role Master*/
async function getrolemaster(req, res) {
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
        "CALL `getrolemaster` ()",
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getrolemaster");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result.length > 0) {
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("getrolemaster");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/*Get Screen Master*/
async function getscreensmaster(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
    let module_id = req.params.module_id;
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
        "CALL `getscreensmaster` (?)",
        [module_id],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getscreensmaster");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result.length > 0) {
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("getscreensmaster");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/*Get Functionalities Master*/
async function getfunctionalitiesmaster(req, res) {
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
        "CALL `getfunctionalitiesmaster` ()",
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getfunctionalitiesmaster");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result.length > 0) {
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("getfunctionalitiesmaster");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
/*Get Screen Functionalities Master*/
async function getscreenfunctionalitiesmaster(req, res) {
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
        "CALL `getscreenfunctionalitiesmaster` ()",
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getscreenfunctionalitiesmaster");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result.length > 0) {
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("getscreenfunctionalitiesmaster");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/*setRoleAccess */
async function setRoleAccess(req, res) {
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
        "CALL `set_role_access` (?)",
        [JSON.stringify(req.body)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("setRoleAccess");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({
              status: false,
              message: "Unable to update role permissions",
            });
          } else {
            res.send({
              status: true,
              message: "Role permissions updated successfully",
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("setRoleAccess");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/*setRoleMaster */
async function setRoleMaster(req, res) {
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
        "CALL `setrolemaster` (?)",
        [req.body.roleName],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("setRoleMaster");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false, message: "Unable to add role name" });
          } else {
            res.send({ status: true, message: "Role name successfully" });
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
    errorLogArray.push("setRoleMaster");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**getreportingmanagers */
async function getReportingManager(req, res) {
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
        "CALL `getreportingmanagers`(?)",
        [req.body.id],
        async function (err, result, fields) {
          if (err) {
            console.log("getreportingmanagers-error--", err);
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getReportingManager");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            res.send(result);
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
    errorLogArray.push("getReportingManager");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/*Get Role Screen Functionalities*/
async function getrolescreenfunctionalities(req, res) {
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
        "CALL `getrolescreenfunctionalities` (?,?)",
        [req.params.roleId, "2"],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getrolescreenfunctionalities");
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("getrolescreenfunctionalities");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/** set holidays */
async function setHolidaysMaster(req, res) {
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
        "CALL `set_holidays_master` (?,?,?,?,?,?,?)",
        [
          req.body.hid,
          req.body.holiday_year,
          req.body.holiday_description,
          req.body.holiday_date,
          JSON.stringify(req.body.holiday_location),
          req.body.createdby,
          req.body.holidayType,
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("setHolidaysMaster");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result[0][0].successstate == 0) {
              res.send({ status: true, data: result[0][0].successstate });
            } else if (result && result[0][0].successstate == 1) {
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
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("AdminAPI");
    errorLogArray.push("setHolidaysMaster");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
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

/**get Active Programs Master */
async function getActiveProgramsMaster(req, res) {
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
        "CALL `get_active_programs_master`()",
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getActiveProgramsMaster");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result.length > 0) {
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("getActiveProgramsMaster");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**get Active Programs types */
async function getActiveProgramTypes(req, res) {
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
        "CALL `get_active_program_types`()",
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getActiveProgramTypes");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result.length > 0) {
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("getActiveProgramTypes");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**get Active branch cities */
async function getActiveBranchCities(req, res) {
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
        "CALL `get_active_branch_cities`()",
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getActiveBranchCities");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result.length > 0) {
              res.send({ data: result[0][0].data, status: true });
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("getActiveBranchCities");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**Get remaing Shifts by employee id for shift change request */

async function getShiftsForChangeByEmpID(req, res) {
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
        "CALL `get_shifts_for_change` (?)",
        [req.params.empId],
        function (err, result, fields) {
          if (err) {
            console.log("get_shifts_for_change-error--", err);
            res.send({ status: 500, data: 'Internal server error' });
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
    console.log("getShiftsForChangeByEmpID :", e);
  }
}

/**Get Ems Policies */
async function getEmsPolicies(req, res) {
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
        "CALL `get_ems_policies`()",
        async function (err, result, fields) {
          if (err) {
            console.log("get_ems_policies-error", err);
            let errorLogArray = [];
            errorLogArray.push("ADMINAPI");
            errorLogArray.push("getEmsPolicies");
            errorLogArray.push("GET");
            errorLogArray.push("");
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
    errorLogArray.push("ADMINAPI");
    errorLogArray.push("getEmsPolicies");
    errorLogArray.push("GET");
    errorLogArray.push("");
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getExitManagementMessages(req, res) {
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
        "CALL `get_exit_management_messages` (?,?,?)",
        [req.body.code, req.body.pagenumber, req.body.pagesize],
        async function (err, result, fields) {
          if (err) {

            setErrorLogs(apiType, "get_exit_management_messages", "POST", {}, err.sqlMessage, null, companyName);
            res.send({ status: 500, data: 'Internal server error' });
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
    setErrorLogs(apiType, "get_exit_management_messages", "POST", JSON.stringify(req.body), e.message, null, companyName);
  }
}

async function setExitMessages(req, res) {
  let data = JSON.stringify(req.body);
  try {
    let dbName = await getDatebaseName(req.body[0].companyName);
    let companyName = req.body[0].companyName;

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
        "CALL `set_exit_management_messages` (?)",
        [data],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("setExitMessages");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
            res.send({ status: false, data: "unableToSave" });
          } else {
            res.send({ status: true, data: "dataSaved" });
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
    errorLogArray.push("setExitMessages");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**Get All Active Shifts for ems policies */
async function getActiveShiftValuesForPolicies(req, res) {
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
        "CALL `get_active_shift_values_for_policies`",
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getActiveShiftValuesForPolicies");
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
              res.send({ data: [], status: false });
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("getActiveShiftValuesForPolicies");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**getLeavesForDeductionConfiguration */
async function getLeavesForDeductionConfiguration(req, res) {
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
        "CALL `get_leaves_for_deduction_configuration`",
        async function (err, result, fields) {
          if (err) {
            res.send(500).json({ statuscode: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_leaves_for_deduction_configuration", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ data: [], status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_leaves_for_deduction_configuration", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
async function getLeavesForDeductionConfigurationforRegularization(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
    let empid = Number(req.params.id);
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
        "CALL `get_leaves_for_deduction_configuration_for_regularization`(?)", [empid],
        async function (err, result, fields) {
          if (err) {
            res.send(500).json({ statuscode: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_leaves_for_deduction_configuration_for_regularization", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ data: [], status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_leaves_for_deduction_configuration_for_regularization", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**set Ems Rule Values */
async function setEmsRuleValues(req, res) {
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
        "CALL `set_ems_rule_values` (?)", [JSON.stringify(ruleData)],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_ems_rule_values", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0][0], status: true });
            } else {
              res.status(200).send({ data: [], status: false, message: 'there is no response from api call' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_ems_rule_values", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function setCompanyClient(req, res) {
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
        "CALL `set_company_client` (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
        [
          req.body.id_value,
          req.body.company_name_value,
          req.body.i_type,
          req.body.industry_type_val,
          req.body.contact_name_value,
          req.body.mobile_number_value,
          req.body.company_email_value,
          req.body.company_address_value,
          req.body.company_address2_value,
          req.body.country_id_value,
          req.body.state_id_value,
          req.body.city_id_value,
          req.body.pincode_value,
          req.body.gst_number_value,
          req.body.created_by,
          req.body.updated_by_value,
          req.body.status_value,
        ],
        async function (err, result, fields) {
          if (err) {
            setErrorLogs(
              apiType,
              "setCompanyClient",
              "POST",
              req.body,
              err,
              null,
              companyName
            );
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
    setErrorLogs(
      apiType,
      "setCompanyClient",
      "POST",
      req.body,
      e.message,
      null,
      companyName
    );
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

async function getCompanyClients(req, res) {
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
        "CALL `get_company_clients` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            console.log("getCompanyClients-error-", err);
            setErrorLogs(
              apiType,
              "getCompanyClients",
              "GET",
              req.params,
              err,
              null,
              companyName
            );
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
    setErrorLogs(
      apiType,
      "getCompanyClients",
      "GET",
      req.params,
      e.message,
      null,
      companyName
    );
  }
}

//***************************** */
async function getbiometricdata(req, res) {
  //console.log("bio-connect-1", req);
  try {
    // Create a connection to the database
    const connection = mysql.createConnection({
      host: "43.204.86.69",
      user: "biometric_user",
      password: require("./config/secrets")("BIOMETRIC_DB_PASSWORD"),
      database: "testdb",
      port: 3307,
      dateStrings: true,
      multipleStatements: true,
    });

    // Connect to the database
    connection.connect((err) => {
      if (err) {
        console.error("Error connecting to the database: " + err.stack);
        return;
      }
      try {
        connection.query(
          "CALL `get_biometric_attendance`()",
          async function (err, result, fields) {
            if (err) {
              console.log("mysql error", err);
            } else if (result) {
              //console.log("code moved successfully", result);
            } else {
              console.log("error");
            }
          }
        );
      } catch (e) {
        console.log("code moved error", e);
      }
      console.log(
        "Connected to the database as id " + connection.threadId,
        input
      );

      // You can now execute queries or perform other database operations here

      // Close the connection when done
      connection.end((err) => {
        if (err) {
          console.error("Error closing the database connection: " + err.stack);
          return;
        }
        console.log("Connection closed.");
      });
    });
  } catch (e) {
    console.log("bio-error--", e);
    setErrorLogs(
      apiType,
      "getbiometricdata",
      "GET",
      req.params,
      e.message,
      null,
      null
    );
  }
}

/**set payroll Rule Values */
async function setVariableDaConfiguration(req, res) {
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
        "CALL `set_variable_da_configuration` (?,?,?,?,?,?,?,?,?)",
        [
          req.body.id_value,
          req.body.notification_name_value,
          req.body.published_name_value,
          req.body.wages_linked_cpi_points,
          req.body.cpi_points_at_notified_date_value,
          req.body.notification_date_value,
          req.body.vda_rate_per_point_value,
          req.body.effectiveDateId,
          req.body.user_id_value,
        ],
        async function (err, result, fields) {

          if (err) {
            setErrorLogs(
              apiType,
              "setVariableDaConfiguration",
              "POST",
              req.body,
              err,
              null,
              companyName
            );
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
    setErrorLogs(
      apiType,
      "setVariableDaConfiguration",
      "POST",
      req.body,
      e.message,
      null,
      companyName
    );
  }
}

/**set payroll Rule Values */
async function getVariableDAConfiguration(req, res) {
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
        "CALL `get_variable_da_configuration` ()",
        [],
        async function (err, result, fields) {

          if (err) {
            setErrorLogs(
              apiType,
              "getVariableDAConfiguration",
              "POST",
              req.params,
              err,
              null,
              companyName
            );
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
    setErrorLogs(
      apiType,
      "getVariableDAConfiguration",
      "GET",
      req.params,
      e.message,
      null,
      companyName
    );
  }
}

/*Get Work Location for General manager*/
async function getactiveWorkLocationForGeneralManager(req, res) {
  try {
    let dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let reports_user_empid = req.body.id;

    var listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      var id = null;
      listOfConnections[companyName].query(
        "CALL `get_locations_for_reports_user` (?)",
        [reports_user_empid],
        async function (err, result, fields) {

          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_locations_for_reports_user", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              var data =
                JSON.parse(result[0][0].json) == null
                  ? []
                  : JSON.parse(result[0][0].json);
              var resultdata = [];
              var inactive = [];

              for (var i = 0; i < data.length; i++) {
                if (data[i].status == 1) {
                  resultdata.push(data[i]);
                } else {
                  inactive.push(data[i]);
                }
              }
              res.send({ data: resultdata, status: true });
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
    setErrorLogs(apiType, "get_locations_for_reports_user", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**get active module list */
async function getActiveModules(req, res) {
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
        "CALL `get_active_modules` ()",
        [],
        async function (err, result, fields) {

          if (err) {
            setErrorLogs(
              apiType,
              "getActiveModules",
              "GET",
              req.params,
              err,
              null,
              companyName
            );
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
    setErrorLogs(
      apiType,
      "getActiveModules",
      "GET",
      req.params,
      e.message,
      null,
      companyName
    );
  }
}

/**get Reports user Location Mapping Status by empid*/
async function getReportsuserLocationMappingStatus(req, res) {
  try {
    let companyName = req.params.companyName;
    let reports_user_empid = req.params.empId;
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
        "CALL `get_reportsuser_location_mapping_status` (?)",
        [reports_user_empid],
        async function (err, result, fields) {

          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_reportsuser_location_mapping_status", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false, message: 'Data not found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_reportsuser_location_mapping_status", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function getEmployeeListBasedonlocationIdandDepartmentId(req, res) {
  try {
    let dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let location_id = req.body.location_id;
    let department_id = req.body.department_id;

    var listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      var id = null;
      listOfConnections[companyName].query(
        "CALL `get_employeelist_basedon_locationid_and_departmentid` (?,?)",
        [location_id, department_id],
        async function (err, result, fields) {
          if (err) {

            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push(
              "getEmployeeListBasedonlocationIdandDepartmentId"
            );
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("getEmployeeListBasedonlocationIdandDepartmentId");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getEmployeeLoginDataById(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
    let empId = req.params.empId;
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
        "CALL `get_employee_login_data_by_id` (?)",
        [empId],
        async function (err, result, fields) {
          if (err) {

            setErrorLogs(
              apiType,
              "getEmployeeLoginDataById",
              "GET",
              req.params,
              err.sqlMessage,
              null,
              companyName
            );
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
    setErrorLogs(
      apiType,
      "getEmployeeLoginDataById",
      "GET",
      req.params,
      e.message,
      null,
      companyName
    );
    errorLogs(errorLogArray);
  }
}

// db not yet completed
async function setDepartDesignMapping(req, res) {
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
        "CALL `set_department_designation_mapping` (?,?)",
        [req.body.department_id, req.body.designation_ids],

        async function (err, result, fields) {

          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("setDesignation");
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
    errorLogArray.push("setDesignation");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
async function getDepartDesigMapping(req, res) {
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
        "CALL `get_designation_department_mapping` (?)",
        [req.body.department_id],
        async function (err, result, fields) {
          if (err) {
            setErrorLogs(apiType, "getDepartDesigMapping", "POST", {}, " (" + err.errno + ") " + err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({
                data: result,
                status: true,
              });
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
    setErrorLogs(
      apiType,
      "getDepartDesigMapping",
      "POST",
      {},
      " (" + err.errno + ") " + err.sqlMessage,
      null,
      companyName
    );
  }
}
async function getMappingstatuslists(req, res) {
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
        "CALL `get_status_list` (null)",
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("AdminAPI");
            errorLogArray.push("getMappingstatuslists");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false, data: [] });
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
    errorLogArray.push("AdminAPI");
    errorLogArray.push("getMappingstatuslists");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function setNewDesignationMapping(req, res) {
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
        "CALL `set_new_designation_mapping` (?,?,?,?)",
        [req.body.dept_id, req.body.desig_name, req.body.display_name, req.body.action_by],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_new_designation_mapping", "POST", req.body, err.sqlMessage, null, companyName);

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
    setErrorLogs(apiType, "set_new_designation_mapping", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

async function getLeaveCycleYear(req, res) {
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
      listOfConnections[companyName].query('SELECT fn_get_leave_cycle_year() AS leave_cycle_year', [],
        async function (err, result, fields) {
          if (err) {
            res.send({ statuscode: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "fn_get_leave_cycle_year", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true, message: "Data received successfully." });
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
    setErrorLogs(apiType, "fn_get_leave_cycle_year", "GET", JSON.stringify(req.params), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
async function getEmsPoliciesNew(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
    let id = req.params.id;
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
        "CALL `get_ems_policies` (?)", [id],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_ems_policies", "GET", req.params, err.sqlMessage, null, companyName);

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
    setErrorLogs(apiType, "get_ems_policies", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function setAttendanceExtraDaysSlab(req, res) {
  try {
    let dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let designation_id_value = req.body.designation_id;
    let extra_days_slab_value = JSON.stringify(req.body.extra_days_slab);
    let user_id_value = req.body.user_id;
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
        "CALL `set_attendance_extra_days_slab` (?,?,?)",
        [designation_id_value, extra_days_slab_value, user_id_value],
        async function (err, result, fields) {
          if (err) {
            res.send({ statuscode: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_attendance_extra_days_slab", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0].length > 0) {
              res.send({ data: result[0], status: true, message: "Data saved successfully." });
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
    setErrorLogs(apiType, "set_attendance_extra_days_slab", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function getAttendanceExtraDaysSlabDetails(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
    let id = req.params.desigId;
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
        "CALL `get_attendance_extra_days_slab_details` (?)", [id],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_attendance_extra_days_slab_details", "GET", req.params, err.sqlMessage, null, companyName);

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
    setErrorLogs(apiType, "get_attendance_extra_days_slab_details", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function getPenaltiesDesignationsMapping(req, res) {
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
        "CALL `get_penalties_designations_mapping` ()", [],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_penalties_designations_mapping", "GET", req.params, err.sqlMessage, null, companyName);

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
    setErrorLogs(apiType, "get_penalties_designations_mapping", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function setPenaltiesDesignationsMapping(req, res) {
  try {
    let dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let desig_id = req.body.desig_id;
    let desig_status = req.body.desig_status;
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
        "CALL `set_penalties_designations_mapping` (?,?)", [desig_id, desig_status],
        async function (err, result, fields) {
          if (err) {
            res.send({ statuscode: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_penalties_designations_mapping", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0].length > 0) {
              res.send({ data: result[0], status: true, message: "Data saved successfully." });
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
    setErrorLogs(apiType, "set_penalties_designations_mapping", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function getOrganizationLeavePolicies(req, res) {
  const companyName = req.params.companyName;

  if (!companyName) {
    return res.status(400).send({ status: false, message: "Company name is missing" });
  }

  try {

    const dbName = await getDatebaseName(companyName);

    if (!dbName) {
      return res.status(400).send({ status: false, message: "Database name is missing" });
    }

    let listOfConnections = connection.checkExistingDBConnection(companyName);


    if (!listOfConnections.succes) {
      listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
    }


    listOfConnections[companyName].query("CALL get_leave_policy_types()", (err, result) => {
      if (err) {
        console.error("Error executing stored procedure:", err.sqlMessage);
        setErrorLogs("get_leave_policy_types", "GET", req.headers, err.sqlMessage, null, companyName);
        return res.status(500).send({ status: false, message: "Procedure Error", error: err.sqlMessage });
      }


      if (result && result.length > 0) {
        return res.status(200).send({ status: true, data: result[0] });
      } else {
        return res.status(200).send({ status: false, message: "No data found" });
      }
    });
  } catch (e) {
    console.error("Error:", e.message);
    setErrorLogs("get_leave_policy_types", "GET", req.headers, e.message, null, companyName);
    return res.status(500).send({ status: false, message: "Catch Error", error: e.message });
  }
}

async function getCompanyLeavePolicies(req, res) {
  const companyName = req.params.companyName;

  function getDatabaseName(companyName) {
    return companyName;
  }

  if (!companyName) {
    return res.status(400).send({ status: false, message: "Company name is missing" });
  }

  try {
    const dbName = await getDatabaseName(companyName);

    if (!dbName) {
      return res.status(400).send({ status: false, message: "Database name is missing" });
    }

    let connections = connection.checkExistingDBConnection(companyName);
    if (!connections.success) {
      connections[companyName] = await connection.getNewDBConnection(companyName, dbName);
    }

    connections[companyName].query("CALL get_company_leave_policies()", (err, result) => {
      if (err) {
        console.error("Procedure Error:", err.sqlMessage);
        setErrorLogs("get_company_leave_policies", "GET", req.headers, err.sqlMessage, null, companyName);
        return res.status(500).send({ status: false, message: "Procedure Error", error: err.sqlMessage });
      }

      if (result && result.length > 0) {
        return res.status(200).send({ status: true, data: result[0] });
      } else {
        return res.status(200).send({ status: false, message: "No data found" });
      }
    });
  } catch (e) {
    console.error("Catch Error:", e.message);
    setErrorLogs("get_company_leave_policies", "GET", req.headers, e.message, null, companyName);
    return res.status(500).send({ status: false, message: "Catch Error", error: e.message });
  }
}
async function setOrganizationLeavePolicy(req, res) {
  try {
    let dbName = await getDatebaseName(req.body.companyName);
    let { policy_name, status, created_by, companyName } = req.body;

    var listOfConnections = {};

    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
      }

      listOfConnections[companyName].query(
        "CALL set_organization_leave_policy(?, ?, ?)",
        [policy_name, status, created_by],
        async function (err, result) {
          if (err) {
            if (err.sqlMessage && err.sqlMessage.includes("Unable to add leave policy")) {
              return res.status(409).send({ status: false, message: "Unable to add leave policy" });
            }
            return res.status(500).send({ status: false, message: 'Procedure execution failed', error: err.sqlMessage });
          } else {

            const statusCode = result?.[0]?.[0]?.statuscode;
            if (statusCode === 0) {
              return res.status(200).send({ status: true, message: "Leave policy added successfully.", data: result?.[0]?.[0] });
            }
          }


        }
      );
    } else {
      res.send({ status: false, message: "Database name missing" });
    }

  } catch (e) {
    res.status(500).send({ status: false, message: 'Internal server error', error: e.message });
  }
}


async function getCompanyDesignations(req, res) {
  const companyName = req.params.companyName;

  function getDatabaseName(companyName) {
    return companyName;
  }

  if (!companyName) {
    return res.status(400).send({ status: false, message: "Company name is missing" });
  }

  try {
    const dbName = await getDatabaseName(companyName);

    if (!dbName) {
      return res.status(400).send({ status: false, message: "Database name is missing" });
    }

    let connections = connection.checkExistingDBConnection(companyName);
    if (!connections.success) {
      connections[companyName] = await connection.getNewDBConnection(companyName, dbName);
    }

    connections[companyName].query("CALL get_company_designations()", (err, result) => {
      if (err) {
        console.error("Procedure Error:", err.sqlMessage);
        setErrorLogs("get_company_designations", "GET", req.headers, err.sqlMessage, null, companyName);
        return res.status(500).send({ status: false, message: "Procedure Error", error: err.sqlMessage });
      }

      if (result && result.length > 0) {
        return res.status(200).send({ status: true, data: result[0] });
      } else {
        return res.status(200).send({ status: false, message: "No data found" });
      }
    });

  } catch (e) {
    console.error("Catch Error:", e.message);
    setErrorLogs("get_company_designations", "GET", req.headers, e.message, null, companyName);
    return res.status(500).send({ status: false, message: "Catch Error", error: e.message });
  }
}

async function setDesignationLeavePolicyMapping(req, res) {
  const { mapping_data, created_by_value, updated_by_value, companyName } = req.body;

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
        "CALL `set_designation_lpolicy_mapping` (?,?,?)",
        [mapping_data, created_by_value, updated_by_value],
        async function (err, result, fields) {

          if (err) {

            res.status(500).send({ status: false, message: procedureError });
            setErrorLogs(apiType, "set_designation_lpolicy_mapping", "POST", req.body, err.sqlMessage, null, companyName);
          } else {

            res.status(200).send({ status: true, statusCode: result[0][0].output });
          }
        }
      );
    } else {
      res.send({ status: false, Message: dbError });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_designation_lpolicy_mapping", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchError });
  }
}


async function setchangeCompanyLeavePolicy(req, res) {
  try {

    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let policy_id_value = req.body.policyType;

    if (!dbName) {
      return res.status(400).send({ status: false, message: "Database Name is missing" });
    }

    let listOfConnections = connection.checkExistingDBConnection(companyName);

    if (!listOfConnections.success) {

      listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
    }


    listOfConnections[companyName].query(
      "CALL `change_company_leave_policy` (?)", [policy_id_value],
      function (err, result) {

        if (err) {
          setErrorLogs("change_company_leave_policy", "POST", req.body, err.sqlMessage, null, companyName);
          return res.status(500).send({ status: false, message: 'API call failed', error: err.sqlMessage });
        } else {

          const statuscode = Number(result[0][0].output);


          if (statuscode === 0) {
            return res.send({ status: true, message: "Leave policy updated successfully" });
          } else {
            return res.send({ status: false, message: "Leave policy update failed" });
          }

        }

      }
    );
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs("change_company_leave_policy", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server error', error: e.message });
  }
}

async function toggleLeavePolicy(req, res) {
  try {

    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let leave_policy_id_value = req.body.leave_policy_id_value;
    let status_value = req.body.status_value;
    let updated_by_value = req.body.updated_by_value;
    if (!dbName) {
      return res.status(400).send({ status: false, message: "Database Name is missing" });
    }

    let listOfConnections = connection.checkExistingDBConnection(companyName);

    if (!listOfConnections.success) {

      listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
    }
    listOfConnections[companyName].query(
      "CALL `toggle_leave_policy` (?,?,?)", [leave_policy_id_value, status_value, updated_by_value],
      function (err, result) {

        if (err) {
          setErrorLogs("change_company_leave_policy", "POST", req.body, err.sqlMessage, null, companyName);
          return res.status(500).send({ status: false, message: 'API call failed', error: err.sqlMessage });
        } else {

          const statuscode = Number(result[0][0].output);
          if (statuscode === 0) {
            return res.send({ status: true, message: "Leave policy status updated successfully" });
          } else {
            return res.send({ status: false, message: "Leave policy status update failed" });
          }

        }

      }
    );
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs("change_company_leave_policy", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server error', error: e.message });
  }
}


async function getShiftTypes(req, res) {
  const companyName = req.params.companyName;

  function getDatabaseName(companyName) {
    return companyName;
  }

  if (!companyName) {
    return res.status(400).send({ status: false, message: "Company name is missing" });
  }

  try {
    const dbName = await getDatabaseName(companyName);

    if (!dbName) {
      return res.status(400).send({ status: false, message: "Database name is missing" });
    }

    let connections = connection.checkExistingDBConnection(companyName);
    if (!connections.success) {
      connections[companyName] = await connection.getNewDBConnection(companyName, dbName);
    }

    connections[companyName].query("CALL get_shift_types()", (err, result) => {
      if (err) {
        console.error("Procedure Error:", err.sqlMessage);
        setErrorLogs("get_shift_types", "GET", req.headers, err.sqlMessage, null, companyName);
        return res.status(500).send({ status: false, message: "Procedure Error", error: err.sqlMessage });
      }

      if (result && result.length > 0) {
        return res.status(200).send({ status: true, data: result[0] });
      } else {
        return res.status(200).send({ status: false, message: "No data found" });
      }
    });

  } catch (e) {
    console.error("Catch Error:", e.message);
    setErrorLogs("get_shift_types", "GET", req.headers, e.message, null, companyName);
    return res.status(500).send({ status: false, message: "Catch Error", error: e.message });
  }
}


async function getDepartmentSections(req, res) {
  const companyName = req.params.companyName;

  function getDatabaseName(companyName) {
    return companyName;
  }

  if (!companyName) {
    return res.status(400).send({ status: false, message: "Company name is missing" });
  }

  try {
    const dbName = await getDatabaseName(companyName);

    if (!dbName) {
      return res.status(400).send({ status: false, message: "Database name is missing" });
    }

    let connections = connection.checkExistingDBConnection(companyName);
    if (!connections.success) {
      connections[companyName] = await connection.getNewDBConnection(companyName, dbName);
    }

    connections[companyName].query("CALL get_department_sections()", (err, result) => {
      if (err) {
        console.error("Procedure Error:", err.sqlMessage);
        setErrorLogs("get_department_sections", "GET", req.headers, err.sqlMessage, null, companyName);
        return res.status(500).send({ status: false, message: "Procedure Error", error: err.sqlMessage });
      }

      if (result && result.length > 0) {
        return res.status(200).send({ status: true, data: result[0] });
      } else {
        return res.status(200).send({ status: false, message: "No data found" });
      }
    });

  } catch (e) {
    console.error("Catch Error:", e.message);
    setErrorLogs("get_department_sections", "GET", req.headers, e.message, null, companyName);
    return res.status(500).send({ status: false, message: "Catch Error", error: e.message });
  }
}

/** */
async function setDepartmentSection(req, res) {
  try {

    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let id_value = req.body.id_value === null || req.body.id_value === 'null' || req.body.id_value === undefined || req.body.id_value === '' ? null : req.body.id_value;
    if (!dbName) {
      return res.status(400).send({ status: false, message: "Database Name is missing" });
    }

    let listOfConnections = connection.checkExistingDBConnection(companyName);

    if (!listOfConnections.success) {

      listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
    }


    listOfConnections[companyName].query(
      "CALL `set_department_section` (?,?,?,?,?)", [id_value, req.body.section_name, req.body.dept_id, req.body.status, req.body.created_by],
      function (err, result) {

        if (err) {
          setErrorLogs("set_department_section", "POST", req.body, err.sqlMessage, null, companyName);
          return res.status(500).send({ status: false, message: 'API call failed', error: err.sqlMessage });
        } else {
          //   console.log("result",result)

          const statuscode = Number(result[0][0].statuscode);
          if (statuscode === 0) {
            return res.send({ status: true, message: result[0][0].message });
          } else {
            return res.send({ status: false, message: result[0][0].message });
          }

        }

      }
    );
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs("set_department_section", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server error', error: e.message });
  }
}

// async function setMlevelConfigurations(req, res) {
//   try {
//     let dbName = await getDatebaseName(req.params.companyName);
//     let companyName = req.params.companyName;

//     console.log("DB Name:", dbName);
//     console.log("Company:", companyName);
//     console.log("Body:", req.body);

//     const levelValue = req.body.level_value;
//     const sodValue = req.body.sod_value;

//     let listOfConnections = {};

//     if (dbName) {

//       listOfConnections = connection.checkExistingDBConnection(companyName);

//       if (!listOfConnections.succes) {
//         listOfConnections[companyName] = await connection.getNewDBConnection(
//           companyName,
//           dbName
//         );
//       }

//       listOfConnections[companyName].query(
//         "CALL set_mlevel_configurations(?, ?)",
//         [levelValue, sodValue],
//         function (err, result) {


//           if (err) {
//             console.error("SQL ERROR:", err);

//             return res.status(500).send({
//               status: false,
//               message: err.sqlMessage || err.message
//             });
//           }

//           console.log("DB Result:", result);

//           if (result && result.length > 0) {
//             return res.send({
//               status: true,
//               data: result[0][0]
//             });
//           } else {
//             return res.send({
//               status: false,
//               message: 'No response from procedure'
//             });
//           }
//         }
//       );

//     } else {
//       return res.send({
//         status: false,
//         message: "Database Name is missing"
//       });
//     }

//   } catch (e) {
//     console.error("CATCH ERROR:", e);

//     return res.status(500).send({
//       status: false,
//       message: e.message
//     });
//   }
// }

async function setMlevelConfigurations(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

    // console.log("DB Name:", dbName);
    // console.log("Company:", companyName);
    // console.log("Body:", req.body);

    const levelValue = Number(req.body.level_value);
    const sodValue = Number(req.body.sod_value);

    if (!dbName) {
      return res.send({
        status: false,
        message: "Database Name is missing"
      });
    }

    let listOfConnections = connection.checkExistingDBConnection(companyName);

    if (!listOfConnections.success) {
      listOfConnections[companyName] = await connection.getNewDBConnection(
        companyName,
        dbName
      );
    }

    listOfConnections[companyName].query(
      "CALL set_mlevel_configurations(?, ?)",
      [levelValue, sodValue],
      function (err, result) {

        if (err) {
          console.error("SQL ERROR:", err);

          return res.status(500).send({
            status: false,
            message: err.sqlMessage || err.message
          });
        }

        console.log("DB Result:", result);

        // MySQL stored procedure result is ALWAYS in result[0]
        const spResult = result?.[0]?.[0];

        return res.send({
          status: true,
          message: spResult?.message || "Processed successfully",
          data: spResult || null
        });
      }
    );

  } catch (e) {
    console.error("CATCH ERROR:", e);

    return res.status(500).send({
      status: false,
      message: e.message
    });
  }
}
async function getMlevelConfigurations(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

    // console.log("DB Name:", dbName);
    // console.log("Company:", companyName);

    let listOfConnections = {};

    if (!dbName) {
      return res.send({
        status: false,
        message: "Database Name is missing"
      });
    }

    listOfConnections = connection.checkExistingDBConnection(companyName);

    if (!listOfConnections.success) {
      listOfConnections[companyName] = await connection.getNewDBConnection(
        companyName,
        dbName
      );
    }

    listOfConnections[companyName].query(
      "CALL get_mlevel_configurations()",
      function (err, result) {

        if (err) {
          console.error("SQL ERROR:", err);

          return res.status(500).send({
            status: false,
            message: err.sqlMessage || err.message
          });
        }

        // console.log("DB Result:", result);

        const rows = result?.[0];

        if (rows && rows.length > 0) {
          return res.send({
            status: true,
            data: rows
          });
        }

        return res.send({
          status: false,
          message: "No data found"
        });
      }
    );

  } catch (e) {
    console.error("CATCH ERROR:", e);

    return res.status(500).send({
      status: false,
      message: e.message
    });
  }
}
async function getActiveLeaveTypesForMlevel(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
    let allValue = Number(req.params.all_value ?? 0);

    // console.log("DB Name:", dbName);
    // console.log("Company:", companyName);

    if (!dbName) {
      return res.send({
        status: false,
        message: "Database Name is missing"
      });
    }

    let listOfConnections = connection.checkExistingDBConnection(companyName);

    if (!listOfConnections.success) {
      listOfConnections[companyName] = await connection.getNewDBConnection(
        companyName,
        dbName
      );
    }

    listOfConnections[companyName].query(
      "CALL get_active_leavetypes_for_mlevel(?)",
      [allValue],
      function (err, result) {

        if (err) {
          console.error("SQL ERROR:", err);

          return res.status(500).send({
            status: false,
            message: err.sqlMessage || err.message
          });
        }

        // console.log("DB Result:", result);

        // MySQL stored procedure result is always in result[0]
        const rows = result?.[0] || [];

        return res.send({
          status: true,
          data: rows,
          message: rows.length > 0 ? "Data fetched successfully" : "No data found"
        });
      }
    );

  } catch (e) {
    console.error("CATCH ERROR:", e);

    return res.status(500).send({
      status: false,
      message: e.message
    });
  }
}

async function getMlevelApprovers(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

    // console.log("DB Name:", dbName);
    // console.log("Company:", companyName);

    if (!dbName) {
      return res.send({
        status: false,
        message: "Database Name is missing"
      });
    }

    let listOfConnections = connection.checkExistingDBConnection(companyName);

    if (!listOfConnections.success) {
      listOfConnections[companyName] = await connection.getNewDBConnection(
        companyName,
        dbName
      );
    }

    listOfConnections[companyName].query(
      "CALL get_mlevel_approvers()",
      function (err, result) {

        if (err) {
          console.error("SQL ERROR:", err);

          return res.status(500).send({
            status: false,
            message: err.sqlMessage || err.message
          });
        }

        // console.log("DB Result:", result);

        // MySQL stored procedure result is always in result[0]
        const rows = result?.[0] || [];

        return res.send({
          status: true,
          data: rows,
          message: rows.length > 0 ? "Data fetched successfully" : "No data found"
        });
      }
    );

  } catch (e) {
    console.error("CATCH ERROR:", e);

    return res.status(500).send({
      status: false,
      message: e.message
    });
  }
}

async function getEmployeesforMlevel(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

    // console.log("DB Name:", dbName);
    // console.log("Company:", companyName);

    if (!dbName) {
      return res.send({
        status: false,
        message: "Database Name is missing"
      });
    }

    let listOfConnections = connection.checkExistingDBConnection(companyName);

    if (!listOfConnections.success) {
      listOfConnections[companyName] = await connection.getNewDBConnection(
        companyName,
        dbName
      );
    }

    listOfConnections[companyName].query(
      "CALL get_employees_for_mlevel()",
      function (err, result) {

        if (err) {
          // console.error("SQL ERROR:", err);

          return res.status(500).send({
            status: false,
            message: err.sqlMessage || err.message
          });
        }

        // console.log("DB Result:", result);

        // MySQL stored procedure result is always in result[0]
        const rows = result?.[0] || [];

        return res.send({
          status: true,
          data: rows,
          message: rows.length > 0 ? "Data fetched successfully" : "No data found"
        });
      }
    );

  } catch (e) {
    // console.error("CATCH ERROR:", e);

    return res.status(500).send({
      status: false,
      message: e.message
    });
  }
}

async function setLeaveApprovalLevel(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

    // console.log("DB Name:", dbName);
    // console.log("Company:", companyName);
    // console.log("Body:", req.body);

    const level_data = JSON.stringify({
      levellist: req.body.levellist
    });

    const created_by_value = Number(req.body.created_by);

    if (!dbName) {
      return res.send({
        status: false,
        message: "Database Name is missing"
      });
    }

    let listOfConnections = connection.checkExistingDBConnection(companyName);

    if (!listOfConnections.success) {
      listOfConnections[companyName] = await connection.getNewDBConnection(
        companyName,
        dbName
      );
    }

    listOfConnections[companyName].query(
      "CALL set_leave_approval_level(?, ?)",
      [level_data, created_by_value],
      function (err, result) {

        if (err) {
          // console.error("SQL ERROR:", err);

          return res.status(500).send({
            status: false,
            message: err.sqlMessage || err.message
          });
        }

        console.log("DB Result:", result);

        // MySQL stored procedure result is ALWAYS in result[0]
        const spResult = result?.[0]?.[0];

        return res.send({
          status: true,
          message: spResult?.message || "The leave approval levels are updated successfully.",
          data: spResult || null
        });
      }
    );

  } catch (e) {
    // console.error("CATCH ERROR:", e);

    return res.status(500).send({
      status: false,
      message: e.message
    });
  }
}
async function getLeaveApprovalLevels(req, res) {
  try {
    console.log(" API HIT: getLeaveApprovalLevels");

    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
    let id =
      req.params.id && req.params.id !== "null"
        ? parseInt(req.params.id)
        : null;


    if (!dbName) {
      return res.send({
        status: false,
        message: "Database name is missing"
      });
    }

    let listOfConnections = connection.checkExistingDBConnection(companyName);

    if (!listOfConnections.succes) {
      listOfConnections[companyName] = await connection.getNewDBConnection(
        companyName,
        dbName
      );
    }

    console.log(" Calling procedure...");

    listOfConnections[companyName].query(
      "CALL get_leave_approval_levels(?)",
      [id],
      function (err, result) {
        if (err) {
          console.error(" SQL ERROR:", err);

          let errorLogArray = [];
          errorLogArray.push("LMSAPI");
          errorLogArray.push("getLeaveApprovalLevels");
          errorLogArray.push("GET");
          errorLogArray.push(JSON.stringify(req.params));
          errorLogArray.push(err.sqlMessage);
          errorLogArray.push(null);
          errorLogArray.push(companyName);
          errorLogArray.push(dbName);
          errorLogs(errorLogArray);

          return res.send({ status: false });
        }

        console.log("RAW RESULT:", result);

        return res.send({
          status: true,
          data: result[0]   // IMPORTANT
        });
      }
    );

  } catch (e) {
    console.error("CATCH ERROR:", e);

    let dbName = await getDatebaseName(req.params.companyName);

    let errorLogArray = [];
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getLeaveApprovalLevels");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(req.params.companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);

    res.send({ status: false });
  }
}

async function revertToOneLevelLeaveApproval(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

    const updated_by_value = req.body.updated_by_value;
    const leavetype_id_value = req.body.leavetype_id_value;

    if (
      updated_by_value === undefined ||
      updated_by_value === null ||
      updated_by_value === ''
    ) {
      return res.send({
        status: false,
        message: "updated_by_value missing in request body"
      });
    }

    if (
      leavetype_id_value === undefined ||
      leavetype_id_value === null ||
      leavetype_id_value === ''
    ) {
      return res.send({
        status: false,
        message: "leavetype_id_value missing in request body"
      });
    }

    if (!dbName) {
      return res.send({
        status: false,
        message: "Database name is missing"
      });
    }

    let listOfConnections =
      connection.checkExistingDBConnection(companyName);

    if (!listOfConnections.succes) {

      listOfConnections[companyName] =
        await connection.getNewDBConnection(
          companyName,
          dbName
        );
    }

    listOfConnections[companyName].query(
      "CALL revert_to_one_level_leave_approval(?, ?)",
      [
        Number(leavetype_id_value),
        Number(updated_by_value)
      ],
      function (err, result) {

        if (err) {

          let errorLogArray = [];

          errorLogArray.push("LMSAPI");
          errorLogArray.push("revertToOneLevelLeaveApproval");
          errorLogArray.push("POST");
          errorLogArray.push(JSON.stringify(req.body));
          errorLogArray.push(err.sqlMessage);
          errorLogArray.push(null);
          errorLogArray.push(companyName);
          errorLogArray.push(dbName);

          errorLogs(errorLogArray);

          return res.send({
            status: false,
            message: err.sqlMessage
          });
        }

        return res.send({
          status: true,
          data: Array.isArray(result[0]) ? result[0] : [result[0]]
        });

      }
    );

  } catch (e) {

    let dbName =
      await getDatebaseName(req.params.companyName);

    let errorLogArray = [];

    errorLogArray.push("LMSAPI");
    errorLogArray.push("revertToOneLevelLeaveApproval");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(req.params.companyName);
    errorLogArray.push(dbName);

    errorLogs(errorLogArray);

    return res.send({
      status: false,
      message: e.message
    });
  }
}
async function getAttendanceApprovalLevels(req, res) {
  try {
    console.log(" API HIT: getAttendanceApprovalLevels");

    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
    let id =
      req.params.id && req.params.id !== "null"
        ? parseInt(req.params.id)
        : null;


    if (!dbName) {
      return res.send({
        status: false,
        message: "Database name is missing"
      });
    }

    let listOfConnections = connection.checkExistingDBConnection(companyName);

    if (!listOfConnections.succes) {
      listOfConnections[companyName] = await connection.getNewDBConnection(
        companyName,
        dbName
      );
    }

    console.log(" Calling procedure...");

    listOfConnections[companyName].query(
      "CALL get_attendance_approval_config()",
      [id],
      function (err, result) {
        if (err) {
          console.error(" SQL ERROR:", err);

          let errorLogArray = [];
          errorLogArray.push("LMSAPI");
          errorLogArray.push("getAttendanceApprovalLevels");
          errorLogArray.push("GET");
          errorLogArray.push(JSON.stringify(req.params));
          errorLogArray.push(err.sqlMessage);
          errorLogArray.push(null);
          errorLogArray.push(companyName);
          errorLogArray.push(dbName);
          errorLogs(errorLogArray);

          return res.send({ status: false });
        }

        console.log("RAW RESULT:", result);

        return res.send({
          status: true,
          data: result[0]   // IMPORTANT
        });
      }
    );

  } catch (e) {
    console.error("CATCH ERROR:", e);

    let dbName = await getDatebaseName(req.params.companyName);

    let errorLogArray = [];
    errorLogArray.push("LMSAPI");
    errorLogArray.push("getAttendanceApprovalLevels");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(req.params.companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);

    res.send({ status: false });
  }
}
async function setAttendanceApprovalConfig(req, res) {
  try {
    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
    if (!dbName) {
      return res.send({

        status: false,
        message: "Database Name is missing"

      });

    }
    const levels_json = JSON.stringify(
      req.body.levels_json
    );
    const attendance_type_id = Number(req.body.attendance_type_id);
    const total_levels = Number(req.body.total_levels);
    const created_by = Number(req.body.created_by);
    let listOfConnections = connection.checkExistingDBConnection(companyName);
    if (!listOfConnections.success) {

      listOfConnections[companyName] =
        await connection.getNewDBConnection(
          companyName,
          dbName
        );

    }
    listOfConnections[companyName].query(

      "CALL set_attendance_approval_config(?,?,?,?)",

      [
        attendance_type_id,
        total_levels,
        levels_json,
        created_by
      ],
      function (err, result) {
        if (err) {
          console.error("SQL ERROR:", err);
          return res.status(500).send({

            status: false,

            message:
              err.sqlMessage ||
              err.message

          });


        } console.log(
          "DB Result:",
          result
        );
        const spResult = result?.[0]?.[0];
        return res.send({

          status: true,

          message: spResult?.message || "Attendance approval levels saved successfully.",
          data: spResult || null

        });
      });
  }

  catch (e) {
    console.error("setAttendanceApprovalConfig ERROR:", e);
    return res.status(500).send({ status: false, message: e.message });
  }

}
