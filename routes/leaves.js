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
var leaveManagement = require("../leave-management");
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


/**
 * Getting summary report years
 * No Inputs
 *
 * */
router.get("/getYearsForReport/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getYearsForReport(req, res);
}
);

router.post("/setNewLeaveType/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.setNewLeaveType(req, res);
});


router.post("/getProfileImage/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getProfileImage(req, res);
}
);

/**
 * setProfileImage
 * */
router.post("/setProfileImage/", function (req, res) {
  leaveManagement.setProfileImage(req, res);
});

router.post("/getDaysToBeDisabledForFromDateCompOff/", verifyJWTToken, function (req, res) {
  leaveManagement.getDaysToBeDisabledForFromDateCompOff(req, res);
}
);

/**
 * Leaves
 * get all leaves related to employee
 * @empId
 * */
router.get("/getemployeeleaves/:empid/:page/:size/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getemployeeleaves(req, res);
}
);

/*Get User Leave Balance*/
router.get("/getLeaveBalance/:empid/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getLeaveBalance(req, res);
}
);

/**
 * Get Holidays based on employeeId
 * */
router.get("/getHolidaysList/:empId/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getHolidaysList(req, res);
}
);

/**
 * Leave
 *  getleavecalender based on employeeId
 *  retuens weekoffs,holidays and leaves
 * */

router.get("/getleavecalender/:id/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getleavecalender(req, res);
}
);

/**Get Duration for back dated leave*/
router.get("/getdurationforbackdatedleave/:policyId/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getdurationforbackdatedleave(req, res);
}
);
/**get leave cycle for last month */
router.post("/getleavecyclelastmonth/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getleavecyclelastmonth(req, res);
});

/**Get Leaves Types*/
router.get("/getLeavesTypeInfo/:policyId/:employeeId/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getLeavesTypeInfo(req, res);
}
);


/**Get approved compoffs dates for leave submit*/
router.post("/getApprovedCompoffs", verifyJWTToken, function (req, res) {
  leaveManagement.getApprovedCompoffs(req, res);
});

/**get relations for bereavement leave submit*/
router.post("/getEmployeeRelationsForBereavementLeave", verifyJWTToken, function (req, res) {
  leaveManagement.getEmployeeRelationsForBereavementLeave(req, res);
}
);

/**Get days to be disabled fromdate */
router.get("/getdaystobedisabledfromdate/:id/:leaveId/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getdaystobedisabledfromdate(req, res);
}
);


/**Get days to be disabled to-date */
router.get("/getdaystobedisabledtodate/:id/:leaveId/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getdaystobedisabletodate(req, res);
}
);

/**
 * Event based leave getting max number of leaves eligible per term
 **/
router.get("/getMaxCountPerTermValue/:id/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getMaxCountPerTermValue(req, res);
}
);

/**Validate leave and get count of leaves based on from date and to date */
router.post("/validateleave", verifyJWTToken, function (req, res) {
  leaveManagement.validateleave(req, res);
});

/** Get next leave Date for validations
 * @no parameters
 * */

router.get("/getNextLeaveDate/:input", verifyJWTToken, function (req, res) {
  leaveManagement.getNextLeaveDate(req, res);
});

/**Submit leave */
router.post("/setemployeeleave", verifyJWTToken, function (req, res) {
  leaveManagement.setemployeeleave(req, res);
});
/**
 * Leave
 * Insert or Update file data
 * */
router.post("/setFilesMaster/", verifyJWTToken, function (req, res) {
  leaveManagement.setFilesMaster(req, res);
});

/**remove/delete image */
router.delete("/removeImage/:path", function (req, res) {
  leaveManagement.removeImage(req, res);
});

/**
 * All modules
 * Delete files paths based on @id
 * */
router.get("/deleteFilesMaster/:id/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.deleteFilesMaster(req, res);
}
);
/**
 * Get module code for set file paths
 * */
router.post("/getFilesMaster/", verifyJWTToken, function (req, res) {
  leaveManagement.getFilesMaster(req, res);
});
/**
 * Get module code for set file paths
 * */
router.get("/getFilepathsMaster/:moduleId/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getFilepathsMaster(req, res);
}
);

/**Get comp-off min working hours
 * @ no parameters
 *
 * */

router.get("/getCompOffMinWorkingHours/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getCompOffMinWorkingHours(req, res);
}
);

/**Get compOff details*/
router.get("/getCompOff/:employeeId/:rmid/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getCompOff(req, res);
}
);


/**Get calender details for compoff
 * @EmployeeId
 * @year
 * */

