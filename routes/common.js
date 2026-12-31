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
var common = require("../common-server");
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


/**************************** Common API routing start */

/**
 * get Leaves For Cancellation
 * */
router.get("/getEmployeeInformation/:Id/:companyName",  verifyJWTToken,  function (req, res) {
    common.getEmployeeInformation(req, res);
  }
);
router.get("/getEmployeeInformationforlogindate/:Id/:companyName",  verifyJWTToken,  function (req, res) {
    common.getEmployeeInformationforlogindate(req, res);
  }
);

/**Edit Profile */
router.post("/editProfile", verifyJWTToken, function (req, res) {
  common.editProfile(req, res);
});


/**employee login */
router.post("/emp_login", function (req, res, next) {
  common.login(req, res);
});


router.get("/getMastertable/:tableName/:status/:page/:size/:companyName",  function (req, res) {
    common.getMastertable(req, res);
  }
);
/**pre onboardin master table */
router.get("/getMastertablePreonboarding/:tableName/:status/:page/:size/:companyName", verifyJWTToken,  function (req, res) {
    common.getMastertable(req, res);
  }
);


/**Get Leave Rules*/
router.get("/getErrorMessages/:errorCode/:page/:size/:companyName",  verifyJWTToken,  function (req, res) {
    common.getErrorMessages(req, res);
  }
);

/**SetErrorMessages is a generic procedure for insert messages */
router.post("/setErrorMessages", verifyJWTToken, function (req, res) {
  common.setErrorMessages(req, res);
});


/**verify email for forget password */
router.get("/forgetpassword/:email/:companyName", function (req, res, next) {
  common.forgetpassword(req, res);
});

/**reset password */
router.post("/resetpassword", function (req, res, next) {
  common.resetpassword(req, res);
});

/**Change Password */
router.post("/changePassword", verifyJWTToken, function (req, res) {
  common.changePassword(req, res);
});

/** get getCommonSideNavigation */
router.post("/getCommonSideNavigation", verifyJWTToken, function (req, res) {
  common.getCommonSideNavigation(req, res);
});



/**pre onboardin master table */
router.get("/getMastertableSignup/:tableName/:status/:page/:size/:companyName",  function (req, res) {
    common.getMastertable(req, res);
  }
);


/**get New & Exit Employee Count By Month */
router.get("/getNewExitEmployeeCountByMonth/:date/:companyName", verifyJWTToken,  function (req, res) {
    common.getNewExitEmployeeCountByMonth(req, res);
  }
);

/**get Department Wise Employee Count By Location */
router.get("/getDepartmentWiseEmployeeCountByLocation/:deptId/:companyName", verifyJWTToken,  function (req, res) {
    common.getDepartmentWiseEmployeeCountByLocation(req, res);
  }
);

/**get Location Wise Employee Count */
router.get("/getLocationWiseEmployeeCount/:companyName", verifyJWTToken,  function (req, res) {
    common.getLocationWiseEmployeeCount(req, res);
  }
);

/**get Attendance Employees Count By Date */
router.get("/getAttendanceEmployeesCountByDate/:date/:companyName", verifyJWTToken,  function (req, res) {
    common.getAttendanceEmployeesCountByDate(req, res);
  }
);

/**get Leaves Types Count By Month */
router.get("/getLeavesTypesCountByMonth/:date/:companyName", verifyJWTToken,  function (req, res) {
    common.getLeavesTypesCountByMonth(req, res);
  }
);

/**get Department Wise Employee Count By Shift */
router.get("/getDepartmentWiseEmployeeCountByShift/:shiftId/:companyName", verifyJWTToken,  function (req, res) {
    common.getDepartmentWiseEmployeeCountByShift(req, res);
  }
);

/**get Department Wise Leaves Count By Month */
router.get("/getDepartmentWiseLeavesCountByMonth/:date/:companyName", verifyJWTToken,  function (req, res) {
    common.getDepartmentWiseLeavesCountByMonth(req, res);
  }
);

/**get_active_employees_count */
router.get("/getActiveEmployeesCount/:companyName", verifyJWTToken, function (req, res) {
  common.getActiveEmployeesCount(req, res);
});

router.post("/getScreensForSuperAdmin", verifyJWTToken, function (req, res) {
  common.getScreensForSuperAdmin(req, res);
});

/**get Department Wise Monthly Salaries */
router.get("/getDepartmentWiseMonthlySalaries/:date/:companyName", verifyJWTToken,
  function (req, res) {
    common.getDepartmentWiseMonthlySalaries(req, res);
  }
);


/**get_pending_and_rejected_leaves */
router.get("/getPendingAndRejectedLeaves/:companyName", verifyJWTToken,  function (req, res) {
    common.getPendingAndRejectedLeaves(req, res);
  }
);


/**get list of years */
router.get("/getListOfYears",  verifyJWTToken,  function (req, res) {
    common.getListOfYears(req, res);
  }
);


/**common Script */
router.post("/commonScript", verifyJWTToken, (req, res) => {
  common.getAllDataBases(req, res);
});

// get Frequently Asked Questions
router.post("/getFrequentlyAskedQuestions",  verifyJWTToken,  function (req, res) {
    common.getFrequentlyAskedQuestions(req, res);
  }
);

router.post("/updateEmployeeLoginsForAdmin",    verifyJWTToken,    function (req, res) {
      common.updateEmployeeLoginsForAdmin(req, res);
    }
  );
      
  // get ErrorMessagesforLeave
    router.post("/geterrormessages", verifyJWTToken, function (req, res) {
    common.getErrorMessagesforLeave(req, res);
  });

  router.get("/isExtraHoursSubmissionEnabled/:companyName",  verifyJWTToken,  function (req, res) {
    common.isExtraHoursSubmissionEnabled(req, res);
  }
);