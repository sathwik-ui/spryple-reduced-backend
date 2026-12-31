var bodyParser = require("body-parser");
var https = require("https");
const fs = require("fs");
var express = require("express");
// const helmet = require('helmet');
const app = new express();
// router.use(helmet());
var path = require("path");
var fileUpload = require("express-fileupload");
var admin = require("../admin-server");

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

router.get("/getstatuslist/:companyName", verifyJWTToken, function (req, res) {
  admin.getstatuslist(req, res);
}
);

/*set Designation*/
router.post("/setDesignation", verifyJWTToken, function (req, res) {
  admin.setDesignation(req, res);
});

/*set Designation*/
router.put("/putDesignation", verifyJWTToken, function (req, res) {
  admin.putDesignation(req, res);
});

/*Set Departments*/
router.put("/putDepartments", verifyJWTToken, function (req, res) {
  admin.putDepartments(req, res);
});

/*set Department*/
router.post("/setDepartments", verifyJWTToken, function (req, res) {
  admin.setDepartment(req, res);
});

router.post("/updateStatus", checkRecord, verifyJWTToken, function (req, res) {
  admin.updateStatus(req, res);
});

router.post("/designationstatus", checkRecord, verifyJWTToken, function (req, res) {
  admin.designationStatus(req, res);
});

/**
 * Get Work Location
 * */
router.post("/getactiveWorkLocation", verifyJWTToken, function (req, res) {
  admin.getactiveWorkLocation(req, res);
});

/**
 * set Holidays
 *
 * */

router.post("/setHolidays", verifyJWTToken, function (req, res) {
  admin.setHolidays(req, res);
});

/**
 * Get Holidays filter
 * */
router.get("/getHolidaysFilter/:year/:locationId/:future_only/:page/:size/:companyName",  verifyJWTToken,  function (req, res) {
    admin.getHolidysFilter(req, res);
  });


/**
 * Delete Holiday
 * */
router.delete("/deleteHoliday/:holidayId/:companyName", verifyJWTToken, function (req, res) {
  admin.deleteHoliday(req, res);
});

/**
 * set Holidays
 * **/
router.put("/putHolidays", verifyJWTToken, function (req, res) {
  admin.putHolidays(req, res);
});

/*put comapny information*/
router.put("/putCompanyInformation", verifyJWTToken, function (req, res) {
  admin.putCompanyInformation(req, res);
});

/*Set comapny information*/
router.post("/setCompanyInformation", verifyJWTToken, function (req, res) {
  admin.setCompanyInformation(req, res);
});

/**getstates */
router.get("/getStates/:id/:companyName", function (req, res) {
  admin.getStates(req, res);
});

/**get Cities */
router.get("/getCities/:id/:companyName", function (req, res) {
  admin.getCities(req, res);
});


/** Get all Work Location for company*/
router.post("/getWorkLocation", verifyJWTToken, function (req, res) {
  admin.getWorkLocation(req, res);
});

/** Update status is a generic call to update status*/

router.post("/updateStatusall", checkRecord, verifyJWTToken, function (req, res) {
  admin.updateStatusall(req, res);
});

/**updateStatusworklocation*/

router.post("/updateStatusworklocation", checkRecordforexistence, verifyJWTToken, function (req, res) {
  admin.updateStatusall(req, res);
});


/** Insert or update Work Location for company*/
router.post("/setWorkLocation", verifyJWTToken, function (req, res) {
  admin.setWorkLocation(req, res);
});

/**
 *
 *@param boon_emp_id *@param biometric_id */
router.post("/getIntegrationEmpidsLookup", verifyJWTToken, function (req, res) {
  admin.getIntegrationEmpidsLookup(req, res);
});

/**
 *
 *@param boon_emp_id *@param biometric_id */

router.post("/setIntegrationEmpidsLookup", verifyJWTToken, function (req, res) {
  admin.setIntegrationEmpidsLookup(req, res);
});

//**@param code ,*@param pagenumber, @param pagesize **/
router.post("/getAttendenceMessages", verifyJWTToken, function (req, res) {
  admin.getAttendenceMessages(req, res);
});