router.get("/getCompoffCalender/:calender", verifyJWTToken, function (req, res) {
  leaveManagement.getCompoffCalender(req, res);
}
);

/** Get duration for backdated comp-off leave
 * @no parameters
 * */

router.get("/getDurationforBackdatedCompoffLeave/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getDurationforBackdatedCompoffLeave(req, res);
}
);

/**Set compOff*/

router.post("/setCompOff", verifyJWTToken, function (req, res) {
  leaveManagement.setCompOff(req, res);
});

/**
 * Manager dashboard approved or reject leaves
 * */
router.get("/getHandledLeaves/:id/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getHandledLeaves(req, res);
}
);

/**Get approved compoffs dates for leave submit*/
router.get("/getLeavesForApprovals/:id/:role_id/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getLeavesForApprovals(req, res);
}
);

router.get("/getcompoffleavestatus/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getCompoffLeaveStatus(req, res);
}
);
/**
 * Manager and employee comp-off history
 * */
router.post("/getCompoffs", verifyJWTToken, function (req, res) {
  leaveManagement.getCompoffs(req, res);
});

/**
 * Manager approved or reject leaves
 * leave delete and cancel
 * */
router.post("/setLeaveStatus", verifyJWTToken, function (req, res) {
  leaveManagement.leaveSattus(req, res);
});

/**
* Manager dashboard approved or reject compoffs
* */
router.get("/getCompoffsForApproval/:id/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getCompoffsForApproval(req, res);
}
);

/**
 * Manager dashboard approved or reject leaves
 * */
router.post("/setCompoffForApproveOrReject", verifyJWTToken, function (req, res) {
  leaveManagement.setCompoffForApproveOrReject(req, res);
}
);

/**
 * get Leaves For Cancellation
 * */
router.get("/getLeavesForCancellation/:Id/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getLeavesForCancellation(req, res);
}
);

/**
 * get Leave Calendar For Manager
 * */
router.get("/getLeaveCalendarForManager/:managerId/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getLeaveCalendarForManager(req, res);
}
);

router.post("/getMastertables", verifyJWTToken, function (req, res) {
  leaveManagement.getMastertables(req, res);
});
router.post("/getEmployeesForReportingManager", verifyJWTToken, function (req, res) {
  leaveManagement.getEmployeesForReportingManager(req, res);
}
);

router.post("/getEmployeeLeaveDetailedReportForManager", verifyJWTToken, function (req, res) {
  leaveManagement.getEmployeeLeaveDetailedReportForManager(req, res);
}
);
/**
 * Get summary report for manager
 *
 * */

router.post("/getSummaryReportForManager", verifyJWTToken, function (req, res) {
  leaveManagement.getSummaryReportForManager(req, res);
}
);
router.get("/getLeaveCycleYearOptions/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getLeaveCycleYearOptions(req, res);
});

/**getReportForPayrollProcessing */
router.post("/getReportForPayrollProcessing/", verifyJWTToken, function (req, res) {
  leaveManagement.getReportForPayrollProcessing(req, res);
}
);

/**CancelLeave Request */
router.post("/cancelLeaveRequest", verifyJWTToken, function (req, res) {
  leaveManagement.cancelLeaveRequest(req, res);
});
/** Delete Leave Request */
router.post("/setDeleteLeaveRequest", verifyJWTToken, function (req, res) {
  leaveManagement.deleteLeaveRequest(req, res);
});


/**
 * getting leave polices based on leave category Id
 */
router.get("/getLeavePolicies/:policy_id_value/:leaveid/:iscommonrule/:company_rule/:companyName", verifyJWTToken,
  function (req, res) {
    leaveManagement.getLeavePolicies(req, res);
  }
);

/**
 * Update Leave type display name*/
router.post("/updateLeaveDisplayName", verifyJWTToken, function (req, res) {
  leaveManagement.updateLeaveDisplayName(req, res);
});

router.post("/setAdvancedLeaveRuleValues", verifyJWTToken, function (req, res) {
  leaveManagement.setAdvancedLeaveRuleValues(req, res);
}
);

/*setToggleLeaveType */
router.post("/setToggleLeaveType", verifyJWTToken, function (req, res) {
  leaveManagement.setToggleLeaveType(req, res);
});
/**
 * get Leave Types to set as AdvancedLeave
 */
router.get("/getLeaveTypesForAdvancedLeave/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getLeaveTypesForAdvancedLeave(req, res);
}
);

/**
 * Insert or update leave polices
 */
router.post("/setLeavePolicies", verifyJWTToken, function (req, res) {
  leaveManagement.setLeavePolicies(req, res);
});


