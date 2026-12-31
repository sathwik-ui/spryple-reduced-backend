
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
var ems = require("../ems-server");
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


/**************************** EMS API routing start */


/**
 *  EMS
 * set programs master
 * */
router.post("/setProgramsMaster/", verifyJWTToken, function (req, res) {
  ems.setProgramsMaster(req, res);
});

/**
 *  EMS
 * get programs master
 * */
router.get("/getProgramsMaster/:pId/:companyName", verifyJWTToken, function (req, res) {
  ems.getProgramsMaster(req, res);
}
);

/**
 *  EMS
 * set program tasks
 * */
router.get("/setProgramTasks/:companyName", verifyJWTToken, function (req, res) {
  ems.setProgramTasks(req, res);
}
);


/**
 *  EMS
 * get_program_tasks
 * */
router.get("/getProgramTasks/:companyName", verifyJWTToken, function (req, res) {
  ems.getProgramTasks(req, res);
}
);

/**
 *  EMS
 * set program schedules
 * */
router.post("/setProgramSchedules/", verifyJWTToken, function (req, res) {
  ems.setProgramSchedules(req, res);
});

/**
 *  EMS
 * get program schedules
 * */
router.get("/getProgramSchedules/:sid/:pid/:companyName", verifyJWTToken, function (req, res) {
  ems.getProgramSchedules(req, res);
}
);

/**
 *  EMS
 * set employee program schedules
 * */
router.get("/setEmployeeProgramSchedules/", verifyJWTToken, function (req, res) {
  ems.setEmployeeProgramSchedules(req, res);
}
);

/**
 *  EMS
 * get employee program schedules
 * */
router.get("/getEmployeeProgramSchedules/", verifyJWTToken, function (req, res) {
  ems.getEmployeeProgramSchedules(req, res);
}
);

/**
 *  EMS
 * set checklists master
 * */
router.post("/setChecklistsMaster", verifyJWTToken, function (req, res) {
  ems.setChecklistsMaster(req, res);
});

/**
 *  EMS
 * get checklists master
 * */
router.get("/getChecklistsMaster/:deptId/:category/:companyName", verifyJWTToken, function (req, res) {
  ems.getChecklistsMaster(req, res);
}
);

router.get("/getChecklistsMasterActive/:deptId/:category/:status/:companyName", verifyJWTToken, function (req, res) {
  ems.getChecklistsMasterActive(req, res);
}
);

/**
 * EMS
 * set new hire
 */
router.post("/setNewHire/", verifyJWTToken, function (req, res) {
  ems.setNewHire(req, res);
});

/**
 * EMS
 * get new hire list
 * */

router.get("/getNewHireDetails/:id/:companyName", verifyJWTToken, function (req, res) {
  ems.getNewHireDetails(req, res);
}
);

/**
 * EMS
 * set reason master
 * */
router.post("/setReasonMaster/", verifyJWTToken, function (req, res) {
  ems.setReasonMaster(req, res);
});

/** EMS
 * get active reasons list
 */
router.get("/getActiveReasonList/:companyName", verifyJWTToken, function (req, res) {
  ems.getActiveReasonList(req, res);
}
);

/** EMS
 * get all reasons list
 */
router.get("/getReasonMasterData/:companyName", verifyJWTToken, function (req, res) {
  ems.getReasonMasterData(req, res);
}
);

/** EMS
 * set termination category
 */
router.post("/setTerminationCategory/", verifyJWTToken, function (req, res) {
  ems.setTerminationCategory(req, res);
}
);

/** EMS
 * get termination category
 */
router.get("/getTerminationCategory/:companyName", verifyJWTToken, function (req, res) {
  ems.getTerminationCategory(req, res);
}
);

/** EMS
 * set document category
 */
router.post("/setDocumentCategory/", verifyJWTToken, function (req, res) {
  ems.setDocumentCategory(req, res);
});

/** EMS
 * get document category
 */
router.get("/getDocumentCategory/:companyName", verifyJWTToken, function (req, res) {
  ems.getDocumentCategory(req, res);
}
);

/** EMS
 * get document category
 */
router.get("/getEmployeesList/:locationId/:companyName", verifyJWTToken, function (req, res) {
  ems.getEmployeesList(req, res);
}
);

router.get("/getEmployeesListFromHCM/:locationId/:companyName", verifyJWTToken, function (req, res) {
  ems.getEmployeesListFromHCM(req, res);
}
);

/** EMS
 * set candidate pre onboarding details
 */