//**@param jsonData */
router.post("/setAttendenceMessages", verifyJWTToken, function (req, res) {
  admin.setAttendenceMessages(req, res);
});


/**Get All Active Shifts */
router.get("/getActiveShiftIds/:companyName", verifyJWTToken, function (req, res) {
  admin.getActiveShiftIds(req, res);
});


router.post("/setShiftMaster", verifyJWTToken, function (req, res) {
  admin.setShiftMaster(req, res);
});
/**Get All SHifts */
router.get("/getAllShifts/:companyName", verifyJWTToken, function (req, res) {
  admin.getAllShifts(req, res);
});

/**Update Shift Status
 **@shift_id  parameters
 **@status_value parameters

 * **/

router.post("/updateShiftStatus", verifyJWTToken, function (req, res) {
  admin.updateShiftStatus(req, res);
});

/**Get getShiftsDetailsById
 **@shift_id  parameters
 * **/

router.get("/getShiftsDetailsById/:shift_id/:companyName", verifyJWTToken, function (req, res) {
  admin.getShiftsDetailsById(req, res);
});


/**EMS messagemaster */
router.post("/getEMSMessages", verifyJWTToken, function (req, res) {
  admin.getEMSMessages(req, res);
});

router.post("/setEMSMessages", verifyJWTToken, function (req, res) {
  admin.setEMSMessages(req, res);
});

/*Get Modules Screens Master*/
router.get("/getModulesWithScreens/:companyName", verifyJWTToken, function (req, res) {
  admin.getModulesWithScreens(req, res);
});

/*Get Screens Functionalities*/
router.get("/getScreenWithFunctionalities/:moduleId/:companyName", verifyJWTToken, function (req, res) {
  admin.getScreenWithFunctionalities(req, res);
});


/*Get Role Screen Functionalities By Role Id*/
router.get("/getRoleScreenfunctionalitiesByRoleId/:roleId/:companyName", verifyJWTToken, function (req, res) {
  admin.getRoleScreenfunctionalitiesByRoleId(req, res);
});



/*Get Role Master*/
router.get("/getrolemaster/:companyName", verifyJWTToken, function (req, res) {
  admin.getrolemaster(req, res);
});

/*Get Screen Master*/
router.get("/getscreensmaster/:module_id/:companyName", verifyJWTToken, function (req, res) {
  admin.getscreensmaster(req, res);
});

/*Get Functionalities Master*/
router.get("/getfunctionalitiesmaster/:companyName", verifyJWTToken, function (req, res) {
  admin.getfunctionalitiesmaster(req, res);
});

/*Get Screen Functionalities Master*/
router.get("/getscreenfunctionalitiesmaster/:companyName", verifyJWTToken, function (req, res) {
  admin.getscreenfunctionalitiesmaster(req, res);
});

/*setRoleAccess */
router.post("/setRoleAccess", verifyJWTToken, function (req, res) {
  admin.setRoleAccess(req, res);
});

/*setRoleMaster */
router.post("/setRoleMaster", verifyJWTToken, function (req, res) {
  admin.setRoleMaster(req, res);
});

/**getreportingmanagers */
router.post("/getReportingManager", verifyJWTToken, function (req, res) {
  admin.getReportingManager(req, res);
});


/*Get Role Screen Functionalities*/
router.get("/getrolescreenfunctionalities/:roleId/:companyName", verifyJWTToken, function (req, res) {
  admin.getrolescreenfunctionalities(req, res);
});


/*setHolidaysMaster */
router.post("/setHolidaysMaster", verifyJWTToken, function (req, res) {
  admin.setHolidaysMaster(req, res);
});

/**get Active Programs Master */
router.get("/getActiveProgramsMaster/:companyName", verifyJWTToken, function (req, res) {
  admin.getActiveProgramsMaster(req, res);
});

/**get Active Programs types */
router.get("/getActiveProgramTypes/:companyName", verifyJWTToken, function (req, res) {
  admin.getActiveProgramTypes(req, res);
});

/**get Active branch cities */
router.get("/getActiveBranchCities/:companyName", verifyJWTToken, function (req, res) {
  admin.getActiveBranchCities(req, res);
});