/**
 * get Carry forwarded Leave MaxCount
 * */
router.get("/getCarryforwardedLeaveMaxCount/:leaveId/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getCarryforwardedLeaveMaxCount(req, res);
}
);
router.get("/getApprovedLeaves/:id/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getApprovedLeaves(req, res);
}
);
router.get("/getLeaveTypesToAdd/:policyType/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getLeaveTypesToAdd(req, res);
}
);

/**get_comp_off_validity_duration */
router.get("/getCompOffValidityDuration/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getCompOffValidityDuration(req, res);
});

/**Leave request behalf Submit leave */
router.post("/setLeaveOnBehalfOfEmployee", verifyJWTToken, function (req, res) {
  leaveManagement.setLeaveOnBehalfOfEmployee(req, res);
}
);

/**Attendance message master */
router.post("/getLeaveMessages", verifyJWTToken, function (req, res) {
  leaveManagement.getLeaveMessages(req, res);
});

/**set_leave_policy_deduction */
router.post("/setLeavePolicyDeduction", verifyJWTToken, function (req, res) {
  leaveManagement.setLeavePolicyDeduction(req, res);
});


// getSummaryReportForReportsuser
router.post("/getSummaryReportForReportsuser", verifyJWTToken, function (req, res) {
  leaveManagement.getSummaryReportForReportsuser(req, res);
}
);

/**get Reporting manager Employees Designations */
router.get("/getReportingmanagerEmployeesDesignations/:rmId/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getReportingmanagerEmployeesDesignations(req, res);
}
);


// getEmployeeLeaveDetailedReportForReportsuser
router.post("/getEmployeeLeaveDetailedReportForReportsuser", verifyJWTToken, function (req, res) {
  leaveManagement.getEmployeeLeaveDetailedReportForReportsuser(req, res);
}
);


// setCompoffLeaveOnBehalfOfEmployee
router.post("/setCompoffLeaveOnBehalfOfEmployee", verifyJWTToken, function (req, res) {
  leaveManagement.setCompoffLeaveOnBehalfOfEmployee(req, res);
}
);

// getCompOffBehalfOfHistory
router.get("/getCompOffBehalfOfHistory/:manager_id/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getCompOffBehalfOfHistory(req, res);
}
);

// getWorkedDatesForCompOffBehalfOf
router.get("/getWorkedDatesForCompOffBehalfOf/:empid/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getWorkedDatesForCompOffBehalfOf(req, res);
}
);



/** employee wise advance salary report for admin pdf */
router.post("/getEmployeeUtilizedLeaveCount", verifyJWTToken, function (req, res) {
  leaveManagement.getEmployeeUtilizedLeaveCount(req, res);
}
);


/** get Optional Holiday List */
router.get("/getOptionalHolidayList/:empid/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getOptionalHolidayList(req, res);
});

/** validate Employee Optional Holiday */
router.get("/validateEmployeeOptionalHoliday/:empid/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.validateEmployeeOptionalHoliday(req, res);
});

/** set Employee Optional Holiday **/
router.post("/setEmployeeOptionalHoliday", verifyJWTToken, function (req, res) {
  leaveManagement.setEmployeeOptionalHoliday(req, res);
});


/** set Employee Optional Holiday **/
router.post("/getEmployeeUtilizedOptionalHoliday", verifyJWTToken, function (req, res) {
  leaveManagement.getEmployeeUtilizedOptionalHoliday(req, res);
});

/**set Optional Holiday Approval **/
router.post("/setOptionalHolidayApproval", verifyJWTToken, function (req, res) {
  leaveManagement.setOptionalHolidayApproval(req, res);
});

router.post("/setLeavePoliciesOrg", verifyJWTToken, function (req, res) {
  leaveManagement.setLeavePoliciesOrg(req, res);
});

router.get("/getLeavetypesDataForAdmin/:policyId/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getLeavetypesDataForAdmin(req, res);
});

router.post("/getOrgLeavesForSuperAdmin", verifyJWTToken, function (req, res) {
  leaveManagement.getOrgLeavesForSuperAdmin(req, res);
});

router.get("/getDurationForBackdatedCompoffLeaveUpdated/:empid/:companyName", verifyJWTToken, function (req, res) {
  leaveManagement.getDurationForBackdatedCompoffLeaveUpdated(req, res);
}
);
router.get('/getLeavesToView/:empid/:roleid/:companyName', verifyJWTToken, function (req, res) {
    leaveManagement.getLeavesToView(req, res);
  }
);