router.post("/setPreonboardCandidateInformation", function (req, res) {
  ems.setPreonboardCandidateInformation(req, res);
});

/** EMS
 * get candidate list
 */
router.get("/getCandidateDetails/:emp_Id/:companyName", function (req, res) {
  ems.getCandidateDetails(req, res);
}
);

/** EMS
 * get employee check list
 */
router.get("/getEmployeeChecklists/:emp_Id/:category/:dept_Id/:companyName", verifyJWTToken, function (req, res) {
  ems.getEmployeeChecklists(req, res);
}
);

router.post("/setEmployeeResignation/", verifyJWTToken, function (req, res) {
  ems.setEmployeeResignation(req, res);
}
);
router.get("/getEmployeesResignation/:id/:companyName", verifyJWTToken, function (req, res) {
  ems.getEmployeesResignation(req, res);
}
);
router.post("/setEmployeeTermination/", verifyJWTToken, function (req, res) {
  ems.setEmployeeTermination(req, res);
}
);
router.get("/getEmployeesTermination/:id/:companyName", verifyJWTToken, function (req, res) {
  ems.getEmployeesTermination(req, res);
}
);
router.get("/getActiveTerminationCategories/:companyName", verifyJWTToken, function (req, res) {
  ems.getActiveTerminationCategories(req, res);
}
);
router.get("/getEmployeeslistforTermination/:companyName/:locationid", verifyJWTToken, function (req, res) {
  ems.getEmployeeslistforTermination(req, res);
}
);

/** set onboard candidate work experience */
router.post("/setCandidateExperience", function (req, res) {
  ems.setCandidateExperience(req, res);
});

/** set onboard candidate education */
router.post("/setCandidateEducation", function (req, res) {
  ems.setCandidateEducation(req, res);
});

/** getDepartmentEmployeesByDesignation */
router.get("/getDepartmentEmployeesByDesignation/:sid/:pid/:companyName", verifyJWTToken, function (req, res) {
  ems.getDepartmentEmployeesByDesignation(req, res);
}
);



/** */
router.post("/setProgramSchedulemail/", verifyJWTToken, function (req, res) {
  ems.setProgramSchedulemail(req, res);
}
);
/** */
router.get("/getallEmployeeProgramSchedules/:eid/:sid/:companyName", verifyJWTToken, function (req, res) {
  ems.getallEmployeeProgramSchedules(req, res);
}
);
/** */
router.post("/setselectEmployeesProgramSchedules/", verifyJWTToken, function (req, res) {
  ems.setselectEmployeesProgramSchedules(req, res);
}
);
/** */
router.get("/getEmployeesForProgramSchedule/:id/:companyName", verifyJWTToken, function (req, res) {
  ems.getEmployeesForProgramSchedule(req, res);
}
);

/** get File MasterForEMS*/
router.post("/getFileMasterForEMS/", verifyJWTToken, function (req, res) {
  ems.getFileMasterForEMS(req, res);
});

/** */
router.post("/setFileMasterForEMS/", verifyJWTToken, function (req, res) {
  ems.setFileMasterForEMS(req, res);
});

/** */
router.post("/getFilecategoryMasterForEMS", verifyJWTToken, function (req, res) {
  ems.getFilecategoryMasterForEMS(req, res);
}
);
router.post("/getFilecategoryMasterForEMSPreonboarding", function (req, res) {
  ems.getFilecategoryMasterForEMS(req, res);
}
);

/** EMS set employee master details */

router.post("/setEmpPersonalInfo", verifyJWTToken, function (req, res) {
  ems.setEmpPersonalInfo(req, res);
});

//   router.post('/setEmployeeMasterData', verifyJWTToken, function(req,res) {
//     ems.setEmployeeMasterData(req,res);
//   });

/** get Onboarding Settings*/
router.get("/getOnboardingSettings/:companyName", verifyJWTToken, function (req, res) {
  ems.getOnboardingSettings(req, res);
}
);
/** updateselectEmployeesProgramSchedules*/
router.post("/updateselectEmployeesProgramSchedules/", verifyJWTToken, function (req, res) {
  ems.updateselectEmployeesProgramSchedules(req, res);
}
);
/**setEmsEmployeeColumnConfigurationValues */
router.post("/setEmsEmployeeColumnConfigurationValues/", verifyJWTToken, function (req, res) {
  ems.setEmsEmployeeColumnConfigurationValues(req, res);
}
);
/**getEmsEmployeeColumnConfigurationValue */
router.get("/getEmsEmployeeColumnConfigurationValue/:id/:companyName", verifyJWTToken, function (req, res) {
  ems.getEmsEmployeeColumnConfigurationValue(req, res);
}
);

