
var bodyParser = require("body-parser");
var https = require("https");
const fs = require("fs");
var express = require("express");
// const helmet = require('helmet');
const app = new express();
// router.use(helmet());
var path = require("path");
var fileUpload = require("express-fileupload");

app.use(
  bodyParser.urlencoded({
    limit: "50mb",
    extended: true,
  })
);
var connection = require("../config/databaseConnection");
var con = connection.switchDatabase();
async function getmainconnection() {
  con = await connection.switchDatabase();
}
getmainconnection();
const _ = require("underscore");
const async = require("async");

const jwt = require("jsonwebtoken");
app.use(bodyParser.json({ limit: "50mb" }));
app.use(fileUpload());
app.all("*", function (req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Referrer-Policy", "strict-origin-when-cross-origin");
  res.header("Access-Control-Allow-Headers", "*");
  res.header("Access-Control-Allow-Methods", "*");
  return next();
});
const router = express.Router();
var timesheet = require("../timesheet-server");
module.exports = router;

function verifyJWTToken(req, res, next) {
  const jwtToken = req.headers.authorization ? req.headers.authorization : null;
  if (jwtToken) {
    let token = jwtToken;
    jwt.verify(token, require("../jwtSecret"), (err, data) => {
      if (err) {
        return res.send({
          statuscode: 401,
          status: false,
          message: "In-valid Token",
        });
      }
      next();
    });
  } else {
    res.send({ statuscode: 403, status: false, message: "Token is required" });
  }
}


/**************************** Timesheet API routing start */

router.post("/setTimesheetClient",verifyJWTToken, function (req, res) {
    timesheet.setTimesheetClient(req, res);
});

router.post("/getTimesheetClients",verifyJWTToken, function (req, res) {
  timesheet.getTimesheetClients(req, res);
});

router.post("/getTimesheetEntry", verifyJWTToken, function (req, res) {
  timesheet.getTimesheetEntry(req, res);
});


router.get("/getTimesheetAllTasks/:id/:companyName",verifyJWTToken, function (req, res) {
  timesheet.getTimesheet_AllTasks(req, res);
});

router.post("/setTimesheetTask",verifyJWTToken, function (req, res) {
  timesheet.setTimesheet_Task(req, res);
});

router.get("/getEmployeesForProjectAssignment/:projectId/:companyName",verifyJWTToken, function (req, res) {
  timesheet.getEmployeesForProjectAssignment(req, res);
});

router.get("/getEmployeesProjectAssignmentHistory/:id/:companyName",verifyJWTToken, function (req, res) {
  timesheet.getEmployeesProjectAssignmentHistory(req, res);
});

router.post("/setTimesheetEmployeeProjectMapping",verifyJWTToken, function (req, res) {
  timesheet.setTimesheet_employeeProjectMapping
  (req, res);
});

router.post("/setTimesheetTaskAsign",verifyJWTToken, function (req, res) {
  timesheet.setTimesheet_TaskAssign(req, res);
});

router.get("/getManagersList/:companyName",verifyJWTToken, function (req, res) {
  timesheet.getManagersList(req, res);
});

router.post("/setTimesheetProjects", verifyJWTToken,function (req, res) {
  timesheet.setTimesheetProjects(req, res);
});

router.post("/getTimesheetAllProjects",verifyJWTToken, function (req, res) {
  timesheet.getTimesheetAllProjects(req, res);
});

router.get("/getTimesheetActiveProjects/:companyName",verifyJWTToken, function (req, res) {
  timesheet.getTimesheet_ActiveProjects(req, res);
});

router.get("/getTimesheetTaskListByProjectId/:pid/:companyName",verifyJWTToken, function (req, res) {
  timesheet.getTimesheet_TaskListByProjectId(req, res);
});

router.post("/getEmployeesForTaskAssignment",verifyJWTToken, function (req, res) {
  timesheet.getEmployeesForTaskAssignment(req, res);
});

router.get("/getEmployeesTaskAssignmentHistory/:id/:companyName",verifyJWTToken, function (req, res) {
  timesheet.getEmployeesTaskAssignmentHistory(req, res);
});

/**** time sheet rules */

router.post("/getTimesheetRuleValue",verifyJWTToken, function (req, res) {
  timesheet.getTimesheet_RuleValue(req, res);
});

/**** to get cumulative hours */
router.post("/getTimesheetTaskCumulativeHours",verifyJWTToken, function (req, res) {
  timesheet.getTimesheet_TaskCumulativeHours(req, res);
});

/**** timsheet submit */
router.post("/setEmployeeTimesheetSubmission",verifyJWTToken, function (req, res) {
  timesheet.setEmployeeTimesheetSubmission(req, res);
});

/**** to get login employee asigned tasks */
router.post("/getTasksForEmployee",verifyJWTToken, function (req, res) {
  timesheet.getTasksForEmployee(req, res);
});

/**** to get the submitted timsheet requests */
router.get("/getPendingTimesheetsForApproval/:rmid/:companyName",verifyJWTToken, function (req, res) {
  timesheet.getPendingTimesheetsForApproval(req, res);
});

/**** approve the timsheet requests */
router.post("/setTimesheetStatus",verifyJWTToken, function (req, res) {
  timesheet.setTimesheet_Status(req, res);
});

/**** to get the history of requests by rm */
router.post("/getTimesheetHistory",verifyJWTToken, function (req, res) {
  timesheet.getTimesheet_History(req, res);
});

