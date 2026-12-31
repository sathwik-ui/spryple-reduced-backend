var bodyParser = require("body-parser");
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
var attendance = require("../attendance-server");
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

/*** *****************************  API routing start **************************************************** */

router.post("/getExtradaysAndPenaltiesReport", verifyJWTToken, function (req, res) {
  attendance.getExtradaysAndPenaltiesReport(req, res);
});
router.post("/getExtradaysAndPenaltiesReports", verifyJWTToken, function (req, res) {
  attendance.getExtradaysandPenaltiesReportAdmin(req, res);
});

// /**set Discrepancies Attendance Regularization */
router.post("/setDiscrepanciesAttendanceRegularization", verifyJWTToken, function (req, res) {
  attendance.setDiscrepanciesAttendanceRegularization(req, res);
});

router.post("/getEmployeesForDiscrepanciesRegularization", verifyJWTToken, function (req, res) {
  attendance.getEmployeesForDiscrepanciesRegularization(req, res);
});

router.post("/getMissedOutPunchesReportHR", verifyJWTToken, function (req, res) {
  attendance.getMissedOutPunchesReportforHR(req, res);
});

router.post("/getMissedOutPunchesReport", verifyJWTToken, function (req, res) {
  attendance.getMissedOutPunchesReport(req, res);
});


/**** list */

router.post("/getAttendanceDetailedMonthlyReportForReportsuser", verifyJWTToken, function (req, res) {
  attendance.getAttendanceDetailedMonthlyReportForReportsuser(req, res);
});

router.post("/getEmployeeAttendanceNotifications", verifyJWTToken, function (req, res) {
  attendance.getEmployeeAttendanceNotifications(req, res);
});
router.post("/getrolescreenfunctionalities", verifyJWTToken, function (req, res) {
  attendance.getrolescreenfunctionalities(req, res);
});


router.get("/getallemployeeslist/:companyName", verifyJWTToken, function (req, res) {
  attendance.getallemployeeslist(req, res);
});

/**@param employee_id */
router.post("/getEmployeeCurrentShifts", verifyJWTToken, function (req, res) {
  attendance.getEmployeeCurrentShifts(req, res);
});

/**
 *@param manager_id *@param employee_id *@param date */

router.post("/getemployeeattendancedashboard", verifyJWTToken, function (req, res) {
  attendance.getemployeeattendancedashboard(req, res);
});

/**@param employee_id in, `fromd_date` date,in `to_date` date)*/
router.post("/getEmployeeShiftByDates", verifyJWTToken, function (req, res) {
  attendance.getEmployeeShiftByDates(req, res);
});

/**@param employee_id in, `fromd_date` date,in `to_date` date)*/
router.post("/getEmployeeWeekoffsHolidaysForAttendance", verifyJWTToken, function (req, res) {
  attendance.getEmployeeWeekoffsHolidaysForAttendance(req, res);
});

/**Get employee_attendance_regularization
 **@employee_id  parameters
 * **/

router.get("/getemployeeattendanceregularization/:employee_id/:companyName", verifyJWTToken, function (req, res) {
  attendance.getemployeeattendanceregularization(req, res);
});

router.post("/setemployeeattendanceregularization", verifyJWTToken, function (req, res) {
  attendance.setemployeeattendanceregularization(req, res);
});

//**delete_employee_attendance_regularization */
router.post("/deleteAttendanceRequestById", verifyJWTToken, function (req, res) {
  attendance.deleteAttendanceRequestById(req, res);
});

/**
 *
 `get_attendance_monthly_report`(
 `manager_employee_id` int(11),
 `employee_id` int(11),
 `calendar_date` datetime
 )
 *@param manager_employee_id *@param employee_id *@param date */

router.post("/getAttendanceMonthlyReport", verifyJWTToken, function (req, res) {
  attendance.getAttendanceMonthlyReport(req, res);
});

/**get_pending_attendance_regularizations(23) for manager
 **@employee_id  parameters
 */

router.get("/getpendingattendanceregularizations/:employee_id/:companyName", verifyJWTToken, function (req, res) {
  attendance.getpendingattendanceregularizations(req, res);
});



/**get_pending_attendance_regularizations_ml(23) for manager
 **@employee_id @role_id parameters
 */

router.get("/getpendingattendanceregularizationsML/:employee_id/:role_id/:companyName", verifyJWTToken, function (req, res) {
  attendance.getpendingattendanceregularizationsML(req, res);
});


/**get_employees_for_reporting_manager for manager
 **@employee_id  parameters
 *@designation_id  parameters
 */
