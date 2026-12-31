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
var subscription = require("../subscription-server");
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


/**************************** Subscription API routing start */

// get_min_user_for_plan
router.get("/getMinUserForPlan/:planid", function (req, res) {
  subscription.getMinUserForPlan(req, res);
});

router.post("/getAllModules/", verifyJWTToken, function (req, res) {
  subscription.getAllModules(req, res);
});

router.post("/Validateemail", function (req, res) {
    subscription.Validateemail(req, res);
  });

  // set_spryple_client
  router.post("/setSprypleClient", function (req, res) {
    subscription.setSprypleClient(req, res);
  });

  /**set_plan_details */
router.post("/setPlanDetails", verifyJWTToken, function (req, res) {
    subscription.setPlanDetails(req, res);
  });

  router.get("/getUnmappedPlans", verifyJWTToken, function (req, res) {
    subscription.getUnmappedPlans(req, res);
  });

  
  // get_spryple_plan_cost_details
  router.get("/getSpryplePlanCostDetails", verifyJWTToken, function (req, res) {
    subscription.getSpryplePlanCostDetails(req, res);
  });

  /** */
router.post("/contactUsFormMail", function (req, res) {
    subscription.contactUsFormMail(req, res);
  });

  // get payments
router.get("/getPayments", verifyJWTToken, function (req, res) {
    subscription.getPayments(req, res);
  });

  // get Spryple Clients
  router.get("/getSprypleClients", verifyJWTToken, function (req, res) {
    subscription.getSprypleClients(req, res);
  });

  /**addUsers for existing subscription */
  router.post("/addUsers", verifyJWTToken, function (req, res) {
    subscription.addUsers(req, res);
  });

  // get Renewal Details
router.get("/getRenewalDetails", verifyJWTToken, function (req, res) {
    subscription.getRenewalDetails(req, res);
  });

  // get ClientPlan Details
router.post("/getClientPlanDetails", verifyJWTToken, function (req, res) {
    subscription.getClientPlanDetails(req, res);
  });

  /**get_users */
  router.get("/getUsers/:id", verifyJWTToken, function (req, res) {
    subscription.getUsers(req, res);
  });

  /**enable_renew_button */
  router.post("/enableRenewButton", verifyJWTToken, function (req, res) {
    subscription.enableRenewButton(req, res);
  });

  router.post("/renewUsers", verifyJWTToken, function (req, res) {
    subscription.renewUsers(req, res);
  });

  // add_users_display_info
  router.post("/addUsersDisplayInfo", verifyJWTToken, function (req, res) {
    subscription.addUsersDisplayInfo(req, res);
  });

  // renew_users_display_information
  router.post("/renewUsersDisplayInformation", verifyJWTToken, function (req, res) {
    subscription.renewUsersDisplayInformation(req, res);
  });

  /**get_payment_details */
  router.get("/getClientPaymentDetails/:clientid/:companyName", verifyJWTToken,  function (req, res) {
      subscription.getClientPaymentDetails(req, res);
    }
  );
  
  /**change_client_plan */
  router.post("/changeClientPlan", verifyJWTToken, function (req, res) {
    subscription.changeClientPlan(req, res);
  });

  /**get_client_details */
  router.get("/getClientDetails/:clientid/:companyName", verifyJWTToken,  function (req, res) {
      subscription.getClientDetails(req, res);
    }
  );

  router.get("/agreement", function (req, res) {
    subscription.agreement(req, res);
  });

  /**get_unverified_spryple_client */
router.post("/getUnverifiedSprypleClient", function (req, res) {
    subscription.getUnverifiedSprypleClient(req, res);
  });

  
/**get Plan Details by plan Id and client Id */
router.post("/getSpryplePlanDetailsById", function (req, res) {
    subscription.getSpryplePlanDetailsById(req, res);
  });

  /**Get Client Details By ClientId */
router.get("/getSprypleClientDetailsByClientId/:clientId/:companyName", verifyJWTToken,  function (req, res) {
    subscription.getSprypleClientDetailsByClientId(req, res);
  }
);

/**get client payments invoice history */
router.get("/getPaymentsDetailsByClientId/:clientid/:companyName", verifyJWTToken,  function (req, res) {
    subscription.getPaymentsDetailsByClientId(req, res);
  }
);