/**getFilepathsMasterForEMS */
router.get("/getFilepathsMasterForEMS/:moduleId/:companyName", verifyJWTToken, function (req, res) {
  ems.getFilepathsMasterForEMS(req, res);
}
);

/**getFilepathsMasterForEMS */
router.get("/getFilepathsMasterForEMSPreonboarding/:moduleId/:companyName", function (req, res) {
  ems.getFilepathsMasterForEMS(req, res);
}
);

/**setFilesMasterForEMS */
router.post("/setFilesMasterForEMS/", verifyJWTToken, function (req, res) {
  ems.setFilesMasterForEMS(req, res);
});
/**setFilesMasterForEMS preonboarding */
router.post("/setFilesMasterForEMSPreonboarding/", function (req, res) {
  ems.setFilesMasterForEMS(req, res);
});

/**setDocumentOrImageForEMS */
router.post("/setDocumentOrImageForEMS/:companyName", function (req, res) {
  ems.setDocumentOrImageForEMS(req, res);
});
/**EMS getUserLoginData */
router.get("/getUserLoginData/:companyName", verifyJWTToken, function (req, res) {
  ems.getUserLoginData(req, res);
}
);
/**usersLogin*/
router.post("/usersLogin/", verifyJWTToken, function (req, res) {
  ems.usersLogin(req, res);
});
/**EMS getEmsEmployeeColumnFilterData */
router.get("/getEmsEmployeeColumnFilterData/:companyName", verifyJWTToken, function (req, res) {
  ems.getEmsEmployeeColumnFilterData(req, res);
}
);
/**EMS getEmsEmployeeDataForReports */
router.post("/getEmsEmployeeDataForReports/", verifyJWTToken, function (req, res) {
  ems.getEmsEmployeeDataForReports(req, res);
}
);

/** get Employee Personal Info (HR)*/
router.get("/getEmpPersonalInfo/:id/:companyName", verifyJWTToken, function (req, res) {
  ems.getEmpPersonalInfo(req, res);
}
);

/**getDocumentsForEMS */
router.post("/getDocumentsForEMS/", verifyJWTToken, function (req, res) {
  ems.getDocumentsForEMS(req, res);
});

/**getDocumentsForEMS */
router.post("/getDocumentOrImagesForEMS/", verifyJWTToken, function (req, res) {
  ems.getDocumentOrImagesForEMS(req, res);
}
);

/**getDocumentsForEMS */
router.post("/getDocumentOrImagesForEMSPreonboarding/", function (req, res) {
  ems.getDocumentOrImagesForEMS(req, res);
}
);

// /**removeDocumentOrImagesForEMS LOCAL */

router.delete("/removeDocumentOrImagesForEMS/:companyName/:path", verifyJWTToken, function (req, res) {
  ems.removeDocumentOrImagesForEMS(req, res);
}
);

router.delete("/removeDocumentOrImagesForEMSpreonboarding/:companyName/:path", function (req, res) {
  ems.removeDocumentOrImagesForEMS(req, res);
}
);

/**removeDocumentOrImagesForEMS for AWS */

// router.post('/removeDocumentOrImagesForEMS/', function (req, res) {
//     ems.removeDocumentOrImagesForEMS(req, res)
// })

/**
 *
 * Delete Files Master
 * */
router.get("/deleteFilesMaster/:id/:companyName", verifyJWTToken, function (req, res) {
  ems.deleteFilesMaster(req, res);
}
);
router.get("/deleteFilesMasterpreonboarding/:id/:companyName", function (req, res) {
  ems.deleteFilesMaster(req, res);
}
);
/**
 * */
router.post("/Messages", verifyJWTToken, function (req, res) {
  ems.Messages(req, res);
});
router.post("/MessagesPreonboarding", function (req, res) {
  ems.Messages(req, res);
});
/** EMS set employee job details */
router.post("/setEmpJobDetails", verifyJWTToken, function (req, res) {
  ems.setEmpJobDetails(req, res);
});

/** EMS set employee education details */
router.post("/setEmpEducationDetails", verifyJWTToken, function (req, res) {
  ems.setEmpEducationDetails(req, res);
}
);

/** EMS set employee education details */
router.post("/setEmpEmployement", verifyJWTToken, function (req, res) {
  ems.setEmpEmployement(req, res);
});