router.get("/getEmployeesByManagerId/:employee_id/:companyName", verifyJWTToken, function (req, res) {
  attendance.getEmployeesByManagerId(req, res);
});

/** Get Shift Detaild By Employee Id
 * @employee_id Parameter */
router.get("/getemployeeshift/:employee_id/:companyName", verifyJWTToken, function (req, res) {
  attendance.getemployeeshift(req, res);
});

router.get("/getAttendanceRegularizationByManagerId/:manager_employee_id/:companyName", verifyJWTToken, function (req, res) {
  attendance.getAttendanceRegularizationByManagerId(req, res);
});

/** setattendanceapprovalstatus
 `set_attendance_approval_status`(
 `id` int(11),
 `approver_comments` varchar(255),
 `action_by` int(11),
 `approval_status` varchar(32)
 ) */
router.post("/setattendanceapprovalstatus", verifyJWTToken, function (req, res) {
  attendance.setattendanceapprovalstatus(req, res);
});

router.post("/getallemployeeslistByManagerId", verifyJWTToken, function (req, res) {
  attendance.getallemployeeslistByManagerId(req, res);
});


/**
 *@param manager_empid *@param employee *@param fromdate *@param todate */

router.post("/getAttendanceSummaryReport", verifyJWTToken, function (req, res) {
  attendance.getAttendanceSummaryReport(req, res);
});

/**
 *@param attendanceid  */

router.post("/getAttendanceDetailsByAttendanceId", verifyJWTToken, function (req, res) {
  attendance.getAttendanceDetailsByAttendanceId(req, res);
});

router.post("/getEmployeeConfigureShifts", verifyJWTToken, function (req, res) {
  attendance.getEmployeeConfigureShifts(req, res);
});

router.post("/setEmployeeConfigureShift", verifyJWTToken, function (req, res) {
  attendance.setEmployeeConfigureShift(req, res);
});

router.post("/getEmployeeLateAttendanceReport", verifyJWTToken, function (req, res) {
  attendance.getEmployeeLateAttendanceReport(req, res);
});

router.get("/getAttendanceRegularizationsHistoryForManager/:employee_id/:companyName", verifyJWTToken, function (req, res) {
  attendance.getAttendanceRegularizationsHistoryForManager(req, res);
});

router.post("/setEmployeeAttendance/:companyName/:rmid", verifyJWTToken, function (req, res) {
  attendance.setEmployeeAttendance(req, res);
});

/*Get Role Screen Functionalities Based On Role*/
router.post("/getrolescreenfunctionalitiesforrole", verifyJWTToken, function (req, res) {
  attendance.getrolescreenfunctionalitiesforrole(req, res);
});

/** get sidenavigation */
router.post("/getSideNavigation", verifyJWTToken, function (req, res) {
  attendance.getSideNavigation(req, res);
});

/** get shift details by employee id and dates*/
router.post("/getShiftsByEmpIdAndDates", verifyJWTToken, function (req, res) {
  attendance.getShiftsByEmpIdAndDates(req, res);
});

/** get Employees Shift Swapping */
router.post("/getEmployeeShiftSwapping", verifyJWTToken, function (req, res) {
  attendance.getEmployeeShiftSwapping(req, res);
});

/**set employee shift change request */
router.post("/setEmployeeShiftSwapping", verifyJWTToken, function (req, res) {
  attendance.setEmployeeShiftSwapping(req, res);
});

/** get Employees By Shift dates */
router.post("/getEmployeesByShiftdates", verifyJWTToken, function (req, res) {
  attendance.getEmployeesByShiftdates(req, res);
});

/**update Employee Shift Swapping */
router.post("/updateEmployeeShiftSwapping", verifyJWTToken, function (req, res) {
  attendance.updateEmployeeShiftSwapping(req, res);
});

/**delete Employee Shift Swapping */
router.post("/deleteEmployeeShiftSwapping", verifyJWTToken, function (req, res) {
  attendance.deleteEmployeeShiftSwapping(req, res);
});

/**get Shifts wise Employees Detail Report By Date */
router.post("/getShiftsEmployeesDetailReportByDate", verifyJWTToken, function (req, res) {
  attendance.getShiftsEmployeesDetailReportByDate(req, res);
});

/**get Shifts Wise Employees Counts By Dates */
router.post("/getShiftsWiseEmployeesCountsByDates", verifyJWTToken, function (req, res) {
  attendance.getShiftsWiseEmployeesCountsByDates(req, res);
});

/**get branch wise Shifts Wise Employees Counts By Dates */
router.post("/getBranchWiseShiftsWiseEmployeesCountsByDates", verifyJWTToken, function (req, res) {
  attendance.getBranchWiseShiftsWiseEmployeesCountsByDates(req, res);
});

