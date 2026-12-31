const bodyParser = require("body-parser");
const express = require("express");
const fs = require("fs");
const path = require("path");
const fileUpload = require("express-fileupload");
const nodemailer = require("nodemailer");
var common = require('./common-server');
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
const apiType = "Timesheet_Api";
var save_success = "Data saved successfully.";
var get_success = "Data fetched successfully.";
var no_data = "No data found.";
var no_response = "there is no response from api call.";
var procedure_error = "Procedure execution failed.";
var catch_error = "Internal server catch error.";

module.exports = {
  setTimesheetClient,
  getTimesheetClients,
  getTimesheetEntry,
  getTimesheetAllProjects,
  getTimesheet_AllTasks,
  setTimesheet_Task,
  setTimesheet_TaskAssign,
  getEmployeesProjectAssignmentHistory,
  getEmployeesForProjectAssignment,
  setTimesheet_employeeProjectMapping,
  getManagersList,
  setTimesheetProjects,
  getTimesheet_ActiveProjects,
  getTimesheet_TaskListByProjectId,
  getEmployeesForTaskAssignment,
  getEmployeesTaskAssignmentHistory,
  getTimesheet_RuleValue,
  getTimesheet_TaskCumulativeHours,
  setEmployeeTimesheetSubmission,
  getTasksForEmployee,
  setTimesheet_Status,
  getPendingTimesheetsForApproval,
  getTimesheet_History,
  getTimesheet_HistoryForProjectManager,
  getTimesheet_DefaultersList,
  getTimesheetProjectsByEmpid,
  getProjectRoles,
  setTimesheetProjectRole,
  getTimesheetRuleValues,
  timesheetNotificationEmail,
  getTimesheetProjectsByManager,
  getProjectListByClientId,
  getTimesheetProjectsSummaryReportForSuperadmin,
  getTimesheetProjectsSummaryReportForManager,
  getTimesheetProjectsDetailedReport,
  getTimesheetProjectsSummaryReportForEmployee,
  getTimesheetProjectsDetailedReportForEmployee,
  getTimesheetEffortVarianceReportForManager,
  getTimesheetAttendanceHoursAndFlagValue,
  getTimesheetSuperadminDashboard,
  getTimesheetTaskSelectionRuleValue,
  getTimesheetProjectsDetailedReportWithoutTasks,
  getTimesheetManagerDashboard,
  getTimesheetEmployeeDashboard,
  getEmpoyeePendingTimesheetsCount,
  getEmpoyeeTimesheetProjectsAndTasks,
  getallemployeeslistByManagerId,
  getActiveEmployeesList,
  getInactiveEmployeesList,
  getInactiveEmpTimesheetHistory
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

/** common query execution function */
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
          setErrorLogs(apiType, procedureName, methodType, req.body, err.sqlMessage, null, companyName);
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

/** set Timesheet Client **/
async function setTimesheetClient(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [
      value.id,
      value.client_name,
      value.client_contact_name,
      value.client_contact_designation,
      value.client_contact_number,
      value.client_contact_email,
      value.client_address,
      value.country,
      value.state,
      value.city,
      value.zipcode,
      value.status,
      value.client_start_date,
      null,
      value.created_by,
      null,
      value.updated_by
    ];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'set_timesheet_client(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
      parameters,
      procedureName: 'set_timesheet_client',
      methodType: 'POST',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_clients", "GET", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}


/*** get timesheet client list */
async function getTimesheetClients(req, res) {
  try {
    const companyName = req.body.companyName;
    const parameters = [req.body.id, req.body.status];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_timesheet_clients(?,?)',
      parameters,
      procedureName: 'get_timesheet_clients',
      methodType: 'POST',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.send({ status: false, data: [] });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_clients", "GET", req.body, e.message, null, req.body.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}


/* get managers list*/
async function getManagersList(req, res) {
  try {
    const companyName = req.params.companyName;
    const parameters = [];


    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_reporting_managers_list()',
      parameters,
      procedureName: 'get_reporting_managers_list',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.send({ status: false, data: [] });
    }

  } catch (e) {
    setErrorLogs(apiType, "get_reporting_managers_list", "GET", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }

}
/** set Timesheet Project **/
async function setTimesheetProjects(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [
      value.id_value,
      value.name_value,
      value.teamsize_value,
      value.clientid_value,
      value.estimated_efforts_value,
      value.start_date_value,
      value.end_date_value,
      value.budget_value,
      value.description_value,
      value.status_value,
      value.created_by_value,
      value.updated_by_value,
      value.manager_id_value,
      value.is_billable_value,
      value.worktype_value,
      value.hours_value,
    ];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'set_timesheet_project(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
      parameters,
      procedureName: 'set_timesheet_project',
      methodType: 'POST',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "set_timesheet_project", "GET", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }

}

/*** get timesheet all projects */
async function getTimesheetAllProjects(req, res) {
  try {
    const companyName = req.body.companyName;
    const parameters = [req.body.id];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_timesheet_all_projects(?)',
      parameters,
      procedureName: 'get_timesheet_all_projects',
      methodType: 'POST',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.send({ status: false, data: [] });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_all_projects", "GET", req.body, e.message, null, req.body.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

/** set Timesheet Client **/
async function setTimesheet_Task(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [
      value.id_value,
      value.project_id_value,
      value.taskname_value,
      value.start_date_value,
      value.end_date_value,
      value.task_hours_value,
      value.task_status_value,
      value.created_by_value,
      value.updated_by_value,
    ];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'set_timesheet_task(?,?,?,?,?,?,?,?,?)',
      parameters,
      procedureName: 'set_timesheet_task',
      methodType: 'POST',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }
  } catch (e) {
    setErrorLogs(apiType, "set_timesheet_task", "GET", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

/*** get timesheet all tasks */
async function getTimesheet_AllTasks(req, res) {
  try {
    const companyName = req.params.companyName;
    const parameters = [req.params.id];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_timesheet_all_tasks(?)',
      parameters,
      procedureName: 'get_timesheet_all_tasks',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.send({ status: false, data: [] });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_all_tasks", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

/** set Timesheet Client **/
async function setTimesheet_TaskAssign(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [
      value.id_value,
      value.project_id_value,
      value.task_id_value,
      value.empid_value,
      value.mapping_status_value,
      value.action_by_value,
      value.edit_delete_flag,
    ];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'set_timesheet_task_assign(?,?,?,?,?,?,?)',
      parameters,
      procedureName: 'set_timesheet_task_assign',
      methodType: 'POST',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }
  } catch (e) {
    setErrorLogs(apiType, "set_timesheet_task_assign", "POST", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getEmployeesTaskAssignmentHistory(req, res) {
  try {
    const companyName = req.params.companyName;
    const parameters = [req.params.id];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_timesheet_task_assigned_employees(?)',
      parameters,
      procedureName: 'get_timesheet_task_assigned_employees',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.send({ status: false, data: [] });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_task_assigned_employees", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}


async function getEmployeesProjectAssignmentHistory(req, res) {
  try {
    const companyName = req.params.companyName;
    const parameters = [req.params.id];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_employees_project_assignment_history(?)',
      parameters,
      procedureName: 'get_employees_project_assignment_history',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.send({ status: false, data: [] });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_employees_project_assignment_history", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}


async function getEmployeesForProjectAssignment(req, res) {
  try {
    const companyName = req.params.companyName;
    const parameters = [req.params.projectId];
    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_employees_for_project_assignment(?)',
      parameters,
      procedureName: 'get_employees_for_project_assignment',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.send({ status: false, data: [] });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_employees_for_project_assignment", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function setTimesheet_employeeProjectMapping(req, res) {
  try {
    const companyName = req.body.companyName;
    const mappingData = req.body.mapping_data;
    const parameters = [JSON.stringify(mappingData)];
    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'set_timesheet_employee_project_mapping(?)',
      parameters,
      procedureName: 'set_timesheet_employee_project_mapping',
      methodType: 'POST',
      apiType
    });
    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }
  } catch (e) {
    setErrorLogs(apiType, "set_timesheet_employee_project_mapping", "GET", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getTimesheet_ActiveProjects(req, res) {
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
      const db = listOfConnections[companyName];

      db.query(
        `SELECT p.id , p.project_code,p.name as project_name, p.status, p.start_date, p.end_date FROM timesheet_projects p WHERE  p.status != 'Completed'`, [],
        async function (err, result) {
          if (err) {
            res.status(500).send({ status: false, message: procedure_error });
            setErrorLogs(apiType, "getTimesheet_ActiveProjects", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.status(200).send({ status: true, data: result });
            } else {
              res.status(200).send({ status: false, message: no_data });
            }
          }
        });
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_active_projects", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getProjectListByClientId(req, res) {
  try {
    const companyName = req.params.companyName;
    const client_id_value = req.params.clientId;
    const parameters = [client_id_value];
    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_timesheet_projects_by_client(?)',
      parameters,
      procedureName: 'get_timesheet_projects_by_client',
      methodType: 'POST',
      apiType
    });
    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_projects_by_client", "GET", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}


async function getTimesheet_TaskListByProjectId(req,res){
     let companyName = req.params.companyName;
      try {
          let pid = req.params.pid;
          if(pid=== 'null' || pid === undefined){
            pid = null;
          }
          let results = await common.execProcedureOnDb('get_timesheet_tasklist_by_projectid',
            // {pid:req.params.pid}
           { pid },companyName);
          if(results.err) res.send({ status: false, message: results.err});    
          else if(results.result )  res.send({ data: results.result,status: true });
      }
      catch(e){
          await common.setErrorLogs(apiType,'getTimesheet_TaskListByProjectId','get',req.params, e.message,null,companyName,null);
          res.send({status: false,Message:e.message});
      }
}


async function getTimesheet_TaskListByProjectId_old(req, res) {
  try {
    let companyName = req.params.companyName;
    let projectId = req.params.pid;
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
      const db = listOfConnections[companyName];

      db.query(
        `SELECT t.id, t.taskname, t.task_hours, t.task_status
          FROM timesheet_tasks t
          WHERE t.project_id = ?`, [projectId],
        async function (err, result) {
          if (err) {
            res.status(500).send({ status: false, message: procedure_error });
            setErrorLogs(apiType, "getTimesheet_TaskListByProjectId", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.status(200).send({ status: true, data: result });
            } else {
              res.status(200).send({ status: false, message: no_data });
            }
          }
        });
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    setErrorLogs(apiType, "getTimesheet_TaskListByProjectId", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getEmployeesForTaskAssignment(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [value.projectid, value.rmid, value.task_id_value];
    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_employees_for_task_assignment(?,?,?)',
      parameters,
      procedureName: 'get_employees_for_task_assignment',
      methodType: 'POST',
      apiType
    });
    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_employees_for_task_assignment", "GET", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

/*** new -------- */

async function getTimesheet_RuleValue(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [value.rule_name];
    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_timesheet_rule_value(?)',
      parameters,
      procedureName: 'get_timesheet_rule_value',
      methodType: 'POST',
      apiType
    });
    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_rule_value", "GET", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getTimesheet_TaskCumulativeHours(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [value.projectid, value.taskid, value.emp_id];
    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_timesheet_task_cumulative_hours(?,?,?)',
      parameters,
      procedureName: 'get_timesheet_task_cumulative_hours',
      methodType: 'POST',
      apiType
    });
    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_task_cumulative_hours", "POST", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function setEmployeeTimesheetSubmission(req, res) {
  try {
    const companyName = req.body.companyName;
    const mappingData = req.body.timesheet_data;
    const emailData = req.body.emailData
    const parameters = [JSON.stringify(mappingData)];
    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'set_employee_timesheet_submission(?)',
      parameters,
      procedureName: 'set_employee_timesheet_submission',
      methodType: 'POST',
      apiType
    });
    if (success) {
      //  If result exists and has data, send it; otherwise, send default success
      const dataToSend = (result && result[0] && result[0].length > 0)
        ? result[0]
        : [{ successstate: 0, message: 'Data updated successfully.' }];

      res.send({ status: true, data: dataToSend });
      timesheetEntryEmail(emailData);

    } else {
      res.status(500).send({ status: false, message: no_response });
    }
  } catch (e) {
    setErrorLogs(apiType, "set_employee_timesheet_submission", "POST", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}


async function getTasksForEmployee(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [value.projectid, value.emp_id];
    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_tasks_for_employee(?,?)',
      parameters,
      procedureName: 'get_tasks_for_employee',
      methodType: 'POST',
      apiType
    });
    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_tasks_for_employee", "POST", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function setTimesheet_Status(req, res) {
  try {
    const companyName = req.body.companyName;
    const mappingData = req.body.approval_data;
    const rmId = req.body.updatedby;
    const parameters = [JSON.stringify(mappingData), rmId];
    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'set_timesheet_status(?,?)',
      parameters,
      procedureName: 'set_timesheet_status',
      methodType: 'POST',
      apiType
    });
    if (success && result && result[0].length > 0) {
 //     console.log("ressss", result)
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }
  } catch (e) {
    setErrorLogs(apiType, "set_employee_timesheet_submission", "GET", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getPendingTimesheetsForApproval(req, res) {
  try {
    const companyName = req.params.companyName;
    const parameters = [req.params.rmid];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_pending_timesheets_for_approval(?)',
      parameters,
      procedureName: 'get_pending_timesheets_for_approval',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.send({ status: false, data: [] });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_pending_timesheets_for_approval", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}


// async function getTimesheet_History(req, res) {
//   try {
//     const companyName = req.body.companyName;
//     const value = req.body;
//     const parameters = [value.rmid, value.emp_id, value.fromDate, value.toDate];
//     const { success, result } = await executeProcedure({
//       req,
//       res,
//       companyName,
//       procedure: 'get_timesheet_history(?,?,?,?)',
//       parameters,
//       procedureName: 'get_timesheet_history',
//       methodType: 'POST',
//       apiType
//     });
//     if (success && result && result[0].length > 0) {
//       res.send({ status: true, data: result[0] });
//     } else if (success) {
//       res.status(200).send({ status: false, message: no_response });
//     }
//   } catch (e) {
//     setErrorLogs(apiType, "get_timesheet_history", "POST", req.body, e.message, null, req.params.companyName);
//     return res.status(500).send({ status: false, message: catch_error });
//   }
// }
async function getTimesheet_History(req, res) {
  try {
    const companyName = req.body.companyName;
    let { rmid, emp_id, fromDate, toDate } = req.body;

    if (rmid && emp_id) rmid = 0;

    const parameters = [rmid || 0, emp_id || 0, fromDate, toDate];

    const { success, result } = await executeProcedure({
      companyName,
      procedure: 'get_timesheet_history(?,?,?,?)',
      parameters,
      procedureName: 'get_timesheet_history',
      methodType: 'POST',
      apiType
    });

    // if (success) {
    //   const allRecords = result?.[0] ?? [];
    //   console.log("All records from DB:", allRecords);

    //   const data = allRecords.filter(record => {
    //     const statusField =
    //       record.status ??
    //       record.timesheet_status ??
    //       record.submission_status ?? '';
    //     const statusLower = statusField.toString().trim().toLowerCase();
    //     console.log("Record status:", statusField, "->", statusLower);
    //     return statusLower === 'approved' || statusLower === 'rejected';
    //   });

    //   console.log("Filtered data:", data);

    //   return res.status(200).json({ status: true, data });
    // } else {
    //   return res.status(200).json({ status: true, data: [] });
    // }
   if (success && result && result[0].length > 0) {
  return res.status(200).json({ status: true, data: result[0] });
} else {
  return res.status(200).json({ status: true, data: [] });
}

  } catch (e) {
    console.error("get_timesheet_history error:", e);
    setErrorLogs(
      apiType,
      "get_timesheet_history",
      "POST",
      req.body,
      e.message,
      null,
      req.body.companyName
    );
    return res.status(500).json({ status: false, message: "Internal server catch error." });
  }
}


async function getTimesheet_HistoryForProjectManager(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [value.projectid, value.fromdate, value.todate];
    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_timesheet_history_for_project_manager(?,?,?)',
      parameters,
      procedureName: 'get_timesheet_history_for_project_manager',
      methodType: 'POST',
      apiType
    });
    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_history_for_project_manager", "POST", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getTimesheet_DefaultersList(req, res) {
  try {
    const companyName = req.params.companyName;
    const parameters = [req.params.rmid];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_timesheet_defaulters_list(?)',
      parameters,
      procedureName: 'get_timesheet_defaulters_list',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.send({ status: false, data: [] });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_defaulters_list", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getTimesheetEntry(req, res) {
  try {

    let companyName = req.body.data.companyName;
    const { employeeId, fromDate, toDate } = req.body.data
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
      const db = listOfConnections[companyName];

      db.query(
        `SELECT DISTINCT worked_date 
         FROM timesheet_employee_submission 
         WHERE empid = ? 
           AND worked_date BETWEEN ? AND ?`,
        [employeeId, fromDate, toDate],
        async function (err, result) {
          if (err) {
            res.status(500).send({ status: false, message: procedure_error });
            setErrorLogs(apiType, "getTimesheetEntry", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.status(200).send({ status: true, data: result });
            } else {
              res.status(200).send({ status: false, message: no_data });
            }
          }
        });
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    setErrorLogs(apiType, "getTimesheetEntry", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getTimesheetProjectsByEmpid(req, res) {
  try {
    const companyName = req.params.companyName;
    const parameters = [req.params.empid];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_timesheet_projects_by_empid(?)',
      parameters,
      procedureName: 'get_timesheet_projects_by_empid',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.send({ status: false, data: [] });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_projects_by_empid", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

/****/
async function setTimesheetProjectRole(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [
      value.id_value,
      value.role_name_value,
      value.created_by_value,
      value.updated_by_value,
    ];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'set_timesheet_project_role(?,?,?,?)',
      parameters,
      procedureName: 'set_timesheet_project_role',
      methodType: 'POST',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }
  } catch (e) {
    setErrorLogs(apiType, "set_timesheet_project_role", "POST", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getProjectRoles(req, res) {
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
      const db = listOfConnections[companyName];

      db.query(
        `select r.id, r.role_name from timesheet_project_roles r;`, [],
        async function (err, result) {
          if (err) {
            res.status(500).send({ status: false, message: procedure_error });
            setErrorLogs(apiType, "getProjectRoles", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.status(200).send({ status: true, data: result });
            } else {
              res.status(200).send({ status: false, message: no_data });
            }
          }
        });
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    setErrorLogs(apiType, "getProjectRoles", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}


async function getTimesheetRuleValues(req, res) {
  try {
    const companyName = req.params.companyName;
    const parameters = [];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_timesheet_rule_values()',
      parameters,
      procedureName: 'get_timesheet_rule_values',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.send({ status: false, data: [] });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_rule_values", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function timesheetNotificationEmail(req, res) {
  const employees = req.body.employeeList;
  const { rmName, designation } = req.body;

  // Filter only employees with valid email
  const grouped = {};
  for (const entry of employees) {
    const email = entry.emp_email?.trim();
    if (!email) continue;

    if (!grouped[email]) {
      grouped[email] = {
        empname: entry.empname,
        emp_email: email,
        dates: [],
      };
    }

    // Format date: dd-mm-yyyy
    const d = new Date(entry.default_date);
    const formattedDate =
      (d.getDate() < 10 ? "0" : "") + d.getDate() + "-" +
      (d.getMonth() + 1 < 10 ? "0" : "") + (d.getMonth() + 1) + "-" +
      d.getFullYear();

    grouped[email].dates.push(formattedDate);
  }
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

  for (const emp of Object.values(grouped)) {
    const html = `<html>
      <head><title>Email Notification</title></head>
      <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
        <div>
          <p style="color:black">Dear <strong>${emp.empname},</strong></p>
          <p style="color:black">This mail is to inform you that your timesheet for the following dates has not been submitted:</p>
          <p style="color:black"><strong>${emp.dates.join(', ')}</strong></p>
          <p style="color:black">Please ensure that your timesheet is filled out and submitted as soon as possible to avoid any delays in processing.</p>
          <br>
          <p style="color:black; margin: 0; line-height: 1.2;">Best Regards,</p>
          <p style="color:black; margin: 0; line-height: 1.2;">${rmName}</p>
          <p style="color:black; margin: 0; line-height: 1.2;">${designation}</p>
        </div>
      </body>
    </html>`;

    const mailOptions = {
      from: "no-reply@spryple.com",
      to: emp.emp_email,
      subject: "Action Required: Timesheet Not Submitted",
      html,
    };

    try {
      await transporter.sendMail(mailOptions);
      console.log("Mail sent to", emp.emp_email);
    } catch (err) {
      console.error("Failed to send to", emp.emp_email, err);
    }
  }

  return res.status(200).json({ status: true, message: "Emails sent successfully." });
}


function timesheetEntryEmail(emailData) {
  let workedDate =
    (new Date(emailData.date).getDate() < 10
      ? "0" + new Date(emailData.date).getDate()
      : new Date(emailData.date).getDate()) +
    "-" +
    (new Date(emailData.date).getMonth() + 1 < 10
      ? "0" + (new Date(emailData.date).getMonth() + 1)
      : new Date(emailData.date).getMonth() + 1) +
    "-" +
    new Date(emailData.date).getFullYear();

  try {
    let rmEmail = emailData.rm_email;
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
       <title>Email Notification</title></head>
       <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
       <div>
     
       <p style="color:black">Dear <strong> ${emailData.rm_name},</strong></p>
   
       <p style="color:black">The <strong> ${emailData.emp_name} </strong> has submitted timesheet for <strong>${workedDate}</strong>. Please review the timesheet at your earliest convenience.</p>
       <br>
       <p style="color:black; font-size:14px ">Note: This is an automated message, so please do not reply.</p>

       <p style="color:black; margin: 0; line-height: 1.2;padding-top:5px">Best Regards,</p>
        <p style="color:black; margin: 0; line-height: 1.2;">${emailData.emp_name}</p>
       <p style="color:black; margin: 0; line-height: 1.2;">${emailData.emp_designation}</p>

       </div>
       </body>
       </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: rmEmail,
      //cc:reportingemail!=null?reportingemail:'',
      subject: "Timesheet Submission for" + " " + workedDate + " - " + emailData.emp_name,
      html: html,
    };

    transporter.sendMail(mailOptions, async function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("Timesheet Entry Request Email :", e);
  }
}

async function getTimesheetProjectsByManager(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [value.pmid, value.rmid];
    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_timesheet_projects_by_manager(?,?)',
      parameters,
      procedureName: 'get_timesheet_projects_by_manager',
      methodType: 'POST',
      apiType
    });
    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_projects_by_manager", "POST", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getTimesheetProjectsSummaryReportForSuperadmin(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [value.clientid, value.projectid, value.fromdate, value.todate, value.status_value];
    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_timesheet_projects_summary_report_for_superadmin(?,?,?,?,?)',
      parameters,
      procedureName: 'get_timesheet_projects_summary_report_for_superadmin',
      methodType: 'POST',
      apiType
    });
    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_data });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_projects_summary_report_for_superadmin", "POST", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getTimesheetProjectsSummaryReportForManager(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [value.projectid, value.managerid, value.fromdate, value.todate, value.status_value];
    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_timesheet_projects_summary_report_for_manager(?,?,?,?,?)',
      parameters,
      procedureName: 'get_timesheet_projects_summary_report_for_manager',
      methodType: 'POST',
      apiType
    });
    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_data });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_projects_summary_report_for_manager", "POST", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getTimesheetProjectsDetailedReport(req, res) {
  try {
    const companyName = req.params.companyName;
    const value = req.params;
    const parameters = [value.projectid, value.managerid];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_timesheet_projects_detailed_report(?,?)',
      parameters,
      procedureName: 'get_timesheet_projects_detailed_report',
      methodType: 'POST',
      apiType
    });
    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_data });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_projects_detailed_report", "POST", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getTimesheetProjectsSummaryReportForEmployee(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [value.projectid, value.emp_id, value.fromdate, value.todate];
    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_timesheet_projects_summary_report_for_employee(?,?,?,?)',
      parameters,
      procedureName: 'get_timesheet_projects_summary_report_for_employee',
      methodType: 'POST',
      apiType
    });
    if (success && result && result[0].length > 0) {
      const fullData = result[0];

      // Filter logic based on worked_hours > 0
      const filteredData = fullData.filter(item => {
        const workedHours = parseFloat(item.worked_hours || '0');
        return workedHours > 0;
      });

      res.send({ status: true, data: filteredData });
    } else if (success) {
      res.status(200).send({ status: false, message: no_data });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_projects_summary_report_for_employee", "POST", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getTimesheetProjectsDetailedReportForEmployee(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [value.projectid, value.taskid, value.emp_id];
    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_timesheet_projects_detailed_report_for_employee(?,?,?)',
      parameters,
      procedureName: 'get_timesheet_projects_detailed_report_for_employee',
      methodType: 'POST',
      apiType
    });
    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_data });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_projects_detailed_report_for_employee", "POST", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}


async function getTimesheetEffortVarianceReportForManager(req, res) {
  try {
    const companyName = req.params.companyName;
    const parameters = [req.params.projectId];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_timesheet_effort_variance_report_for_manager(?)',
      parameters,
      procedureName: 'get_timesheet_effort_variance_report_for_manager',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.send({ status: false, data: [] });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_effort_variance_report_for_manager", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getTimesheetAttendanceHoursAndFlagValue(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [value.emp_id, value.workeddate];
    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_timesheet_attendance_hours_and_flag_value(?,?)',
      parameters,
      procedureName: 'get_timesheet_attendance_hours_and_flag_value',
      methodType: 'POST',
      apiType
    });
    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_data });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_attendance_hours_and_flag_value", "POST", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getTimesheetSuperadminDashboard(req, res) {
  try {
    const companyName = req.query.companyName;
    const parameters = [req.query.fromDate, req.query.toDate,];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_timesheet_superadmin_dashboard(?,?)',
      parameters,
      procedureName: 'get_timesheet_superadmin_dashboard',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result });
    } else if (success) {
      res.send({ status: false, data: [] });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_superadmin_dashboard", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getTimesheetTaskSelectionRuleValue(req, res) {
  try {
    const companyName = req.query.companyName;
    const parameters = [];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_timesheet_task_selection_rule_value()',
      parameters,
      procedureName: 'get_timesheet_task_selection_rule_value',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.send({ status: false, data: [] });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_task_selection_rule_value", "GET", req.query, e.message, null, req.query.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getTimesheetProjectsDetailedReportWithoutTasks(req, res) {
  try {
    const companyName = req.query.companyName;
    const parameters = [req.query.projectId, req.query.managerId,];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_timesheet_projects_detailed_report_without_tasks(?,?)',
      parameters,
      procedureName: 'get_timesheet_projects_detailed_report_without_tasks',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.send({ status: false, data: [] });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_projects_detailed_report_without_tasks", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getTimesheetManagerDashboard(req, res) {
  try {
    const companyName = req.params.companyName;
    const parameters = [req.params.managerId, req.params.fromDate, req.params.toDate];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_timesheet_manager_dashboard(?,?,?)',
      parameters,
      procedureName: 'get_timesheet_manager_dashboard',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result });
    } else if (success) {
      res.send({ status: false, data: [] });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_manager_dashboard", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getTimesheetEmployeeDashboard(req, res) {
  try {
    const companyName = req.params.companyName;
    const parameters = [req.params.empid, req.params.fromDate, req.params.toDate];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_timesheet_employee_dashboard(?,?,?)',
      parameters,
      procedureName: 'get_timesheet_employee_dashboard',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.send({ status: false, data: [] });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_timesheet_employee_dashboard", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getEmpoyeePendingTimesheetsCount(req, res) {
  try {
    const companyName = req.params.companyName;
    const parameters = [req.params.empid, req.params.fromDate, req.params.toDate];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_empoyee_pending_timesheets_count(?,?,?)',
      parameters,
      procedureName: 'get_empoyee_pending_timesheets_count',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.send({ status: false, data: [] });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_empoyee_pending_timesheets_count", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}


async function getEmpoyeeTimesheetProjectsAndTasks(req, res) {
  try {
    const companyName = req.params.companyName;
    const parameters = [req.params.empid, req.params.fromDate, req.params.toDate];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_empoyee_timesheet_projects_and_tasks(?,?,?)',
      parameters,
      procedureName: 'get_empoyee_timesheet_projects_and_tasks',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result });
    } else if (success) {
      res.send({ status: false, data: [] });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_empoyee_timesheet_projects_and_tasks", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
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
async function getActiveEmployeesList(req, res) {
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

      const conn = listOfConnections[companyName]; 

      let rmid = Number(req.params.rmid) || 0;
      let emp_id = Number(req.params.emp_id) || 0;

      conn.query(
        "CALL get_active_employees_list(?, ?)",  
        [rmid, emp_id],
        function (err, result) {

          if (err) {
            console.log("get_active_employees_list error", err);

            return res.send({
              status: false,
              message: "UnableToRequest"
            });
          }

          return res.send({
            status: true,
            data: result[0] || []   
          });

        }
      );

    } else {
      res.send({
        status: false,
        message: "Database Name is missed"
      });
    }

  } catch (e) {
    console.log("Catch Error", e);
    res.send({
      status: false,
      message: "Server Error"
    });
  }
}
async function getInactiveEmployeesList(req, res) {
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

      // handle locationId
      // let locationId = null;
      // if (req.params.locationId && req.params.locationId !== 'null') {
      //   locationId = parseInt(req.params.locationId);
      // }
        let rmid = req.params.rmid ? parseInt(req.params.rmid) : 0;

      // Employee ID (0 = all)
      let emp_id = req.params.emp_id ? parseInt(req.params.emp_id) : 0;

      listOfConnections[companyName].query(
        "CALL get_inactive_emps_list(?,?)",
        [rmid, emp_id],
        // [locationId],  // always pass a parameter
        function (err, result) {

          if (err) {
            console.log("get_inactive_emps_list error", err);

            res.send({
              status: false,
              message: "UnableToRequest"
            });

          } else {

            res.send({
              status: true,
              data: (result && result.length > 0) ? result[0] : []
            });

          }

        }
      );

    } else {
      res.send({
        status: false,
        message: "Database Name is missed"
      });
    }

  } catch (e) {
    console.log("Catch Error", e);
    res.send({
      status: false,
      message: "Server Error"
    });
  }
}
// async function getInactiveEmployeesList(req, res) {
//   try {