/** get Employee Personal Info (HR)*/
router.get("/getEmpEmployement/:id/:companyName", verifyJWTToken, function (req, res) {
  ems.getEmpEmployement(req, res);
}
);

/** get Employee Personal Info (HR)*/
router.get("/getEmpEducationDetails/:id/:companyName", verifyJWTToken, function (req, res) {
  ems.getEmpEducationDetails(req, res);
}
);



/** get Employee Personal Info (HR)*/
router.get("/getEmpJobDetails/:id/:companyName", verifyJWTToken, function (req, res) {
  ems.getEmpJobDetails(req, res);
}
);
/** getOffboardingSettings*/
router.get("/getOffboardingSettings/:companyName", verifyJWTToken, function (req, res) {
  ems.getOffboardingSettings(req, res);
}
);
/** EMS setOffboardingSettings */
router.post("/setOffboardingSettings", verifyJWTToken, function (req, res) {
  ems.setOffboardingSettings(req, res);
}
);

//** */
router.post("/getEmployeesPendingChecklists", verifyJWTToken, function (req, res) {
  ems.getEmployeesPendingChecklists(req, res);
}
);

////////
/** EMS setOnboardingSettings */
router.post("/setOnboardingSettings", verifyJWTToken, function (req, res) {
  ems.setOnboardingSettings(req, res);
});

router.get("/getActiveAnnouncementsTopics/:companyName", verifyJWTToken, function (req, res) {
  ems.getActiveAnnouncementsTopics(req, res);
}
);
router.get("/getAnnouncements/:announcement_id/:companyName", verifyJWTToken, function (req, res) {
  ems.getAnnouncements(req, res);
}
);
router.post("/setAnnouncements/", verifyJWTToken, function (req, res) {
  ems.setAnnouncements(req, res);
});

router.get("/getFilesForApproval/:companyName", verifyJWTToken, function (req, res) {
  ems.getFilesForApproval(req, res);
}
);
/**Document Approval */
router.post("/documentApproval/", verifyJWTToken, function (req, res) {
  ems.documentApproval(req, res);
});

/**onboarding checklist */
router.post("/setEmployeeChecklists", verifyJWTToken, function (req, res) {
  ems.setEmployeeChecklists(req, res);
});
//** */
router.post("/getEmpOffboardTerminationChecklists", verifyJWTToken, function (req, res) {
  ems.getEmpOffboardTerminationChecklists(req, res);
}
);
/** get Employee Personal Info (HR)*/
router.get("/getEmpAnnouncements/:companyName", verifyJWTToken, function (req, res) {
  ems.getEmpAnnouncements(req, res);
}
);

//** */
router.post("/getEmpResignationPendingChecklists", verifyJWTToken, function (req, res) {
  ems.getEmpResignationPendingChecklists(req, res);
}
);

router.post("/getEmployeesResignationForHr/", verifyJWTToken, function (req, res) {
  ems.getEmployeesResignationForHr(req, res);
}
);

/** EMS
 * get employee check list
 */
router.get("/getReportingManagerForEmp/:id/:companyName", verifyJWTToken, function (req, res) {
  ems.getReportingManagerForEmp(req, res);
}
);

router.post("/getFinanceManagersList", verifyJWTToken, function (req, res) {
  ems.getFinanceManagersList(req, res);
}
);

router.post("/getHRManagersList", verifyJWTToken, function (req, res) {
  ems.getHRManagersList(req, res);
});

router.get("/getHrDetails/:companyName", verifyJWTToken, function (req, res) {
  ems.getHrDetails(req, res);
}
);
router.get("/getnoticeperiods/:companyName", verifyJWTToken, function (req, res) {
  ems.getnoticeperiods(req, res);
}
);
router.post("/setprogramspasterstatus/", verifyJWTToken, function (req, res) {
  ems.setprogramspasterstatus(req, res);
}
);

router.get("/getEmailsByEmpid/:eid/:companyName", verifyJWTToken, function (req, res) {
  ems.getEmployeeEmailData(req, res);
}
);

router.get("/getActiveEmployeeProgramSchedules/:sid/:companyName", verifyJWTToken, function (req, res) {
  ems.getActiveEmployeeProgramSchedules(req, res);
}
);
router.get("/getInductionProgramAssignedEmployee/:sid/:companyName", verifyJWTToken, function (req, res) {
  ems.getInductionProgramAssignedEmployee(req, res);
}
);