/**get branch wise attendance monthly report */
router.post("/getBranchwiseAttendanceMonthlyReport", verifyJWTToken, function (req, res) {
  attendance.getBranchwiseAttendanceMonthlyReport(req, res);
});

/**get Shifts Employees Location Wise Detail Report By Date */
router.post("/getShiftsEmployeesLocationWiseDetailReportByDate", verifyJWTToken, function (req, res) {
  attendance.getShiftsEmployeesLocationWiseDetailReportByDate(req, res);
});

/**set Employee Weekoffs configuration*/
router.post("/setEmployeeWeekoffs", verifyJWTToken, function (req, res) {
  attendance.setEmployeeWeekoffs(req, res);
});

/**get Employees Weekoffs configuration*/
router.post("/getEmployeeWeekoffConfigure", verifyJWTToken, function (req, res) {
  attendance.getEmployeeWeekoffConfigure(req, res);
});

/**get Employee Shifts History */
router.post("/getEmployeeShiftsHistory", verifyJWTToken, function (req, res) {
  attendance.getEmployeeShiftsHistory(req, res);
});

/**get Employee weekoff History */
router.post("/getEmployeeWeekoffsHistory", verifyJWTToken, function (req, res) {
  attendance.getEmployeeWeekoffsHistory(req, res);
});

/**get Half day Shift Timings */
router.get("/getHalfdayShiftTimings/:shift_id/:companyName", verifyJWTToken, function (req, res) {
  attendance.getHalfdayShiftTimings(req, res);
});

/**get_leavetype_id_for_regularization */
router.post("/getLeavetypeIdForRegularization", verifyJWTToken, function (req, res) {
  attendance.getLeavetypeIdForRegularization(req, res);
});

/**delete_attendance_for_regularization */
router.post("/deleteAttendanceForRegularization", verifyJWTToken, function (req, res) {
  attendance.deleteAttendanceForRegularization(req, res);
});

/***  */
router.post("/getEmployeesForRegularization", verifyJWTToken, function (req, res) {
  attendance.getEmployeesForRegularization(req, res);
});

/**set_attendance_regularization */
router.post("/setAttendanceRegularization", verifyJWTToken, function (req, res) {
  attendance.setAttendanceRegularization(req, res);
});

/**set_leave_regularization */
router.post("/setLeaveRegularization", verifyJWTToken, function (req, res) {
  attendance.setLeaveRegularization(req, res);
});

/**get_pending_attendance_regularizations_for_manager */
router.post("/getPendingAttendanceRegularizationsForManager", verifyJWTToken, function (req, res) {
  attendance.getPendingAttendanceRegularizationsForManager(req, res);
});

/**set_regularization_by_manager */
router.post("/setRegularizationByManager", verifyJWTToken, function (req, res) {
  attendance.setRegularizationByManager(req, res);
});

/**get Manager Work Location */
router.post("/getManagerWorkLocation", verifyJWTToken, function (req, res) {
  attendance.getManagerWorkLocation(req, res);
});

/**get Rotation Shift Sequences */
router.post("/getRotationShiftSequences", verifyJWTToken, function (req, res) {
  attendance.getRotationShiftSequences(req, res);
});

/**set Rotation Shift Sequence */
router.post("/setRotationShiftSequence", verifyJWTToken, function (req, res) {
  attendance.setRotationShiftSequence(req, res);
});


/** getLocationWiseEmployeesForManagers */
router.post("/getLocationWiseEmployeesForManagers", verifyJWTToken, function (req, res) {
  attendance.getLocationWiseEmployeesForManagers(req, res);
});

/**get Employees For Rotation Shift Assignment */
router.post("/getEmployeesForRotationShiftAssignment", verifyJWTToken, function (req, res) {
  attendance.getEmployeesForRotationShiftAssignment(req, res);
});

/**get_employee_permissions */
router.post("/getEmployeePermissions", verifyJWTToken, function (req, res) {
  attendance.getEmployeePermissions(req, res);
});

/**set_employee_permission verifyJWTToken */
router.post("/setEmployeePermission", verifyJWTToken, function (req, res) {
  attendance.setEmployeePermission(req, res);
});

/**get_permissions_for_approval */
router.post("/getPermissionsForApproval", verifyJWTToken, function (req, res) {
  attendance.getPermissionsForApproval(req, res);
});

/**get_permissions_history */
router.post("/getPermissionsHistory", verifyJWTToken, function (req, res) {
  attendance.getPermissionsHistory(req, res);
});