/**Get remaing Shifts by employee id for shift change request */
router.get("/getShiftsForChangeByEmpID/:empId/:companyName", verifyJWTToken, function (req, res) {
  admin.getShiftsForChangeByEmpID(req, res);
});
router.post("/getExitManagementMessages", verifyJWTToken, function (req, res) {
  admin.getExitManagementMessages(req, res);
});
router.post("/setExitMessages", verifyJWTToken, function (req, res) {
  admin.setExitMessages(req, res);
});

/**Get Ems Policies */
router.get("/getEmsPolicies/:companyName", verifyJWTToken, function (req, res) {
  admin.getEmsPolicies(req, res);
});

/**Get All Active Shifts */
router.get("/getActiveShiftValuesForPolicies/:companyName", verifyJWTToken, function (req, res) {
  admin.getActiveShiftValuesForPolicies(req, res);
});

/**get Leaves For Deduction Configuration */
router.get("/getLeavesForDeductionConfiguration/:companyName", verifyJWTToken, function (req, res) {
  admin.getLeavesForDeductionConfiguration(req, res);
});
/**get Leaves For Deduction Configuration */
router.get("/getLeavesForDeductionConfigurationforRegularization/:id/:companyName", verifyJWTToken, function (req, res) {
  admin.getLeavesForDeductionConfigurationforRegularization(req, res);
});

/** * Insert or update ems polices */
router.post("/setEmsRuleValues", verifyJWTToken, function (req, res) {
  admin.setEmsRuleValues(req, res);
});

/** * Insert or update set Company Client */
router.post("/setCompanyClient", verifyJWTToken, function (req, res) {
  admin.setCompanyClient(req, res);
});

/** * get Company Client */
router.get("/getCompanyClients/:companyName", verifyJWTToken, function (req, res) {
  admin.getCompanyClients(req, res);
});


/** get biometricdata */
router.get("/getbiometricdata", function (req, res) {
  admin.getbiometricdata(req, res);
});

/** * set Variable Da Configuration */
router.post("/setVariableDaConfiguration", verifyJWTToken, function (req, res) {
  admin.setVariableDaConfiguration(req, res);
});

/** * get Variable Da Configuration */
router.get("/getVariableDAConfiguration/:companyName", verifyJWTToken, function (req, res) {
  admin.getVariableDAConfiguration(req, res);
});

// get work locations for general manager
router.post("/getactiveWorkLocationForGeneralManager", verifyJWTToken, function (req, res) {
  admin.getactiveWorkLocationForGeneralManager(req, res);
});

/** * get Active Modules */
router.get("/getActiveModules/:companyName", verifyJWTToken, function (req, res) {
  admin.getActiveModules(req, res);
});

/**get Reports user Location Mapping Status by empid*/
router.get("/getReportsuserLocationMappingStatus/:empId/:companyName", verifyJWTToken, function (req, res) {
  admin.getReportsuserLocationMappingStatus(req, res);
});

// getEmployeeListBasedonlocationIdandDepartmentId
router.post("/getEmployeeListBasedonlocationIdandDepartmentId", verifyJWTToken, function (req, res) {
  admin.getEmployeeListBasedonlocationIdandDepartmentId(req, res);
});

/**get Department Wise Employee Count By Shift */
router.get("/getEmployeeLoginDataById/:empId/:companyName", verifyJWTToken, function (req, res) {
  admin.getEmployeeLoginDataById(req, res);
}
);


// setDepartDesignMapping
router.post("/setDepartDesignMapping", verifyJWTToken, function (req, res) {
  admin.setDepartDesignMapping(req, res);
});

// getDepartDesigMapping
router.post("/getDepartDesigMapping", verifyJWTToken, function (req, res) {
  admin.getDepartDesigMapping(req, res);
});

router.get("/getMappingstatuslists/:companyName", verifyJWTToken, function (req, res) {
  admin.getMappingstatuslists(req, res);
});


router.post("/setNewDesignationMapping", verifyJWTToken, function (req, res) {
  admin.setNewDesignationMapping(req, res);
});

/** validate Employee Optional Holiday */
router.get("/getEmsPoliciesNew/:id/:companyName", verifyJWTToken, function (req, res) {
  admin.getEmsPoliciesNew(req, res);
});