//     let dbName = await getDatebaseName(req.params.companyName);
//     let companyName = req.params.companyName;

//     let listOfConnections = {};

//     if (dbName) {

//       listOfConnections = connection.checkExistingDBConnection(companyName);

//       if (!listOfConnections.succes) {
//         listOfConnections[companyName] = await connection.getNewDBConnection(
//           companyName,
//           dbName
//         );
//       }

//       // RM ID (must come from params or body)
//       let rmid = req.params.rmid ? parseInt(req.params.rmid) : 0;

//       // Employee ID (0 = all)
//       let emp_id = req.params.emp_id ? parseInt(req.params.emp_id) : 0;

//       listOfConnections[companyName].query(
//         "CALL get_inactive_emps_list(?,?)",
//         [rmid, emp_id],
//         function (err, result) {

//           if (err) {
//             console.log("get_inactive_emps_list error", err);

//             res.send({
//               status: false,
//               message: "UnableToRequest"
//             });

//           } else {

//             res.send({
//               status: true,
//               data: (result && result.length > 0) ? result[0] : []
//             });

//           }

//         }
//       );

//     } else {
//       res.send({
//         status: false,
//         message: "Database Name is missed"
//       });
//     }

//   } catch (e) {
//     console.log("Catch Error", e);
//     res.send({
//       status: false,
//       message: "Server Error"
//     });
//   }
// }
async function getInactiveEmpTimesheetHistory(req, res) {
  try {
    const companyName = req.body.companyName;
    let { rmid, emp_id, fromDate, toDate } = req.body;

    // If both provided → prioritize employee view
    if (rmid && emp_id) rmid = 0;

    const parameters = [
      rmid || 0,
      emp_id || 0,
      fromDate,
      toDate
    ];

    const { success, result } = await executeProcedure({
      companyName,
      procedure: 'get_inactive_emp_timesheet_history(?,?,?,?)', 
      parameters,
      procedureName: 'get_inactive_emp_timesheet_history',
      methodType: 'POST',
      apiType
    });

    if (success && result && result[0].length > 0) {
      return res.status(200).json({
        status: true,
        data: result[0]
      });
    } else {
      return res.status(200).json({
        status: true,
        data: []
      });
    }

  } catch (e) {
    console.error("get_inactive_emp_timesheet_history error:", e);

    setErrorLogs(
      apiType,
      "get_inactive_emp_timesheet_history",
      "POST",
      req.body,
      e.message,
      null,
      req.body.companyName
    );

    return res.status(500).json({
      status: false,
      message: "Internal server catch error."
    });
  }
}