/**get payments invoice history by payment Id */
router.get("/getPaymentInvoiceDataByPaymentid/:clientid/:companyName", verifyJWTToken,  function (req, res) {
    subscription.getPaymentInvoiceDataByPaymentid(req, res);
  }
);

/**get all spryple clients */
router.get("/getAllSprypleClientDetails/:companyName", verifyJWTToken,  function (req, res) {
    subscription.getAllSprypleClientDetails(req, res);
  }
);

/**get Spryple Activations Count By Month */
router.get("/getSprypleActivationsCountByMonth/:date/:companyName", verifyJWTToken,  function (req, res) {
    subscription.getSprypleActivationsCountByMonth(req, res);
  }
);

/**get Spryple Activations Count By Year */
router.get("/getSprypleActivationsCountByYear/:date/:companyName", verifyJWTToken,  function (req, res) {
    subscription.getSprypleActivationsCountByYear(req, res);
  }
);

/**get all spryple clients */
router.get("/getSprypleClientsStatusWiseCount/:companyName", verifyJWTToken,  function (req, res) {
    subscription.getSprypleClientsStatusWiseCount(req, res);
  }
);

/**clients whose subscription ends / ended within ?days */
router.get("/getSprypleClientsExpiryList/:companyName", verifyJWTToken, function (req, res) {
    subscription.getSprypleClientsExpiryList(req, res);
  }
);

/**get spryple revenue By month */
router.get("/getRevenueByMonth/:date/:companyName", verifyJWTToken,  function (req, res) {
    subscription.getRevenueByMonth(req, res);
  }
);

router.post("/setSprypleClientPlanPayment", function (req, res) {
    subscription.setSprypleClientPlanPayment(req, res);
  });

  /**get Year Wise Clients Count */
router.get("/getYearWiseClientsCount/:companyName", verifyJWTToken,  function (req, res) {
    subscription.getYearWiseClientsCount(req, res);
  }
);

/**get Month Wise Clients Count By Year */
router.get("/getMonthWiseClientsCountByYear/:date/:companyName", verifyJWTToken,  function (req, res) {
    subscription.getMonthWiseClientsCountByYear(req, res);
  }
);

router.get("/getClientSubscriptionDetails/:companyName", verifyJWTToken,  function (req, res) {
    subscription.getClientSubscriptionDetails(req, res);
  }
);

router.post("/paymentFailedMail", function (req, res) {
    subscription.paymentFailedMail(req, res);
  });

  /**get Active Modules */
router.get("/getActiveModules", verifyJWTToken, function (req, res) {
    subscription.getActiveModules(req, res);
  });

  /** */
  router.post("/getAllClientAttendance", verifyJWTToken, function (req, res) {
    subscription.getAllClientAttendance(req, res);
  });

  router.post("/getAllClientAttendanceDashboard", verifyJWTToken, function (req, res) {
    subscription.getAllClientAttendanceDashboard(req, res);
  });

  router.post("/renewUsersDisplayInformationAmount", verifyJWTToken,  function (req, res) {
    subscription.renewUsersDisplayInformationAmount(req, res);
  }
);

/**resume_subscription_display_info */
router.post("/resumeSubscriptionDisplayInfo", verifyJWTToken,  function (req, res) {
    subscription.resumeSubscriptionDisplayInfo(req, res);
  }
);

/**resume_subscription */
router.post("/resumeSubscription", verifyJWTToken, function (req, res) {
    subscription.resumeSubscription(req, res);
  });

  /**get Spryple Plans For Configuration */
router.get("/getSpryplePlansForConfiguration",  function (req, res) {
    subscription.getSpryplePlansForConfiguration(req, res);
  }
);


/**get Spryple Plan Details By Plan Id */
router.post("/getSpryplePlanDetailsByPlanId",  function (req, res) {
    subscription.getSpryplePlanDetailsByPlanId(req, res);
  }
);

/**get Department Wise Employee Count By Shift */
router.get("/getSprypleClientDetailsClientId/:Cid", verifyJWTToken,  function (req, res) {
    subscription.getSprypleClientDetailsClientId(req, res);
  }
);