/** get employees list by department */
router.get("/getEmployeesListByDeptId/:did/:companyName", verifyJWTToken, function (req, res) {
  ems.getEmployeesListByDeptId(req, res);
}
);

/** set induction conduct by */
router.post("/setInductionConductedby", verifyJWTToken, function (req, res) {
  ems.setInductionConductedby(req, res);
}
);

/** get induction conducted by employees */
router.get("/getInductionConductedbyEmployees/:companyName", verifyJWTToken, function (req, res) {
  ems.getInductionConductedbyEmployees(req, res);
}
);

/** get employees list by program id and dept id */
router.get("/getCondcutedEmployeesByPrgIdAndDeptId/:pid/:did/:companyName", verifyJWTToken, function (req, res) {
  ems.getCondcutedEmployeesByPrgIdAndDeptId(req, res);
}
);

/** get departments by program id  */
router.get("/getDepartmentsByProgramId/:pid/:companyName", verifyJWTToken, function (req, res) {
  ems.getDepartmentsByProgramId(req, res);
}
);

/** update induction conduct by status */
router.post("/updateInductionConductedbyStatus", verifyJWTToken, function (req, res) {
  ems.updateInductionConductedbyStatus(req, res);
}
);


/** get maindashborad employee count data   */
router.get("/getAttendanceCountsForDate/:mid/:empid/:date/:companyName", verifyJWTToken, function (req, res) {
  ems.getAttendanceCountsForDate(req, res);
}
);

/** get induction alerts to employee in maindashboard   */
router.get("/getEmployeeProgramAlerts/:empid/:companyName", verifyJWTToken, function (req, res) {
  ems.getEmployeeProgramAlerts(req, res);
}
);


/**getDocumentsFiles */
router.post("/getDocumentsFiles/", verifyJWTToken, function (req, res) {
  ems.getDocumentsFiles(req, res);
});
router.post("/getDocumentsFilesPreonboarding/", function (req, res) {
  ems.getDocumentsFiles(req, res);
});


/** */
router.get("/validateReportingManager/:eid/:companyName", verifyJWTToken, function (req, res) {
  ems.validateReportingManager(req, res);
}
);


router.post("/setEmployeeExcelData", verifyJWTToken, function (req, res) {
  ems.setEmployeeExcelData(req, res);
});


/** preonboarding setDocumentOrImageForEMS */
router.post("/preonboardingSetDocumentOrImageForEMS/:companyName", function (req, res) {
  ems.preonboardingSetDocumentOrImageForEMS(req, res);
}
);

/** terminated Employee status update */
router.post("/updateEmployeeTerminationStatus", verifyJWTToken, function (req, res) {
  ems.updateEmployeeTerminationStatus(req, res);
}
);

/**separtion pending checklist */
router.post("/separtionSetEmployeeChecklists", verifyJWTToken, function (req, res) {
  ems.separtionSetEmployeeChecklists(req, res);
}
);


/**get_departments_for_reporting_managers */
router.get("/getDepartmentsForReportingManagers/:companyName", verifyJWTToken, function (req, res) {
  ems.getDepartmentsForReportingManagers(req, res);
}
);

router.get("/getDesignationDepartmentMappingEnabledFlag/:companyName", verifyJWTToken, function (req, res) {
  ems.getDesignationDepartmentMappingEnabledFlag(req, res);
}
);

router.post("/getTerminationBackdatedDatesValues", verifyJWTToken, function (req, res) {
  ems.getTerminationBackdatedDatesValues(req, res);
});


// get resigned employees report 
router.post("/getResignedEmployees", verifyJWTToken, function (req, res) {
  ems.getResignedEmployees(req, res);
});

//get terminated employees
router.post("/getTerminationReport", verifyJWTToken, function (req, res) {
  ems.getTerminationReport(req, res);
});

router.get("/getEmployeeDetails/:empId/:companyName", verifyJWTToken, function (req, res) {
  ems.getEmployeeDetails(req, res);
});
/**get_sections_for_department */
router.get("/getSectionsForDepartment/:deptId/:companyName", verifyJWTToken, function (req, res) {
  ems.getSectionsForDepartment(req, res);
}
);
/** get_employees_details_by_search */
router.post("/getEmployeesDetailsBySearch", verifyJWTToken, function (req, res) {
  ems.getEmployeesDetailsBySearch (req, res);
}
);
router.get("/getAllEmployeeTerminations/:companyName", verifyJWTToken, function (req, res) {
    ems.getAllEmployeeTerminations(req, res);
  }
);
router.get("/getAllEmployeeResignation/:companyName", verifyJWTToken, function (req, res) {
    ems.getAllEmployeeSResignation(req, res);
  }
);