/**get Locations For Reporting Manager */
router.get("/getLocationsForReportingManager/:manager_employee_id/:companyName", verifyJWTToken, function (req, res) {
  attendance.getLocationsForReportingManager(req, res);
});

router.post("/setEmployeeRotationShiftMapping/", verifyJWTToken, function (req, res) {
  attendance.setEmployeeRotationShiftMapping(req, res);
});

/* getEmployee Rotation Shift Mapping */
router.post("/getAssignedEmployeeRotationShiftMapping", verifyJWTToken, function (req, res) {
  attendance.getAssignedEmployeeRotationShiftMapping(req, res);
});

router.post("/setEmployeeRotationShiftReMapping/", verifyJWTToken, function (req, res) {
  attendance.setEmployeeRotationShiftReMapping(req, res);
});

/* getEmployee Rotation Shift ReMapping */
router.post("/getEmployeeRotationShiftReMapping", verifyJWTToken, function (req, res) {
  attendance.getEmployeeRotationShiftReMapping(req, res);
});

/**get branch wise attendance monthly report */
router.post("/getLocationWiseAttendanceSummaryReport", verifyJWTToken, function (req, res) {
  attendance.getLocationWiseAttendanceSummaryReport(req, res);
});

// getEmployeesForReportsRoleAssignment
router.get("/getEmployeesForReportsRoleAssignment/:companyName", verifyJWTToken, function (req, res) {
  attendance.getEmployeesForReportsRoleAssignment(req, res);
});

// setReportsUserLocationsMapping
router.post("/setReportsUserLocationsMapping", verifyJWTToken, function (req, res) {
  attendance.setReportsUserLocationsMapping(req, res);
});

router.post("/getReportsuserLocationsMapping", verifyJWTToken, function (req, res) {
  attendance.getReportsuserLocationsMapping(req, res);
});

// getReportsuserEmployeesList
router.post("/getReportsuserEmployeesList", verifyJWTToken, function (req, res) {
  attendance.getReportsuserEmployeesList(req, res);
});

// getEmployeeLateAttendanceReportForReportsuser

router.post("/getEmployeeLateAttendanceReportForReportsuser", verifyJWTToken, function (req, res) {
  attendance.getEmployeeLateAttendanceReportForReportsuser(req, res);
});

// get Attendance Monthly ReportForReportsuser

router.post("/getAttendanceMonthlyReportForReportsuser", verifyJWTToken, function (req, res) {
  attendance.getAttendanceMonthlyReportForReportsuser(req, res);
});

// getAttendanceSummaryReportForReportsuser
router.post("/getAttendanceSummaryReportForReportsuser", verifyJWTToken, function (req, res) {
  attendance.getAttendanceSummaryReportForReportsuser(req, res);
});

router.post("/setRegularizationWeekoffs", verifyJWTToken, function (req, res) {
  attendance.setRegularizationWeekoffs(req, res);
});

/***get Employee Halfday Attendance Leave Details */
router.post("/getEmployeeHalfdayAttendanceLeaveDetails", verifyJWTToken, function (req, res) {
  attendance.getEmployeeHalfdayAttendanceLeaveDetails(req, res);
});

/* get half day Employees For Regularization */
router.post("/getHalfdayEmployeesForRegularization", verifyJWTToken, function (req, res) {
  attendance.getHalfdayEmployeesForRegularization(req, res);
});

router.post("/setemployeeattendanceregularizationForWeb", verifyJWTToken, function (req, res) {
  attendance.setemployeeattendanceregularizationForWeb(req, res);
});

/**new set_attendance_regularization */
router.post("/setAttendanceRegularizationNew", verifyJWTToken, function (req, res) {
  attendance.setAttendanceRegularizationNew(req, res);
});

// getFutureDatesShiftReports
router.post("/getFutureDatesShiftReports", verifyJWTToken, function (req, res) {
  attendance.getFutureDatesShiftReports(req, res);
});

router.post("/getCurrentdayAttendanceSummaryReport", verifyJWTToken, function (req, res) {
  attendance.getCurrentdayAttendanceSummaryReport(req, res);
});

router.post("/getCurrentdayAttendanceDetailsReport", verifyJWTToken, function (req, res) {
  attendance.getCurrentdayAttendanceDetailsReport(req, res);
});

router.post("/getEmployeslistByLocationId", verifyJWTToken, function (req, res) {
  attendance.getEmployeslistByLocationId(req, res);
});


/**get_attendance_ot_report */
router.post("/getAttendanceOTReport", verifyJWTToken, function (req, res) {
  attendance.getAttendanceOTReport(req, res);
});

