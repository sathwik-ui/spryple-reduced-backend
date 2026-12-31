var bodyParser = require("body-parser");
var express = require("express");
var app = new express();
var fileUpload = require("express-fileupload");

app.use(
  bodyParser.urlencoded({
    limit: "5mb",
    extended: true,
  })
);
var connection = require("../config/databaseConnection");
var con = connection.switchDatabase();
async function getmainconnection() {
  con = await connection.switchDatabase();
}
getmainconnection();

const jwt = require("jsonwebtoken");
app.use(bodyParser.json({ limit: "5mb" }));
app.use(fileUpload());
app.all("*", function (req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Referrer-Policy", "strict-origin-when-cross-origin");
  res.header("Access-Control-Allow-Headers", "*");
  res.header("Access-Control-Allow-Methods", "*");
  return next();
});
const router = express.Router();
var tds = require("../tds-server");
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

 /**getFinancialYears */
 router.get("/getFinancialYears/:companyName", verifyJWTToken, function (req, res) {
     tds.getFinancialYears(req, res);
   });

  /**get employee TDS deatils */
  router.get("/getEmployeeTdsDetails/:employeeId/:financialYear/:companyName", verifyJWTToken, function (req, res) {
    tds.getEmployeeTdsDetails(req, res);
  });
  
  
  /**validate request button to show the user */
  router.get("/validateTaxDeductExemptionSubmissionStatus",verifyJWTToken, function (req, res) {
    tds.validateTaxDeductExemptionSubmissionStatus(req, res);
  });
  
  /**get all employees TDS deduct exemption requests to show the manager  */
  router.get("/getEmpTdsDeductionPostponeRequests", verifyJWTToken,function (req, res) {
    tds.getEmpTdsDeductionPostponeRequests(req, res);
  });
  
  
  /**set employee exemption request**/
  router.post("/setEmployeeTdsDeductionExemptionRequest", verifyJWTToken,function (req, res) {
    tds.setEmployeeTdsDeductionExemptionRequest(req, res);
  });
  /**Hr/Finance manager approves employee tds deduct exemption request **/
  router.post("/approveTdsDeductionPostponeRequest", verifyJWTToken, function (req, res) {
    tds.approveTdsDeductionPostponeRequest(req, res);
  });
  
  /**get all employees TDS deduct exemption requests to show the manager  */
  router.get("/getEmployeeTdsExempDeclarationWindowDates", verifyJWTToken, function (req, res) {
    tds.getEmployeeTdsExempDeclarationWindowDates(req, res);
  });
  
  /**Hr/Finance manager approves employee tds deduct exemption request **/
  router.post("/setEmpTdsExemptionDeclarationWindowDates", verifyJWTToken,function (req, res) {
    tds.setEmpTdsExemptionDeclarationWindowDates(req, res);
  });
  
  router.get("/getSectionFlags", verifyJWTToken,function (req, res) {
    tds.getSectionFlags(req, res);
  });
  
  router.get("/getSectionOptions",verifyJWTToken, function (req, res) {
    tds.getSectionOptions(req, res);
  });
  
  router.get("/getEmployeeSectionWiseTdsDeclarationCounts", verifyJWTToken,function (req, res) {
    tds.getEmployeeSectionWiseTdsDeclarationCounts(req, res);
  });
  
  router.post("/setEmpTdsExemptionProofUploadWindowDates", verifyJWTToken,function (req, res) {
    tds.setEmpTdsExemptionProofUploadWindowDates(req, res);
  });
  
  router.get("/validateEmployeeTaxExemptionStatus",verifyJWTToken, function (req, res) {
    tds.validateEmployeeTaxExemptionStatus(req, res);
  });
  
  router.post("/setEmployeeTaxExemptionRequest",verifyJWTToken, function (req, res) {
    req.body = JSON.parse(req.body.section)
    tds.setEmployeeTaxExemptionRequest(req, res);
  });
  
  router.get("/getIncomeTaxRegimes", verifyJWTToken,function (req, res) {
    tds.getIncomeTaxRegimes(req, res);
  });
  
  router.get("/getRegimeWisePayableTaxForEmployee",verifyJWTToken, function (req, res) {
    tds.getRegimeWisePayableTaxForEmployee(req, res);
  });
  
  router.get("/getIncomeTaxSectionGroups",verifyJWTToken, function (req, res) {
    tds.getIncomeTaxSectionGroups(req, res);
  });
  
  router.post("/configureEmployeeTaxRegime",verifyJWTToken, function (req, res) {
    tds.configureEmployeeTaxRegime(req, res);
  });
  
  
  router.get("/getTdsAlertOnDashboard",verifyJWTToken, function (req, res) {
    tds.getTdsAlertOnDashboard(req, res);
  });
  
  router.get("/validateDates", verifyJWTToken,function (req, res) {
    tds.validateDates(req, res);
  });
  
  
  router.get("/getEmpBasicDeclarationDetails",verifyJWTToken, function (req, res) {
    tds.getEmpBasicDeclarationDetails(req, res);
  });
  
  
  router.get("/getRelationshipsForTds", verifyJWTToken,function (req, res) {
    tds.getRelationshipsForTds(req, res);
  });
  
  router.get("/getTdsIncomeTaxSections",verifyJWTToken, function (req, res) {
    tds.getTdsIncomeTaxSections(req, res);
  });
  
  router.get("/getSection24bDetails",verifyJWTToken, function (req, res) {
    tds.getSection24bDetails(req, res);
  });
  
  
  router.get("/getSection80dDetails",verifyJWTToken, function (req, res) {
    tds.getSection80dDetails(req, res);
  });
  
  router.get("/getSection80ddDetails",verifyJWTToken, function (req, res) {
    tds.getSection80ddDetails(req, res);
  });
  router.get("/getSection80ddbDetails",verifyJWTToken, function (req, res) {
    tds.getSection80ddbDetails(req, res);
  });
  
  
  router.get("/getFinalSubmitStatus",verifyJWTToken, function (req, res) {
    tds.getFinalSubmitStatus(req, res);
  });
  
  router.post("/calculateTdsAmountsForEmployee",verifyJWTToken, function (req, res) {
    tds.calculateTdsAmountsForEmployee(req, res);
  });
  
  router.get("/getTdsExemptionRequestsForApproval", verifyJWTToken,function (req, res) {
    tds.getTdsExemptionRequestsForApproval(req, res);
  });
  
  router.post("/setEmployeeTdsExemptionRequest",verifyJWTToken ,function (req, res) {
    tds.setEmployeeTdsExemptionRequest(req, res);
  });
  router.post("/setEmployeeDDateExtensionRequest", verifyJWTToken, function (req, res) {
    tds.setEmployeeDDateExtensionRequest(req, res);
  });
  
  router.post("/setEmployeePDateExtensionRequest",verifyJWTToken, function (req, res) {
    tds.setEmployeePDateExtensionRequest(req, res);
  });
  
  
  router.post("/getTdsExemptionRequestsOfEmployeeForApproval", verifyJWTToken, function (req, res) {
    tds.getTdsExemptionRequestsOfEmployeeForApproval(req, res);
  });
  
  router.post("/getEmployeeDetailsForExemptionSubmission", verifyJWTToken, function (req, res) {
    tds.getEmployeeDetailsForExemptionSubmission(req, res);
  });
  
  router.post("/getEmployeeListForExemptionSubmission", verifyJWTToken, function (req, res) {
    tds.getEmployeeListForExemptionSubmission(req, res);
  });
  router.get("/fnGetCurrentFinYearDates", verifyJWTToken, function (req, res) {
    tds.fnGetCurrentFinYearDates(req, res);
  });
  
  router.get("/getEmployeeTdsExempProofUploadWindowDates", verifyJWTToken,function (req, res) {
    tds.getEmployeeTdsExempProofUploadWindowDates(req, res);
  });
  
  router.get("/getTdsPolicies", verifyJWTToken,  function (req, res) {
    tds.getTdsPolicies(req, res);
  });
  
  
  router.get("/getEmployeeAnnualNetSalary", verifyJWTToken,function (req, res) {
    tds.getEmployeeAnnualNetSalary(req, res);
  });
  
  router.post("/setTdsPolicies",verifyJWTToken, function (req, res) {
    tds.setTdsPolicies(req, res);
  });
  
  
  router.get("/getPurchaseFinancialYears", verifyJWTToken,function (req, res) {
    tds.getPurchaseFinancialYears(req, res);
  });
  
  router.get("/getEmployeeHouseProperties", verifyJWTToken,function (req, res) {
    tds.getEmployeeHouseProperties(req, res);
  });
  
  router.post("/setEmployeeHouseProperty", verifyJWTToken,function (req, res) {
      req.body = JSON.parse(req.body.house)
    tds.setEmployeeHouseProperty(req, res);
  });
  
  router.get("/getOtherEarningMaster/:companyName",verifyJWTToken,
    function (req, res) {
    
      tds.getOtherEarningMaster(req, res);
    }
  );
  router.get("/getOtherEarningDetails/:other_earning_id_value/:companyName",verifyJWTToken,
    function (req, res) {
      tds.getOtherEarningDetails(req, res);
    }
  );
  
  router.post("/getEmployeeEarningsForTdsByEmpId", verifyJWTToken, function (req, res) {
    tds.getEmployeeEarningsForTdsByEmpId(req, res);
  });
  
  
  router.post("/setEmployeeEarningForTds",verifyJWTToken, function (req, res) {
    req.body = JSON.parse(req.body.earning)
    tds.setEmployeeEarningForTds(req, res);
  });
  
  router.get(
    "/getEmployeeEarningsForApproval/:financial_year_value/:companyName",verifyJWTToken,
    function (req, res) {
      tds.getEmployeeEarningsForApproval(req, res);
    }
  );
  
  router.post("/setApproveEmployeeEarningForTds", verifyJWTToken, function (req, res) {
    tds.setApproveEmployeeEarningForTds(req, res);
  });
  
  router.post("/setEmployeeTaxExemptionRequestByManager", verifyJWTToken, function (req, res) {
    tds.setEmployeeTaxExemptionRequestByManager(req, res);
  });
  
  router.get("/getHousePropertiesForApproval", verifyJWTToken,function (req, res) {
    tds.getHousePropertiesForApproval(req, res);
  });
  
  router.post("/approveEmployeeHouseProperty",verifyJWTToken, function (req, res) {
  tds.approveEmployeeHouseProperty(req, res);
  });
  router.post("/getEmployeeAnnualRentDetails", verifyJWTToken, function (req, res) {
    tds.getEmployeeAnnualRentDetails(req, res);
  });
  router.post("/setTdsAmountsWhenEarningApproved", verifyJWTToken, function (req, res) {
    tds.setTdsAmountsWhenEarningApproved(req, res);
  });
  router.post("/setTdsAmountsWhenEarningRejected", verifyJWTToken, function (req, res) {
    tds.setTdsAmountsWhenEarningRejected(req, res);
  });
  router.get("/getAnnualRentLimitForNoSubmission/:companyName", verifyJWTToken, function (req, res) {
    tds.getAnnualRentLimitForNoSubmission(req, res);
  });
  
  router.post("/setEmployeeAnnualRent", verifyJWTToken, function (req, res) {
    tds.setEmployeeAnnualRent(req, res);
  });
  
  
  router.get("/getSection24bLimits",verifyJWTToken, function (req, res) {
    tds.getSection24bLimits(req, res);
  });
  
  router.get("/getEmployeeHousePropertiesForEarning/:employee_id_value/:companyName",verifyJWTToken,
    function (req, res) {
      tds.getEmployeeHousePropertiesForEarning(req, res);
    }
  );
  
  
  router.get("/getEmployeeEarningsForManager/:financial_year_value/:companyName",verifyJWTToken,
    function (req, res) {
      tds.getEmployeeEarningsForManager(req, res);
    }
  );
  
  router.post("/getEmployeeAnnualRentsForManager", verifyJWTToken, function (req, res) {
    tds.getEmployeeAnnualRentsForManager(req, res);
  });
  
  router.get("/getHouseRentsForApproval/:financial_year_value/:companyName",verifyJWTToken,
    function (req, res) {
      tds.getHouseRentsForApproval(req, res);
    }
  );
    
  router.get("/getEmployeeHousePropertiesForManager", verifyJWTToken,function (req, res) {
  
    tds.getEmployeeHousePropertiesForManager(req, res);
  });
  
  
  router.get("/getEmployeeEarningsHistory",verifyJWTToken, function (req, res) {
     tds.getEmployeeEarningsHistory(req, res);
  });
  router.get("/getEmployeeHousePropertiesHistory", verifyJWTToken,function (req, res) {
  
    tds.getEmployeeHousePropertiesHistory(req, res);
  });
  
  router.get("/validateTtStatus",verifyJWTToken, function (req, res) {
    tds.validateTtStatus(req, res);
  })
  
  router.get("/getOwnersList", verifyJWTToken,function (req, res) {
    tds.getOwnersList(req, res);
  });
  
  router.get("/getEmployeeHouseRentHistory",verifyJWTToken, function (req, res) {
  
    tds.getEmployeeHouseRentHistory(req, res);
  });
  
  router.get("/getHousePropertyDetails", verifyJWTToken,function (req, res) {
    tds.getHousePropertyDetails(req, res);
  });
  
  router.get("/getSection80ccd2Limit", verifyJWTToken,function (req, res) {
    tds.getSection80ccd2Limit(req, res);
  });
  
  router.post("/setEmployeePreviousCompanyPayment", verifyJWTToken,function (req, res) {
    req.body = JSON.parse(req.body.previouscompany)
    tds.setEmployeePreviousCompanyPayment(req, res);
    });
  router.get("/getPrevCompanyPayRequestsForApproval",verifyJWTToken, function (req, res) {
    tds.getPrevCompanyPayRequestsForApproval(req, res);
  });
  
  router.get("/getEmployeePreviousCompanyPaymentsHistory",verifyJWTToken, function (req, res) {
   tds.getEmployeePreviousCompanyPaymentsHistory(req, res);
  });

  router.get("/getPreviousCompanyPayments", verifyJWTToken,function (req, res) {
    tds.getPreviousCompanyPayments(req, res);
  });

  router.post("/calculateTdsAmountsForNewEmployee", verifyJWTToken,function (req, res) {
    tds.calculateTdsAmountsForNewEmployee(req, res);
    });

  router.post("/approveEmployeeHouseRent",verifyJWTToken ,function (req, res) {
      tds.approveEmployeeHouseRent(req, res);
    });
  
    router.post("/approveEmployeePreviousCompanyPayment",verifyJWTToken ,function (req, res) {
      tds.approveEmployeePreviousCompanyPayment(req, res);
    });


   router.post("/getTdsTaxableEmployeesList", verifyJWTToken, function (req, res) {
    tds.getTdsTaxableEmployeesList(req, res);
  });

  router.post("/getTdsForm16DataDorFinance", verifyJWTToken, function (req, res) {
    tds.getTdsForm16DataDorFinance(req, res);  
  });