router.get("/getEmployeesForAdvanceSalary/:location_id_value/:companyName", verifyJWTToken, function (req, res) {
    ems.getEmployeesForAdvanceSalary(req, res);
});
 router.get("/validateAletterDownload/:empId/:companyName", verifyJWTToken, function (req, res) {
  ems.validateAletterDownload(req, res);
}
);
 
router.get("/getAppointmentLetterData/:empId/:companyName", verifyJWTToken, function (req, res) {
  ems.getAppointmentLetterData(req, res);
});
router.get("/getContractLetterData/:empId/:companyName", verifyJWTToken, function (req, res) {
  ems.getContractLetterData(req, res);
});
router.get("/getInternLetterData/:empId/:companyName", verifyJWTToken, function (req, res) {
  ems.getInternLetterData(req, res);
}
);
 

router.post("/setEmployeeterminationExcelData/:companyName", verifyJWTToken, function (req, res) {
    ems.setEmployeeterminationExcelData(req, res);
  }
);
router.post("/setTemplateChanges/:companyName", verifyJWTToken, function (req, res) {
    ems.setTemplateChanges(req, res);
  }
);
router.get(
  "/getHrLetterTemplates/:companyName/:letterType",
  verifyJWTToken,
  function (req, res) {
    ems.getTemplateChanges(req, res);
  }
);

router.post("/upsertHrTemplate/:companyName", verifyJWTToken, function (req, res) {
  ems.upsertHrTemplate(req, res);
});

router.get("/getTemplateWithVariables/:templateId/:companyName", verifyJWTToken, function (req, res) {
  ems.getTemplateWithVariables(req, res);
});

router.post("/generateHrLetter/:companyName", verifyJWTToken, function (req, res) {
  ems.generateHrLetter(req, res);
});

router.post("/issueHrLetter/:companyName", verifyJWTToken, function (req, res) {
  ems.issueHrLetter(req, res);
});

router.post("/markLetterSent/:companyName", verifyJWTToken, function (req, res) {
  ems.markLetterSent(req, res);
});

router.post("/cancelLetterRequest/:companyName", verifyJWTToken, function (req, res) {
  ems.cancelLetterRequest(req, res);
});

router.get("/getEmployeeLetters/:employeeId/:companyName", verifyJWTToken, function (req, res) {
  ems.getEmployeeLetters(req, res);
});

// GET /getHrLetterHistory/:companyName?employee_id=X&template_id=Y
router.get("/getHrLetterHistory/:companyName", verifyJWTToken, function (req, res) {
  ems.getHrLetterHistory(req, res);
});

router.post("/setDefaultTemplate/:companyName", verifyJWTToken, function (req, res) {
  ems.setDefaultTemplate(req, res);
});

// getWarningLetterPrefillData
router.get("/getWarningLetterPrefillData/:userId/:empId/:companyName", verifyJWTToken, function (req, res) {
  ems.getWarningLetterPrefillData(req, res);
});

router.get("/getOfferLetterData/:empId/:selectedTemplateId/:userId/:companyName", verifyJWTToken, function (req, res) {
  ems.getOfferLetterData(req, res);
});

 router.get("/validateOfferletterDownload/:empId/:companyName", verifyJWTToken, function (req, res) {
  ems.validateOfferletterDownload(req, res);
});

router.get("/getContractOfferLetterData/:empId/:selectedTemplateId/:userId/:companyName", verifyJWTToken, function (req, res) {
  ems.getContractOfferLetterData(req, res);
});

router.get("/getInternOfferLetterData/:empId/:selectedTemplateId/:userId/:companyName", verifyJWTToken, function (req, res) {
  ems.getInternOfferLetterData(req, res);
});// getTerminationLetterData
router.get("/getTerminationLetterData/:userId/:empId/:companyName", verifyJWTToken, function (req, res) {
  ems.getTerminationLetterData(req, res);
});
router.get("/getRelievingLetterData/:userId/:empId/:companyName", verifyJWTToken, function (req, res) {
  ems.getRelievingLetterData(req, res);
});
router.get('/getEmployeePaymentDetails/:employee_id_value/:companyName',  verifyJWTToken, function (req, res) {
  ems.getEmployeePaymentDetails(req, res)
});