/**** to get the history of all requests by project manager */
router.post("/getTimesheetHistoryForProjectManager",verifyJWTToken, function (req, res) {
  timesheet.getTimesheet_HistoryForProjectManager(req, res);
});

/*** to get the not submitted employee list by rm  */
router.get("/getTimesheetDefaultersList/:rmid/:companyName",verifyJWTToken, function (req, res) {
  timesheet.getTimesheet_DefaultersList(req, res);
});

/*** to get the not submitted employee list by rm  */
router.get("/getProjectListByEmpId/:empid/:companyName",verifyJWTToken, function (req, res) {
  timesheet.getTimesheetProjectsByEmpid(req, res);
});

router.post("/setTimesheetProjectRole", verifyJWTToken,function (req, res) {
  timesheet.setTimesheetProjectRole(req, res);
});
/*** to get the project roles  */
router.get("/getProjectRoles/:companyName",verifyJWTToken, function (req, res) {
  timesheet.getProjectRoles(req, res);
});


router.get("/getTimesheetRuleValues/:companyName",verifyJWTToken, function (req, res) {
  timesheet.getTimesheetRuleValues(req, res);
});

router.post("/getTimesheetProjectsByManager", verifyJWTToken,function (req, res) {
  timesheet.getTimesheetProjectsByManager(req, res);
});

/*** email notifications  */
router.post("/timesheetNotificationEmail",verifyJWTToken, function (req, res) {
  timesheet.timesheetNotificationEmail(req, res);
});

router.get("/getProjectListByClientId/:clientId/:companyName",verifyJWTToken, function (req, res) {
  timesheet.getProjectListByClientId(req, res);
});

/***super admin summary report  */
router.post("/getTimesheetProjectsSummaryReportForSuperadmin",verifyJWTToken, function (req, res) {
  timesheet.getTimesheetProjectsSummaryReportForSuperadmin(req, res);
});

router.get("/getTimesheetProjectsDetailedReport/:projectid/:managerid/:companyName",verifyJWTToken, function (req, res) {
  timesheet.getTimesheetProjectsDetailedReport(req, res);
});

router.post("/getTimesheetProjectsSummaryReportForManager",verifyJWTToken, function (req, res) {
  timesheet.getTimesheetProjectsSummaryReportForManager(req, res);
});

router.post("/getTimesheetProjectsSummaryReportForEmployee",verifyJWTToken, function (req, res) {
  timesheet.getTimesheetProjectsSummaryReportForEmployee(req, res);
});

router.post("/getTimesheetProjectsDetailedReportForEmployee",verifyJWTToken, function (req, res) {
  timesheet.getTimesheetProjectsDetailedReportForEmployee(req, res);
});

/*** to get the not submitted employee list by rm  */
router.get("/getTimesheetEffortVarianceReportForManager/:projectId/:companyName",verifyJWTToken, function (req, res) {
  timesheet.getTimesheetEffortVarianceReportForManager(req, res);
});

router.post("/getTimesheetAttendanceHoursAndFlagValue",verifyJWTToken, function (req, res) {
  timesheet.getTimesheetAttendanceHoursAndFlagValue(req, res);
});

router.get("/getTimesheetSuperadminDashboard",verifyJWTToken, function (req, res) {
  timesheet.getTimesheetSuperadminDashboard(req, res);
});

router.get("/getTimesheetTaskSelectionRuleValue",verifyJWTToken, function (req, res) {
  timesheet.getTimesheetTaskSelectionRuleValue(req, res);
});

router.get("/getTimesheetProjectsDetailedReportWithoutTasks",verifyJWTToken, function (req, res) {
  timesheet.getTimesheetProjectsDetailedReportWithoutTasks(req, res);
});

router.get("/getTimesheetManagerDashboard/:managerId/:fromDate/:toDate/:companyName",verifyJWTToken, function (req, res) {
  timesheet.getTimesheetManagerDashboard(req, res);
});

router.get("/getTimesheetEmployeeDashboard/:empid/:fromDate/:toDate/:companyName",verifyJWTToken, function (req, res) {
  timesheet.getTimesheetEmployeeDashboard(req, res);
});

router.get("/getEmpoyeePendingTimesheetsCount/:empid/:fromDate/:toDate/:companyName",verifyJWTToken, function (req, res) {
  timesheet.getEmpoyeePendingTimesheetsCount(req, res);
});

router.get("/getEmpoyeeTimesheetProjectsAndTasks/:empid/:fromDate/:toDate/:companyName",verifyJWTToken, function (req, res) {
  timesheet.getEmpoyeeTimesheetProjectsAndTasks(req, res);
});
router.post("/getallemployeeslistByManagerId", verifyJWTToken, function (req, res) {
  timesheet.getallemployeeslistByManagerId(req, res);
});
router.get(
  "/getActiveEmployeesList/:rmid/:emp_id/:companyName",
  verifyJWTToken,
  function (req, res) {
    timesheet.getActiveEmployeesList(req, res);
  }
);
router.get(
  "/getInactiveEmployeesList/:rmid/:emp_id/:companyName",
  verifyJWTToken,
  function (req, res) {
    timesheet.getInactiveEmployeesList(req, res);
  }
);

router.post("/getInactiveEmpTimesheetHistory", verifyJWTToken, function (req, res) {
  timesheet.getInactiveEmpTimesheetHistory(req, res);
});