router.post("/getAttendanceDetailedMonthlyReport", verifyJWTToken, function (req, res) {
  attendance.getAttendanceDetailedMonthlyReport(req, res);
});
/**get_shifts_for_rotation_sequence */
router.get("/getShiftsForRotationSequence/:rid/:companyName", verifyJWTToken, function (req, res) {
  attendance.getShiftsForRotationSequence(req, res);
});


router.post("/getAttendanceDetailedSummaryReport", verifyJWTToken, function (req, res) {
  attendance.getAttendanceDetailedSummaryReport(req, res);
});

router.post("/getLocationWiseDetailedAttendanceMonthlyReport", verifyJWTToken, function (req, res) {
  attendance.getLocationWiseDetailedAttendanceMonthlyReport(req, res);
});

router.post("/getBranchwiseMonthlySummaryReport", verifyJWTToken, function (req, res) {
  attendance.getBranchwiseMonthlySummaryReport(req, res);
});

router.post("/getAdminLateAttendanceReport", verifyJWTToken, function (req, res) {
  attendance.getAdminLateAttendanceReport(req, res);
});

router.post("/setEmployeeWebAttendanceInOut", verifyJWTToken, function (req, res) {
  attendance.setEmployeeWebAttendanceInOut(req, res);
});

router.get("/getEmployeeExtraWorkHourRequests/:employee_id_value/:companyName", verifyJWTToken, function (req, res) {
  attendance.getEmployeeExtraWorkHourRequests(req, res);
});

router.post("/setemployeeExtraWorkHoursRequest", verifyJWTToken, function (req, res) {
  attendance.setemployeeExtraWorkHoursRequest(req, res);
})

router.post("/setApproveExtraHourRequest", verifyJWTToken, function (req, res) {
  attendance.setApproveExtraHourRequest(req, res);
})

router.get("/getEmployeeExtraHourRequestsForApproval/:rmid/:companyName", verifyJWTToken, function (req, res) {
  attendance.getEmployeeExtraHourRequestsForApproval(req, res);
});

router.get("/getEmployeeHourRequestsHistory/:rmid/:companyName", verifyJWTToken, function (req, res) {
  attendance.getEmployeeHourRequestsHistory(req, res);
});

router.post("/setUploadPassiveUsersThroughExcel", verifyJWTToken, function (req, res) {
  attendance.setUploadPassiveUsersThroughExcel(req, res);
})

router.post("/getDailyPunchReport", verifyJWTToken, function (req, res) {
  attendance.getDailyPunchReport(req, res);
});

router.post("/getEmployeeDailyPunchReport", verifyJWTToken, function (req, res) {
  attendance.getEmployeeDailyPunchReport(req, res);
});

router.post("/getPunchMissesReport", verifyJWTToken, function (req, res) {
  attendance.getPunchMissesReport(req, res);
});

router.get("/getEmpAttendanceDetails/:empid/:date_selected/:companyName",  verifyJWTToken,  function (req, res) {
    attendance.getEmpAttendanceDetails(req, res);
});
router.get("/getActiveEmployeesListForBiometricMapping/:companyName/:locationid", verifyJWTToken, function (req, res) {
  attendance.getActiveEmployeesListForBiometricMapping(req, res);
});
/**get_active_leaves_for_detailed_report */
router.get("/getActiveLeavesForDetailedReport/:companyName", verifyJWTToken, function (req, res) {
  attendance.getActiveLeavesForDetailedReport(req, res);
});

/**get_active_employees_by_location */
router.get("/getActiveEmployeesByLocation/:manager_id/:location_id/:companyName", verifyJWTToken, function (req, res) {
  attendance.getActiveEmployeesByLocation(req, res);
});

/**get_rm_team_worklocations */
router.get("/getRmTeamWorklocations/:manager_id/:companyName", verifyJWTToken, function (req, res) {
  attendance.getRmTeamWorklocations(req, res);
});
router.post(
  "/getSourceWiseEmployeesCounts",  verifyJWTToken, function (req, res) {
  attendance.getSourceWiseEmployeesCounts(req,res)
});

/** */
router.post(
  "/getAttendanceRegularizationHistory",  verifyJWTToken, function (req, res) {
  attendance.getAttendanceRegularizationHistory(req,res)
});
/** */
router.post("/getLocationWiseProductiveHoursAttendanceMonthlyReport", verifyJWTToken, function (req, res) {
  attendance.getLocationWiseProductiveHoursAttendanceMonthlyReport(req, res);
});

router.post("/getAttendanceApprovalHistoryAdmin", verifyJWTToken, function (req, res) {
  attendance.getAttendanceApprovalHistoryAdmin(req, res);
});