/**new set Discrepancies Attendance Regularization */
router.post("/setAttendanceExtraDaysSlab", verifyJWTToken, function (req, res) {
  admin.setAttendanceExtraDaysSlab(req, res);
});


/** validate Employee Optional Holiday */
router.get("/getAttendanceExtraDaysSlabDetails/:desigId/:companyName", verifyJWTToken, function (req, res) {
  admin.getAttendanceExtraDaysSlabDetails(req, res);
});

router.get("/getLeaveCycleYear/:companyName", verifyJWTToken, function (req, res) {
  admin.getLeaveCycleYear(req, res);
});

router.get("/getPenaltiesDesignationsMapping/:companyName", verifyJWTToken, function (req, res) {
  admin.getPenaltiesDesignationsMapping(req, res);
});

router.post("/setPenaltiesDesignationsMapping", verifyJWTToken, function (req, res) {
  admin.setPenaltiesDesignationsMapping(req, res);
});

router.get("/getOrganizationLeavePolicies/:companyName", verifyJWTToken, function (req, res) {
  admin.getOrganizationLeavePolicies(req, res);
});

router.get("/getCompanyLeavePolicies/:companyName", verifyJWTToken, function (req, res) {
  admin.getCompanyLeavePolicies(req, res);
});
router.post('/setOrganizationLeavePolicy', verifyJWTToken, function (req, res) {
  admin.setOrganizationLeavePolicy(req, res);
});

router.get("/getCompanyDesignations/:companyName", verifyJWTToken, function (req, res) {
  admin.getCompanyDesignations(req, res);
});
router.post('/setDesignationLeavePolicyMapping', verifyJWTToken, function (req, res) {
  admin.setDesignationLeavePolicyMapping(req, res);
});
router.post('/setchangeCompanyLeavePolicy', verifyJWTToken, function (req, res) {
  admin.setchangeCompanyLeavePolicy(req, res);
});

router.post('/toggleLeavePolicy', verifyJWTToken, function (req, res) {
  admin.toggleLeavePolicy(req, res);
});

router.get("/getShiftTypes/:companyName", verifyJWTToken, function (req, res) {
  admin.getShiftTypes(req, res);
});

/**Department Section */
// set_department_section
router.post('/setDepartmentSection', verifyJWTToken, function (req, res) {
  admin.setDepartmentSection(req, res);
});
// get_department_sections
router.get("/getDepartmentSections/:companyName", verifyJWTToken, function (req, res) {
  admin.getDepartmentSections(req, res);
});
router.post("/setMlevelConfig/:companyName", verifyJWTToken, function (req, res) {
  admin.setMlevelConfigurations(req,res);
})
router.get('/getMlevelConfigurations/:companyName', verifyJWTToken, function (req, res) {
   admin.getMlevelConfigurations(req,res)
  });
router.get('/getActiveLeaveTypesForMlevel/:companyName/:all_value', verifyJWTToken, function (req, res) {
  admin.getActiveLeaveTypesForMlevel(req,res)}
);

router.get('/getMlevelApprovers/:companyName', verifyJWTToken, function (req, res) {
  admin.getMlevelApprovers(req,res)}
);

router.get('/getEmployeesforMlevel/:companyName', verifyJWTToken, function (req, res) {
  admin.getEmployeesforMlevel(req,res)}
);

router.post("/setLeaveApprovalLevel/:companyName", verifyJWTToken, function (req, res) {
  admin.setLeaveApprovalLevel(req,res);
})
router.get("/getLeaveApprovalLevels/:id/:companyName", verifyJWTToken, function (req, res) {
    admin.getLeaveApprovalLevels(req, res);
  }
)

router.get("/getAttendanceApprovalLevels/:companyName", verifyJWTToken, function (req, res) {
    admin.getAttendanceApprovalLevels(req, res);
  }
)
router.post(
  "/revertLevels/:companyName",
  verifyJWTToken,
  function (req, res) {
    admin.revertToOneLevelLeaveApproval(req, res);
  }
);
router.post(
  "/setAttendanceApprovalConfig/:companyName", verifyJWTToken,
  function(req,res){

    admin.setAttendanceApprovalConfig(req,res);

  }
);

