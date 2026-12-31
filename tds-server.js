const bodyParser = require("body-parser");
const express = require("express");
const fs = require("fs");
const path = require("path");
const fileUpload = require("express-fileupload");
const nodemailer = require("nodemailer");
const app = new express();
app.use(bodyParser.json());
app.use(
  bodyParser.urlencoded({
    limit: "5mb",
    extended: true,
  })
);
var connection = require("./config/databaseConnection");
const { Console } = require("console");
const apiType = "TDSAPI";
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
var common = require('./common-server');
const { result } = require("underscore");
var saveSuccessMsg = "Data saved successfully.";
var fetchSuccessMsg = "Data fetched successfully.";
var noDataMsg = "No data found.";
var noResponseMsg = "there is no response from api call.";
var SqlErrorMsg = "API call failed.";
var catchErrorMsg = "Internal server catch error.";
var DbErrorMsg = "Database Name is missed.";
module.exports = {
  getFinancialYears: getFinancialYears,
  getEmployeeTdsDetails: getEmployeeTdsDetails,
  validateTaxDeductExemptionSubmissionStatus: validateTaxDeductExemptionSubmissionStatus,
  getEmpTdsDeductionPostponeRequests: getEmpTdsDeductionPostponeRequests,
  setEmployeeTdsDeductionExemptionRequest: setEmployeeTdsDeductionExemptionRequest,
  approveTdsDeductionPostponeRequest: approveTdsDeductionPostponeRequest,
  getEmployeeTdsExempDeclarationWindowDates: getEmployeeTdsExempDeclarationWindowDates,
  setEmpTdsExemptionDeclarationWindowDates: setEmpTdsExemptionDeclarationWindowDates,
  getSectionFlags: getSectionFlags,
  getSectionOptions: getSectionOptions,
  getEmployeeSectionWiseTdsDeclarationCounts: getEmployeeSectionWiseTdsDeclarationCounts,
  setEmpTdsExemptionProofUploadWindowDates: setEmpTdsExemptionProofUploadWindowDates,
  validateEmployeeTaxExemptionStatus: validateEmployeeTaxExemptionStatus,
  setEmployeeTaxExemptionRequest: setEmployeeTaxExemptionRequest,
  getIncomeTaxRegimes: getIncomeTaxRegimes,
  getRegimeWisePayableTaxForEmployee: getRegimeWisePayableTaxForEmployee,
  getIncomeTaxSectionGroups: getIncomeTaxSectionGroups,
  configureEmployeeTaxRegime: configureEmployeeTaxRegime,
  getTdsAlertOnDashboard: getTdsAlertOnDashboard,
  validateDates: validateDates,
  getEmpBasicDeclarationDetails: getEmpBasicDeclarationDetails,
  getRelationshipsForTds: getRelationshipsForTds,
  getTdsIncomeTaxSections: getTdsIncomeTaxSections,
  getSection24bDetails: getSection24bDetails,
  getSection80dDetails: getSection80dDetails,
  getSection80ddDetails: getSection80ddDetails,
  getSection80ddbDetails: getSection80ddbDetails,
  getFinalSubmitStatus: getFinalSubmitStatus,
  calculateTdsAmountsForEmployee: calculateTdsAmountsForEmployee,
  setEmployeeDDateExtensionRequest: setEmployeeDDateExtensionRequest,
  setEmployeePDateExtensionRequest: setEmployeePDateExtensionRequest,
  getTdsExemptionRequestsOfEmployeeForApproval: getTdsExemptionRequestsOfEmployeeForApproval,
  getEmployeeDetailsForExemptionSubmission: getEmployeeDetailsForExemptionSubmission,
  getEmployeeListForExemptionSubmission: getEmployeeListForExemptionSubmission,
  fnGetCurrentFinYearDates: fnGetCurrentFinYearDates,
  getEmployeeTdsExempProofUploadWindowDates: getEmployeeTdsExempProofUploadWindowDates,
  getTdsExemptionRequestsForApproval: getTdsExemptionRequestsForApproval,
  setEmployeeTdsExemptionRequest: setEmployeeTdsExemptionRequest,
  getTdsPolicies: getTdsPolicies,
  getEmployeeAnnualNetSalary: getEmployeeAnnualNetSalary,
  setTdsPolicies: setTdsPolicies,
  getPurchaseFinancialYears: getPurchaseFinancialYears,
  getEmployeeHouseProperties: getEmployeeHouseProperties,
  setEmployeeHouseProperty: setEmployeeHouseProperty,
  getOtherEarningMaster: getOtherEarningMaster,
  getOtherEarningDetails: getOtherEarningDetails,
  getEmployeeEarningsForTdsByEmpId: getEmployeeEarningsForTdsByEmpId,
  setEmployeeEarningForTds: setEmployeeEarningForTds,
  getEmployeeEarningsForApproval: getEmployeeEarningsForApproval,
  setApproveEmployeeEarningForTds: setApproveEmployeeEarningForTds,
  setEmployeeTaxExemptionRequestByManager: setEmployeeTaxExemptionRequestByManager,
  getHousePropertiesForApproval: getHousePropertiesForApproval,
  approveEmployeeHouseProperty: approveEmployeeHouseProperty,
  getEmployeeAnnualRentDetails: getEmployeeAnnualRentDetails,
  setTdsAmountsWhenEarningApproved: setTdsAmountsWhenEarningApproved,
  setTdsAmountsWhenEarningRejected: setTdsAmountsWhenEarningRejected,
  getSection24bLimits: getSection24bLimits,
  getAnnualRentLimitForNoSubmission: getAnnualRentLimitForNoSubmission,
  setEmployeeAnnualRent: setEmployeeAnnualRent,
  getEmployeeHousePropertiesForEarning: getEmployeeHousePropertiesForEarning,
  getEmployeeEarningsHistory: getEmployeeEarningsHistory,
  getEmployeeEarningsForManager: getEmployeeEarningsForManager,
  getEmployeeAnnualRentsForManager: getEmployeeAnnualRentsForManager,
  getHouseRentsForApproval: getHouseRentsForApproval,
  approveEmployeeHouseRent: approveEmployeeHouseRent,
  getEmployeeHousePropertiesForManager: getEmployeeHousePropertiesForManager,
  validateTtStatus: validateTtStatus,
  getEmployeeHousePropertiesHistory: getEmployeeHousePropertiesHistory,
  getOwnersList: getOwnersList,
  getEmployeeHouseRentHistory: getEmployeeHouseRentHistory,
  getHousePropertyDetails: getHousePropertyDetails,
  getSection80ccd2Limit: getSection80ccd2Limit,
  setEmployeePreviousCompanyPayment: setEmployeePreviousCompanyPayment,
  getPreviousCompanyPayments: getPreviousCompanyPayments,
  getPrevCompanyPayRequestsForApproval: getPrevCompanyPayRequestsForApproval,
  getEmployeePreviousCompanyPaymentsHistory: getEmployeePreviousCompanyPaymentsHistory,
  approveEmployeePreviousCompanyPayment: approveEmployeePreviousCompanyPayment,
  calculateTdsAmountsForNewEmployee: calculateTdsAmountsForNewEmployee,
  
  getTdsTaxableEmployeesList:getTdsTaxableEmployeesList,
  getTdsForm16DataDorFinance:getTdsForm16DataDorFinance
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

async function getFinancialYears(req, res) {
  try {
    var dbName = await getDatebaseName(req.params.companyName);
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
        "CALL `get_financial_years`()",
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_financial_years", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: DbErrorMsg });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_financial_years", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchErrorMsg });

  }
}

/**get employee deduct exemption deatils */
async function getEmployeeTdsDetails(req, res) {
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
        "CALL `get_employee_tds_details` (?,?)",
        [Number(req.params.employeeId), req.params.financialYear],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_employee_tds_details", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: DbErrorMsg });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_employee_tds_details", "get", JSON.stringify(req.params), e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchErrorMsg });
  }

}



async function validateTaxDeductExemptionSubmissionStatus(req, res) {
  try {

    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `validate_tax_deduct_exemption_submission_status` (?,?,?)",
        [Number(req.query.employeeId), Number(req.query.Year), Number(req.query.month)],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_payroll_sections", "GET", req.query, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: DbErrorMsg });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "validate_tax_deduct_exemption_submission_status", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchErrorMsg });
  }


}


/**get all employees TDS deduct exemption requests to show the manager  */
async function getEmpTdsDeductionPostponeRequests(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_emp_tds_deduction_postpone_requests` (?,?)",
        [req.query.financialYear, Number(req.query.managerId)],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_emp_tds_deduction_postpone_requests", "GET", req.query, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: DbErrorMsg });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_emp_tds_deduction_postpone_requests", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchErrorMsg });
  }


}
/**set employee exemption request**/
async function setEmployeeTdsDeductionExemptionRequest(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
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
        "CALL `set_employee_tds_deduction_exemption_request` (?,?,?,?,?,?)",
        [
          req.body.employeeId,
          req.body.year,
          req.body.month,
          req.body.monthlyGrossSalary,
          req.body.deductibleAmount,
          req.body.createdBy
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "set_employee_tds_deduction_exemption_request", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            res.send({ status: true, data: result });
          }
        }
      );
    } else {
      res.send({ status: false, Message: DbErrorMsg });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_employee_tds_deduction_exemption_request", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchErrorMsg });

  }
}


/**Hr/Finance manager approves employee tds deduct exemption request **/
async function approveTdsDeductionPostponeRequest(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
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
        "CALL `approve_tds_deduction_postpone_request` (?,?,?,?,?,?)",
        [
          req.body.requestId,
          req.body.status,
          req.body.rejectionReason,
          req.body.userId,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "approve_tds_deduction_postpone_request", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            res.send({ status: true, data: result });
          }
        }
      );
    } else {
      res.send({ status: false, Message: DbErrorMsg });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "approve_tds_deduction_postpone_request", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchErrorMsg });

  }
}


/**get all employees TDS deduct exemption requests to show the manager  */
async function getEmployeeTdsExempDeclarationWindowDates(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_employee_tds_exemp_declaration_window_dates` (?)",
        [req.query.financialYear],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_employee_tds_exemp_declaration_window_dates", "GET", req.query, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.send({ status: false, code: 404, message: noDataMsg });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: DbErrorMsg });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_employee_tds_exemp_declaration_window_dates", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchErrorMsg });
  }


}


/**Hr/Finance manager approves employee tds deduct exemption request **/
async function setEmpTdsExemptionDeclarationWindowDates(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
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
        "CALL `set_emp_tds_exemption_declaration_window_dates` (?,?,?)",
        [
          req.body.employeeIds,
          req.body.windowOpenDate,
          req.body.windowCloseDate,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "set_emp_tds_exemption_declaration_window_dates", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            res.send({ status: true, data: result });
          }
        }
      );
    } else {
      res.send({ status: false, Message: DbErrorMsg });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_payroll_sections", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchErrorMsg });
  }
}



/**get all flags related to sections or all flgs for all sections*/
async function getSectionFlags(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_section_flags` (?)",
        [req.query.sectionId ? Number(req.query.sectionId) : null],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_section_flags", "GET", req.query, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: DbErrorMsg });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_section_flags", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchErrorMsg });
  }
}

/**get all flags related to sections or all flgs for all sections*/
async function getSectionOptions(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_section_options` (?)",
        [req.query.sectionId ? Number(req.query.sectionId) : null],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_section_options", "GET", req.query, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_section_options", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}



/**get all sections along with submit and approve count related to employee*/
async function getEmployeeSectionWiseTdsDeclarationCounts(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_employee_section_wise_tds_declaration_counts` (?,?)",
        [req.query.employeeId, req.query.financialYear],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_employee_section_wise_tds_declaration_counts", "GET", req.query, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_employee_section_wise_tds_declaration_counts", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function setEmpTdsExemptionProofUploadWindowDates(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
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
        "CALL `set_emp_tds_exemption_proof_upload_window_dates` (?,?,?)",
        [
          req.body.employeeIds,
          req.body.windowOpenDate,
          req.body.windowCloseDate,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "set_emp_tds_exemption_proof_upload_window_dates", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            res.send({ status: true, data: result });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_emp_tds_exemption_proof_upload_window_dates", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchErrorMsg });
  }
}


async function validateEmployeeTaxExemptionStatus(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `validate_employee_tax_exemption_status` (?,?)",
        [Number(req.query.employeeId), req.query.financialYear],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "validate_employee_tax_exemption_status", "GET", req.query, err.sqlMessage, null, companyName);

          } else {
           // console.log('no data found.')
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "validate_employee_tax_exemption_status", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }


}




async function setEmployeeTaxExemptionRequest(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let output = null
    if (req.files) {
      output = await uploadFileTDS(req, 'taxExemption')
      req.body.fileName = output.fileName
      req.body.documentPath = `TDS/${req.body.employeeId}/taxExemption`
    } else if (req.body.existingFileName && !req.body.documentPath && !req.body.fileName) {
      removeTdsFile(`TDS/${req.body.employeeId}/addHouseProperty/${req.body.existingFileName}`)
    }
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
        "CALL `set_employee_tax_exemption_request` (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
        [
          req.body.id,
          req.body.employeeId,
          req.body.financialYear,
          req.body.sectionId,
          req.body.categoryId,
          req.body.relationshipId,
          req.body.age,
          req.body.disabilityPercentage,
          req.body.documentPath,
          req.body.fileName,
          req.body.propertyId,
          req.body.Id24b,
          req.body.id80d,
          req.body.amountDeclared,
          req.body.submissionStatus,
          req.body.createdBy,
          req.body.updatedBy
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "set_employee_tax_exemption_request", "POST", req.body, err.sqlMessage, null, companyName);


          } else {
            res.send({ status: true, data: result });
            if ((output && output.removePath) || req.body.isDeleted) {
              removeTdsFile(output ? output.removePath : `TDS/${req.body.employeeId}/addHouseProperty/${req.body.existingFileName}`)
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });

    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_payroll_sections", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchErrorMsg });

  }
}



async function getIncomeTaxRegimes(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_income_tax_regimes` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_income_tax_regimes", "GET", req.query, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_income_tax_regimes", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }


}



async function getRegimeWisePayableTaxForEmployee(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_regime_wise_payable_tax_for_employee` (?,?,?,?)",
        [
          req.query.employeeId,
          req.query.financialYear,
          req.query.regimeId,
          req.query.exemptionAmount
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_regime_wise_payable_tax_for_employee", "GET", req.query, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_regime_wise_payable_tax_for_employee", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }


}



async function getIncomeTaxSectionGroups(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_income_tax_section_groups` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_income_tax_section_groups", "GET", req.query, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_income_tax_section_groups", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }


}



async function configureEmployeeTaxRegime(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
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
        "CALL `configure_employee_tax_regime` (?,?,?)",
        [
          req.body.employeeId,
          req.body.financialYear,
          req.body.regimeId,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "configure_employee_tax_regime", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            res.send({ status: true, data: result });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "configure_employee_tax_regime", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchErrorMsg });


  }
}


async function getTdsAlertOnDashboard(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_tds_alert_on_dashboard` (?,?)",
        [
          req.query.employeeId,
          req.query.financialYear,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_tds_alert_on_dashboard", "GET", req.query, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_tds_alert_on_dashboard", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }


}


async function validateDates(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `validate_dates` (?,?)",
        [
          req.query.employeeId,
          req.query.financialYear,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "validate_dates", "GET", req.query, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "validate_dates", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }


}




async function getEmpBasicDeclarationDetails(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_emp_basic_declaration_details` (?,?)",
        [
          req.query.employeeId,
          req.query.financialYear,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_emp_basic_declaration_details", "GET", req.query, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.send({ status: false, code: 404, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.status(200).send({ status: false, message: noDataMsg });

    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_emp_basic_declaration_details", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }


}





async function getRelationshipsForTds(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_relationships_for_tds` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_relationships_for_tds", "get", req.query, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_relationships_for_tds", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }


}


async function getTdsIncomeTaxSections(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_income_tax_sections` (?,?)",
        [
          req.query.financialYear,
          req.query.employeeId,

        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_income_tax_sections", "GET", req.query, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_income_tax_sections", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }


}


async function getSection24bDetails(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_section_24b_details` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_section_24b_details", "GET", req.query, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });


            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_section_24b_details", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}

async function getSection80dDetails(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_section_80d_details` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_section_80d_details", "GET", req.query, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_section_80d_details", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}


async function getSection80ddDetails(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_section_80dd_details` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_payroll_sections", "GET", req.query, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_section_80dd_details", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}


async function getSection80ddbDetails(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_section_80ddb_details` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_section_80ddb_details", "GET", req.query, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_section_80ddb_details", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}


async function getFinalSubmitStatus(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_final_submit_status` (?,?)",
        [
          req.query.employeeId,
          req.query.financialYear
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_final_submit_status", "GET", req.query, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_final_submit_status", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}


async function calculateTdsAmountsForEmployee(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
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
        "CALL `calculate_tds_amounts_for_employee` (?,?)",
        [
          req.body.financialYear,
          req.body.employeeId,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "calculate_tds_amounts_for_employee", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            res.send({ status: true, data: result });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "calculate_tds_amounts_for_employee", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchErrorMsg });

  }
}


async function setEmployeeDDateExtensionRequest(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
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
        "CALL `set_employee_ddate_extension_request` (?,?,?)",
        [
          req.body.employeeId,
          req.body.financialYear,
          req.body.reason
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "set_employee_ddate_extension_request", "POST", req.body, err.sqlMessage, null, companyName);


          } else {
            res.send({ status: true, data: result });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_employee_ddate_extension_request", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchErrorMsg });

  }
}


async function setEmployeePDateExtensionRequest(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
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
        "CALL `set_employee_pdate_extension_request` (?,?,?)",
        [
          req.body.employeeId,
          req.body.financialYear,
          req.body.reason
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "set_employee_pdate_extension_request", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            res.send({ status: true, data: result });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_employee_pdate_extension_request", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchErrorMsg });


  }
}

async function getTdsExemptionRequestsOfEmployeeForApproval(req, res) {

  try {
    let financial_year_value = req.body.financial_year;
    let employee_id_value = req.body.empid;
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
        "CALL `get_tds_exemption_requests_of_employee_for_approval` (?,?)",
        [financial_year_value, employee_id_value],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_tds_exemption_requests_of_employee_for_approval", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noResponseMsg });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_tds_exemption_requests_of_employee_for_approval", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}


async function getEmployeeDetailsForExemptionSubmission(req, res) {
  try {
    let financial_year_value = req.body.financial_year;
    let employee_id_value = req.body.empid;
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
        "CALL `get_employee_details_for_exemption_submission` (?,?)",
        [employee_id_value, financial_year_value],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_employee_details_for_exemption_submission", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noResponseMsg });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_employee_details_for_exemption_submission", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function getEmployeeListForExemptionSubmission(req, res) {
  try {
    let financial_year_value = req.body.financial_year;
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
        "CALL `get_employee_list_for_exemption_submission` (?)",
        [financial_year_value],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_employee_list_for_exemption_submission", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_employee_list_for_exemption_submission", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}


async function fnGetCurrentFinYearDates(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "select `fn_get_current_fin_year_dates`() as one",
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "fn_get_current_fin_year_dates", "GET", req.query, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0]) {
              let output = [JSON.parse(result[0].one)]
              res.send({ status: true, data: output });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "fn_get_current_fin_year_dates", "get_fin_yr", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}

async function getEmployeeTdsExempProofUploadWindowDates(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_employee_tds_exemp_proof_upload_window_dates` (?)",
        [
          req.query.financialYear
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_employee_tds_exemp_proof_upload_window_dates", "GET", req.query, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_employee_tds_exemp_proof_upload_window_dates", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}


async function setEmployeeDDateExtensionRequest(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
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
        "CALL `set_employee_ddate_extension_request` (?,?,?)",
        [
          req.body.employeeId,
          req.body.financialYear,
          req.body.reason
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "set_employee_ddate_extension_request", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            res.send({ status: true, data: result });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_employee_ddate_extension_request", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchErrorMsg });
  }
}


async function getTdsExemptionRequestsOfEmployeeForApproval(req, res) {
  try {
    let financial_year_value = req.body.financial_year;
    let employee_id_value = req.body.empid;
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
        "CALL `get_tds_exemption_requests_of_employee_for_approval` (?,?)",
        [financial_year_value, employee_id_value],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_tds_exemption_requests_of_employee_for_approval", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_tds_exemption_requests_of_employee_for_approval", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}


async function getEmployeeDetailsForExemptionSubmission(req, res) {
  try {
    let financial_year_value = req.body.financial_year;
    let employee_id_value = req.body.empid;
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
        "CALL `get_employee_details_for_exemption_submission` (?,?)",
        [employee_id_value, financial_year_value],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_employee_details_for_exemption_submission", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noResponseMsg });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_employee_details_for_exemption_submission", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function getEmployeeListForExemptionSubmission(req, res) {
  try {
    let financial_year_value = req.body.financial_year;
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
        "CALL `get_employee_list_for_exemption_submission` (?)",
        [financial_year_value],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_employee_list_for_exemption_submission", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_employee_list_for_exemption_submission", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}


async function fnGetCurrentFinYearDates(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "select `fn_get_current_fin_year_dates`() as one",
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "fn_get_current_fin_year_dates", "GET", req.query, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0]) {
              let output = [JSON.parse(result[0].one)]
              res.send({ status: true, data: output });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "fn_get_current_fin_year_dates", "get_fin_yr", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}

async function getEmployeeTdsExempProofUploadWindowDates(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_employee_tds_exemp_proof_upload_window_dates` (?)",
        [
          req.query.financialYear
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_employee_tds_exemp_proof_upload_window_dates", "GET", req.query, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_employee_tds_exemp_proof_upload_window_dates", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}

async function getTdsExemptionRequestsForApproval(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
    let financial_year_value = req.query.financialYear;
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
        "CALL `get_tds_exemption_requests_for_approval` (?)", [financial_year_value],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_tds_exemption_requests_for_approval", "GET", req.query, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_tds_exemption_requests_for_approval", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function setEmployeeTdsExemptionRequest(req, res) {
  try {
    let payload = req.body;
    let dbName = await getDatebaseName(payload.companyName);
    let companyName = payload.companyName;
    let peted_id = payload.peted_id;
    let status_value = payload.status_value;
    let approved_value = payload.approved_value;
    let rejection_reason = payload.rejection_reason;
    let mgr_id_value = payload.mgr_id_value;
    var listOfConnections = {};

    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
      }
      listOfConnections[companyName].query(
        "CALL `set_employee_tds_exemption_request` (?,?,?,?,?)",
        [peted_id, status_value, approved_value, rejection_reason, mgr_id_value],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "set_employee_tds_exemption_request", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              if (status_value === 'Rejected') {
                await updateTdsAmountsWhenSubmissionRejected(payload);
              } else {
                await updateTdsAmountsWhenSubmissionApproved(payload)
              }
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "set_employee_tds_exemption_request", "post", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function getTdsPolicies(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_tds_policies` (?)",
        [
          req.query.financialYear
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_payroll_sections", "GET", req.query, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_tds_policies", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}

async function getEmployeeAnnualNetSalary(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_employee_annual_net_salary` (?,?)",
        [
          req.query.employeeId,
          req.query.financialYear
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_employee_annual_net_salary", "GET", req.query, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_employee_annual_net_salary", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}


async function setTdsPolicies(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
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
        "CALL `set_tds_policies` (?)",
        [
          JSON.stringify(req.body.tdsPolices),
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "set_tds_policies", "POST", req.body, err.sqlMessage, null, companyName);


          } else {
            res.send({ status: true, data: result[0] });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_tds_policies", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchErrorMsg });

  }
}


async function getPurchaseFinancialYears(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_purchase_financial_years` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_purchase_financial_years", "GET", req.query, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_purchase_financial_years", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}


async function getEmployeeHouseProperties(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_employee_house_properties` (?)",
        [req.query.employeeId],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_employee_house_properties", "GET", req.query, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_employee_house_properties", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}


async function setEmployeeHouseProperty(req, res) {
  try {
    let output = null
    if (req.files) {
      output = await uploadFileTDS(req, 'addHouseProperty')
      req.body.fileName = output.fileName
      req.body.documentPath = `TDS/${req.body.employeeId}/addHouseProperty`
    } else if ((req.body.existingFileName && !req.body.documentPath && !req.body.fileName)) {
      removeTdsFile(`TDS/${req.body.employeeId}/addHouseProperty/${req.body.existingFileName}`)
    }
    var dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let created_by = req.body.createdBy ? req.body.createdBy : req.body.employeeId;
    let updated_by = req.body.updatedBy ? req.body.updatedBy : req.body.employeeId;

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
        "CALL `set_employee_house_property` (?,?,?,?,?,?,?,?,?,?,?)",
        [
          req.body.id,
          req.body.employeeId,
          req.body.propertyName,
          req.body.financialYear,
          req.body.purchaseFinYear,
          req.body.id24b,
          req.body.documentPath,
          req.body.fileName,
          req.body.status,
          created_by,
          updated_by,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "set_employee_house_property", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            res.send({ status: true, data: result[0] });
            if (output && output.removePath || req.body.isDeleted) {
              removeTdsFile(output ? output.removePath : `TDS/${req.body.employeeId}/addHouseProperty/${req.body.existingFileName}`)
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });

    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_employee_house_property", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchErrorMsg });

  }
}

async function updateTdsAmountsWhenSubmissionRejected(req) {
  let payload = req;
  return new Promise(async (resolve, reject) => {
    try {
      let dbName = await getDatebaseName(payload.companyName);
      let companyName = payload.companyName;
      let employee_id_value = payload.employee_id;
      let financial_year_value = payload.financial_year;
      let amount_value = payload.declared_amount;
      var listOfConnections = {};
      if (dbName) {
        listOfConnections = connection.checkExistingDBConnection(companyName);
        if (!listOfConnections.succes) {
          listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
        }
        listOfConnections[companyName].query(
          "CALL `update_tds_amounts_when_submission_rejected` (?,?,?)",
          [employee_id_value, financial_year_value, amount_value],
          function (err, result, fields) {
            if (err) {
              reject({ code: 500, status: false, message: 'API call failed' });
              setErrorLogs(apiType, "update_tds_amounts_when_submission_rejected", "post", req, err.sqlMessage, null, companyName);
            } else {
              if (result && result[0] && result[0].length > 0) {
                resolve({ status: true, data: result[0], message: "Data saved successfully." });
              } else {
                resolve({ status: false, code: 404, message: 'there is no response from api call' });
              }
            }
          }
        );
      } else {
        reject({ status: false, Message: "Database Name is missed" });
      }
    } catch (e) {
      reject(e);
      setErrorLogs(apiType, "update_tds_amounts_when_submission_rejected", "post", JSON.stringify(req), e.message, null, null);
    }
  });
}

async function getOtherEarningMaster(req, res) {
  let companyName = req.params.companyName || '';
  try {
    let params = {

    }
    let results = await common.execProcedureOnDb('get_other_earning_master', params, companyName);
    if (results.err)
      res.send({ status: false, message: results.err });
    else if (results.result) {
      res.send({ data: results.result, status: true });
    }
  }
  catch (e) {
    await common.setErrorLogs(apiType, 'get_other_earning_master', 'GET', req.params, e.message, null, companyName, null);
    res.send({ status: false, Message: e.message });
  }
}

async function getOtherEarningDetails(req, res) {
  let companyName = req.params.companyName || '';
  try {
    let params = {
      other_earning_id_value: req.params.other_earning_id_value
    }
    let results = await common.execProcedureOnDb('get_other_earning_details', params, companyName);

    if (results.err)
      res.send({ status: false, message: results.err });
    else if (results.result) {
      res.send({ data: results.result, status: true });
    }
  }
  catch (e) {
    await common.setErrorLogs(apiType, 'get_other_earning_details', 'GET', req.params, e.message, null, companyName, null);
    res.send({ status: false, Message: e.message });
  }
}

async function getEmployeeEarningsForTdsByEmpId(req, res) {
  let companyName = req.body.companyName || '';
  try {
    let params = {
      employee_id_value: req.body.employee_id_value,
      financial_year_value: req.body.financial_year_value,
    }
    let results = await common.execProcedureOnDb('get_employee_earnings_for_tds', params, companyName);
    if (results.err)
      res.send({ status: false, message: results.err });
    else if (results.result) {
      res.send({ data: results.result, status: true });
    }
  }
  catch (e) {
    await common.setErrorLogs(apiType, 'getEmployeeEarningsForTdsByEmpId', 'POST', req.body, e.message, null, companyName, null);
    res.send({ status: false, Message: e.message });
  }
}
//setEmployeeEarningForTds

async function setEmployeeEarningForTds(req, res) {
  let output = null

  if (req.files) {
    output = await uploadFileTDS(req, 'addOtherEarning')
    req.body.fileName = output.fileName
    req.body.documentPath = `TDS/${req.body.employeeId}/addOtherEarning`
  } else if (req.body.existingFileName && !req.body.documentPath && !req.body.fileName) {
    removeTdsFile(`TDS/${req.body.employeeId}/addOtherEarning/${req.body.existingFileName}`)
  }
  let companyName = req.body.companyName || '';
  try {
    let params = {
      id_value: req.body.id_value,
      employee_id_value: req.body.employeeId,
      financial_year_value: req.body.financial_year_value,
      other_earning_id_value: req.body.other_earning_id_value,
      other_earning_detail_id_value: req.body.other_earning_detail_id_value,
      house_property_id_value: req.body.house_property_id_value,
      earning_amount_value: req.body.earning_amount_value,
      document_path_value: req.body.documentPath,
      file_name_value: req.body.fileName,
      submission_status: req.body.submission_status,
      mgr_id_value: req.body.mgr_id_value
    }
    let results = await common.execProcedureOnDb('set_employee_earning_for_tds', params, companyName, 'POST');
    if (results.err) {
      let companyName = req.body.companyName;
      setErrorLogs(apiType, "set_employee_earning_for_tds", "POST", req.body, e.message, null, companyName);
      return res.status(500).send({ status: false, message: catchErrorMsg });

    }

    else if (results.result) {
      res.send({ data: results.result, status: true });
      if ((output && output.removePath) || req.body.isDeleted) {
        removeTdsFile(output ? output.removePath : `TDS/${req.body.employeeId}/addOtherEarning/${req.body.existingFileName}`)
      }
    }
  }
  catch (e) {
    await common.setErrorLogs(apiType, 'setEmployeeEarningForTds', 'POST', req.body, e.message, null, companyName, null);
    res.send({ status: false, Message: e.message });
  }
}

async function getEmployeeEarningsForApproval(req, res) {
  let companyName = req.params.companyName || '';
  try {
    let params = {
      financial_year_value: req.params.financial_year_value
    }
    let results = await common.execProcedureOnDb('get_employee_earnings_for_approval', params, companyName);

    if (results.err)
      res.send({ status: false, message: results.err });
    else if (results.result) {
      res.send({ data: results.result, status: true });
    }
  }
  catch (e) {
    await common.setErrorLogs(apiType, 'get_employee_earnings_for_approval', 'GET', req.params, e.message, null, companyName, null);
    res.send({ status: false, Message: e.message });
  }
}

async function setApproveEmployeeEarningForTds(req, res) {
  let companyName = req.body.companyName || '';
  try {
    let params = {
      peoem_id: req.body.peoem_id,
      status_value: req.body.status_value,
      approved_value: req.body.approved_value,
      rejection_reason_value: req.body.rejection_reason_value,
      mgr_id_value: req.body.mgr_id_value,
    }
    let results = await common.execProcedureOnDb('approve_employee_earning_for_tds', params, companyName, 'POST');
    if (results.err)
      res.send({ status: false, message: results.err });
    else if (results.result) {
      res.send({ data: results.result, status: true });
    }
  }
  catch (e) {
    await common.setErrorLogs(apiType, 'approve_employee_earning_for_tds', 'POST', req.body, e.message, null, companyName, null);
    res.send({ status: false, Message: e.message });
  }
}



function uploadFileTDS(req, afterEmployeeIdFolderName) {
  return new Promise((reslove) => {
    // Assuming `req.files.file` and `req.body.employeeId` are available
    const file = req.files.file;
    let uploadPath = path.join('./', 'TDS');

    // Check if the 'TDS' directory exists
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath);
    }

    // Create the subfolder for the employee (ensure it's a string)
    let subFolderPath = path.join(uploadPath, req.body.employeeId.toString());
    // Check if the subfolder for the employee exists
    if (!fs.existsSync(subFolderPath)) {
      fs.mkdirSync(subFolderPath);
    }

    // Create the min for the employee (ensure it's a string)
    let min = path.join(subFolderPath, afterEmployeeIdFolderName)

    // Check if the min for the subfolder exists
    if (!fs.existsSync(min)) {
      fs.mkdirSync(min);
    }

    let fileUploadPath = path.join(min, file.name); // Initial file path
    let counter = 1;
    const fileExtension = path.extname(file.name);
    const baseName = path.basename(file.name, fileExtension);
    let output = { fileName: file.name, removePath: null }
    // Keep checking and appending a counter until a unique filename is found
    while (fs.existsSync(fileUploadPath)) {
      output.fileName = `${baseName} copy(${counter})${fileExtension}`;
      fileUploadPath = path.join(min, `${baseName} copy(${counter})${fileExtension}`);
      counter++;
    }
    if (req.body.existingFileName) {
      output.removePath = path.join(min, req.body.existingFileName);;
    }
    // Example of moving the file (assuming you're using Express's req.files)
    file.mv(fileUploadPath, (err) => {
      if (err) {
        reslove(null)
        return
      }
      reslove(output)
    });
  })
}

function removeTdsFile(inputPath) {
  fs.unlink(inputPath, (err) => { console.log(err) });
}


async function setEmployeeTaxExemptionRequestByManager(req, res) {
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
        "CALL `set_employee_tax_exemption_request_by_manager` (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
        [
          req.body.id_value,
          req.body.emp_id,
          req.body.financial_year_value,
          req.body.section_id_value,
          req.body.category_id_value,
          req.body.relationship,
          req.body.age_value,
          req.body.disability_percentage_value,
          req.body.document_path_value,
          req.body.b_id_value,
          req.body.d_id_value,
          req.body.amount_declared_value,
          req.body.amount_approved_value,
          req.body.submission_status,
          req.body.created_by_value,
          req.body.updated_by_value,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "set_employee_tax_exemption_request_by_manager", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0][0] });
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
    setErrorLogs(apiType, "set_employee_tax_exemption_request_by_manager", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function getEmployeeAnnualRentDetails(req, res) {
  try {
    let financial_year_value = req.body.financial_year_value;
    let employee_id_value = req.body.employee_id_value;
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
        "CALL `get_employee_annual_rent_details` (?,?)",
        [financial_year_value, employee_id_value],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_employee_annual_rent_details", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noResponseMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_employee_annual_rent_details", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}


async function getHousePropertiesForApproval(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_house_properties_for_approval` (?)",
        [req.query.financialYear],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_payroll_sections", "GET", req.query, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_house_properties_for_approval", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}


async function approveEmployeeHouseProperty(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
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
        "CALL `approve_employee_house_property` (?,?,?,?)",
        [
          req.body.id,
          req.body.status,
          req.body.rejectReason,
          req.body.managerId,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "approve_employee_house_property", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            res.send({ status: true, data: result[0] });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });

    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "approve_employee_house_property", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchErrorMsg });


  }
}


async function setTdsAmountsWhenEarningRejected(req, res) {
  let companyName = req.body.companyName || '';
  try {
    let params = {
      employee_id_value: req.body.employee_id_value,
      financial_year_value: req.body.financial_year_value,
      amount_value: req.body.amount_value,
    }
    let results = await common.execProcedureOnDb('update_tds_amounts_when_earning_rejected', params, companyName, 'POST');
    if (results.err)
      res.send({ status: false, message: results.err });
    else if (results.result) {
      res.send({ data: results.result, status: true });
    }
  }
  catch (e) {
    await common.setErrorLogs(apiType, 'update_tds_amounts_when_earning_rejected', 'POST', req.body, e.message, null, companyName, null);
    res.send({ status: false, Message: e.message });
  }
}
async function setTdsAmountsWhenEarningApproved(req, res) {
  let companyName = req.body.companyName || '';
  try {
    let params = {
      employee_id_value: req.body.employee_id_value,
      financial_year_value: req.body.financial_year_value,
      declared_amount_value: req.body.declared_amount_value,
      approved_amount_value: req.body.approved_amount_value,
    }
    let results = await common.execProcedureOnDb('update_tds_amounts_when_earning_approved', params, companyName, 'POST');
    if (results.err)
      res.send({ status: false, message: results.err });
    else if (results.result) {
      res.send({ data: results.result, status: true });
    }
  }
  catch (e) {
    await common.setErrorLogs(apiType, 'update_tds_amounts_when_earning_approved', 'POST', req.body, e.message, null, companyName, null);
    res.send({ status: false, Message: e.message });
  }
}
async function getSection24bLimits(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;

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
        "CALL `get_section_24b_limits` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_payroll_sections", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noResponseMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_section_24b_limits", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function updateTdsAmountsWhenSubmissionApproved(req) {
  let payload = req;
  return new Promise(async (resolve, reject) => {
    try {
      let dbName = await getDatebaseName(payload.companyName);
      let companyName = payload.companyName;
      let employee_id_value = payload.employee_id;
      let financial_year_value = payload.financial_year;
      let declared_amount_value = payload.declared_amount;
      let approved_amount_value = payload.approved_value;
      var listOfConnections = {};
      if (dbName) {
        listOfConnections = connection.checkExistingDBConnection(companyName);
        if (!listOfConnections.succes) {
          listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
        }
        listOfConnections[companyName].query(
          "CALL `update_tds_amounts_when_submission_approved` (?,?,?,?)",
          [employee_id_value, financial_year_value, declared_amount_value, approved_amount_value],
          function (err, result, fields) {
            if (err) {
              res.status(500).send({ status: false, message: SqlErrorMsg });
              setErrorLogs(apiType, "update_tds_amounts_when_submission_approved", "POST", req.body, err.sqlMessage, null, companyName);

            } else {
              if (result && result[0] && result[0].length > 0) {
                resolve({ status: true, data: result[0], message: "Data saved successfully." });
              } else {
                res.status(200).send({ status: false, message: noResponseMsg });

              }
            }
          }
        );
      } else {
        reject({ status: false, Message: "Database Name is missed" });
      }
    } catch (e) {
      reject(e);
      setErrorLogs(apiType, "update_tds_amounts_when_submission_approved", "post", JSON.stringify(req), e.message, null, null);
    }
  });
}
async function getAnnualRentLimitForNoSubmission(req, res) {
  try {
    var dbName = await getDatebaseName(req.params.companyName);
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
        "CALL `get_annual_rent_limit_for_no_submission` ()", [], async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_annual_rent_limit_for_no_submission", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_annual_rent_limit_for_no_submission", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function setEmployeeAnnualRent(req, res) {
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
        "CALL `set_employee_annual_rent` (?,?,?,?,?,?,?,?,?)",
        [
          req.body.id_value,
          req.body.employee_id_value,
          req.body.financial_year_value,
          req.body.rent_value,
          req.body.owner_name,
          req.body.owner_pan,
          req.body.submission_status_value,
          req.body.created_by_value,
          req.body.updated_by_value,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "set_employee_annual_rent", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0][0].output == 1) {
              res.send({ status: true, data: result[0][0] });
            } else {
              res.status(200).send({ status: false, message: noResponseMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_employee_annual_rent", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function getEmployeeHousePropertiesForEarning(req, res) {
  let companyName = req.params.companyName || '';
  try {
    let params = {
      employee_id_value: req.params.employee_id_value
    }
    let results = await common.execProcedureOnDb('get_employee_house_properties_for_earning', params, companyName);

    if (results.err)
      res.send({ status: false, message: results.err });
    else if (results.result) {
      res.send({ data: results.result, status: true });
    }
  }
  catch (e) {
    await common.setErrorLogs(apiType, 'get_employee_house_properties_for_earning', 'GET', req.params, e.message, null, companyName, null);
    res.send({ status: false, Message: e.message });
  }
}


async function getEmployeeEarningsHistory(req, res) {
  let companyName = req.query.companyName || '';
  try {
    let params = {
      financial_year_value: req.query.financialYear
    }
    let results = await common.execProcedureOnDb('get_employee_earnings_history', params, companyName);

    if (results.err)
      res.send({ status: false, message: results.err });
    else if (results.result) {
      res.send({ data: results.result, status: true });
    }
  }
  catch (e) {
    await common.setErrorLogs(apiType, 'get_employee_earnings_history', 'GET', req.params, e.message, null, companyName, null);
    res.send({ status: false, Message: e.message });
  }
}

async function getEmployeeEarningsForManager(req, res) {
  let companyName = req.params.companyName || '';
  try {
    let params = {
      financial_year_value: req.params.financial_year_value
    }
    let results = await common.execProcedureOnDb('get_employee_earnings_for_manager', params, companyName);

    if (results.err)
      res.send({ status: false, message: results.err });
    else if (results.result) {
      res.send({ data: results.result, status: true });
    }
  }
  catch (e) {
    await common.setErrorLogs(apiType, 'get_employee_earnings_for_manager', 'GET', req.params, e.message, null, companyName, null);
    res.send({ status: false, Message: e.message });
  }
}



async function getEmployeeAnnualRentsForManager(req, res) {
  let companyName = req.body.companyName || '';
  try {
    let params = {
      financial_year_value: req.body.financial_year_value,
      employee_id_value: req.body.employee_id_value,

    }
    let results = await common.execProcedureOnDb('get_employee_annual_rents_for_manager', params, companyName);
    if (results.err)
      res.send({ status: false, message: results.err });
    else if (results.result) {
      res.send({ data: results.result, status: true });
    }
  }
  catch (e) {
    await common.setErrorLogs(apiType, 'get_employee_annual_rents_for_manager', 'POST', req.body, e.message, null, companyName, null);
    res.send({ status: false, Message: e.message });
  }
}

// async function getEmployeeAnnualRentsForManager(req, res) {
//   try {
//     let financial_year_value = req.body.financial_year;
//     let employee_id_value = req.body.empid;
//     let dbName = await getDatebaseName(req.body.companyName);
//     let companyName = req.body.companyName;

//     var listOfConnections = {};
//     if (dbName) {
//       listOfConnections = connection.checkExistingDBConnection(companyName);
//       if (!listOfConnections.succes) {
//         listOfConnections[companyName] = await connection.getNewDBConnection(
//           companyName,
//           dbName
//         );
//       }
//       listOfConnections[companyName].query(
//         "CALL `get_employee_annual_rents_for_manager` (?,?)",
//         [  financial_year_value,employee_id_value ],
//         async function (err, result, fields) {
//           if (err) {
//             res.send({ code: 500, status: false, message:'API call failed' });
//             setErrorLogs( apiType,"get_employee_annual_rents_for_manager","POST",req.body,err.sqlMessage,null,companyName);
//           } else {
//             if (result) {
//               console.log('get_employee_annual_rents_for_manager result',result,result[0])
//               res.send({ status: true, data: result[0] });
//             } else {
//               res.send({ status: false , code: 404, message: 'there is no response from api call' });
//             }
//           }
//         }
//       );
//     } else {
//       res.send({ status: false, Message: "Database Name is missed" });
//     }
//   } catch (e) {
//     let companyName = req.body.companyName;
//     setErrorLogs( apiType, "get_employee_annual_rents_for_manager", "POST",JSON.stringify(req.body),e.message,null, companyName);
//     return res.status(500).send({ status: false, message: 'Internal server catch error' });
//   }
// }

async function getHouseRentsForApproval(req, res) {
  let companyName = req.params.companyName || '';
  try {
    let params = {
      financial_year_value: req.params.financial_year_value
    }
    let results = await common.execProcedureOnDb('get_house_rents_for_approval', params, companyName);

    if (results.err)
      res.send({ status: false, message: results.err });
    else if (results.result) {
      res.send({ data: results.result, status: true });
    }
  }
  catch (e) {
    await common.setErrorLogs(apiType, 'get_house_rents_for_approval', 'GET', req.params, e.message, null, companyName, null);
    res.send({ status: false, Message: e.message });
  }
}

async function approveEmployeeHouseRent(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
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
        "CALL `approve_employee_house_rent` (?,?,?,?,?,?)",
        [
          req.body.financialYear,
          req.body.empid,
          req.body.id,
          req.body.status,
          req.body.rejectReason,
          req.body.managerId,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "approve_employee_house_rent", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            res.send({ status: true, data: result[0] });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });

    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "approve_employee_house_rent", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catchErrorMsg });

  }
}

async function getEmployeeHousePropertiesForManager(req, res) {
  let companyName = req.query.companyName || '';
  try {
    let params = {
      financial_year_value: req.query.financialYear,
      employee_id_value: req.query.employeeId
    }
    let results = await common.execProcedureOnDb('get_employee_house_properties_for_manager', params, companyName);
    if (results.err)
      res.send({ status: false, message: results.err });
    else if (results.result) {
      res.send({ data: results.result, status: true });
    }
  }
  catch (e) {
    await common.setErrorLogs(apiType, 'get_employee_house_properties_for_manager', 'GET', req.params, e.message, null, companyName, null);
    res.send({ status: false, Message: e.message });
  }
}


async function getEmployeeHousePropertiesHistory(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_employee_house_properties_history` (?)",
        [req.query.financialYear],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_payroll_sections", "GET", req.query, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_employee_house_properties_history", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}



async function validateTtStatus(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `validate_tt_status` (?,?)",
        [req.query.financialYear, req.query.employeeId],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "validate_tt_status", "GET", req.query, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "validate_tt_status", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}



async function getOwnersList(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_owners_list` (?,?)",
        [
          req.query.financialYear,
          req.query.employeeId,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_owners_list", "GET", req.query, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_owners_list", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}


async function getEmployeeHouseRentHistory(req, res) {
  let companyName = req.query.companyName || '';
  try {
    let params = {
      financial_year_value: req.query.financialYear
    }
    let results = await common.execProcedureOnDb('get_employee_house_rents_history', params, companyName);

    if (results.err)
      res.send({ status: false, message: results.err });
    else if (results.result) {
      res.send({ data: results.result, status: true });
    }
  }
  catch (e) {
    await common.setErrorLogs(apiType, 'get_employee_house_rents_history', 'GET', req.params, e.message, null, companyName, null);
    res.send({ status: false, Message: e.message });
  }
}

async function getHousePropertyDetails(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_house_property_details` (?)",
        [req.query.employeeId],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_payroll_sections", "GET", req.query, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_house_property_details", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}




async function getSection80ccd2Limit(req, res) {
  try {
    let dbName = await getDatebaseName(req.query.companyName);
    let companyName = req.query.companyName;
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
        "CALL `get_section_80ccd2_limit` (?)",
        [req.query.employeeId],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "get_section_80ccd2_limit", "GET", req.query, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: noDataMsg });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "get_section_80ccd2_limit", "get", JSON.stringify(req.query), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}

async function setEmployeePreviousCompanyPayment(req, res) {
  try {
    let output = null;
    if (req.files) {
      output = await uploadFileTDS(req, 'previousCompany');
      req.body.fileName = output.fileName;
      req.body.documentPath = `TDS/${req.body.employeeId}/previousCompany`;
    } else if (req.body.existingFileName && !req.body.documentPath && !req.body.fileName) {
      removeTdsFile(`TDS/${req.body.employeeId}/previousCompany/${req.body.existingFileName}`);
    }
    let payload = req.body;
    var dbName = await getDatebaseName(req.body.companyName);
    let companyName = payload.companyName;

    var listOfConnections = {};

    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
      }
      listOfConnections[companyName].query(
        "CALL `set_employee_previous_company_payment` (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
        [
          payload.id,
          payload.financialYear,
          payload.employeeId,
          payload.companyNameValue,
          payload.address1,
          payload.address2,
          payload.city,
          payload.state,
          payload.country,
          payload.companyTan,
          payload.fromDate,
          payload.toDate,
          payload.grossPaidAmount,
          payload.basicSalary,
          payload.hra,
          payload.deductedTaxAmount,
          payload.rentPaid,
          payload.documentPath,
          payload.fileName,
          payload.submissionStatus,
          payload.createdBy,
          payload.updatedBy,
          payload.approvedBy
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: SqlErrorMsg });
            setErrorLogs(apiType, "set_employee_previous_company_payment", "post", payload, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
              if (output && output.removePath || req.body.isDeleted) {
                removeTdsFile(output ? output.removePath : `TDS/${req.body.employeeId}/previousCompany/${req.body.existingFileName}`);
              }
            } else {
              res.send({ status: false, message: noResponseMsg });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "set_employee_previous_company_payment", "post", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}


async function getPreviousCompanyPayments(req, res) {
  try {
    const params = [req.query.employeeId];
    const result = await common.execProcedureOnDb('get_previous_company_payments', params, req.query.companyName);
    if (result.status) {
      res.status(200).send({ status: true, data: result.result });
    } else {
      res.status(200).send({ status: false, message: result.message });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_previous_company_payments", "GET", req.query, e.message, null, req.query.companyName);
    res.status(500).send({ status: false, message: e.message });
  }
}

async function getPrevCompanyPayRequestsForApproval(req, res) {

  let companyName = req.query.companyName || '';
  try {
    let params = {
      financial_year_value: req.query.financialYear
    }
    let results = await common.execProcedureOnDb('get_prev_company_pay_requests_for_approval', params, companyName);

    if (results.err)
      res.send({ status: false, message: results.err });
    else if (results.result) {
      res.send({ data: results.result, status: true });
    }
  }
  catch (e) {
    setErrorLogs(apiType, 'get_prev_company_pay_requests_for_approval', 'GET', req.params, e.message, null, companyName, null);
    res.send({ status: false, Message: e.message });
  }
}

async function getEmployeePreviousCompanyPaymentsHistory(req, res) {
  let companyName = req.query.companyName || '';
  try {
    let params = {
      financial_year_value: req.query.financialYear
    }
    let results = await common.execProcedureOnDb('get_employee_previous_company_payments_history', params, companyName);

    if (results.err)
      res.send({ status: false, message: results.err });
    else if (results.result) {
      res.send({ data: results.result, status: true });
    }
  }
  catch (e) {
    setErrorLogs(apiType, 'get_employee_previous_company_payments_history', 'GET', req.params, e.message, null, companyName, null);
    res.send({ status: false, Message: e.message });
  }
}

async function calculateTdsAmountsForNewEmployee(req, res) {
  try {
    let payload = req.body;
    var dbName = await getDatebaseName(req.body.companyName);
    let financial_year_value = payload.financialYear;
    let employee_id_value = payload.employeeId;
    let companyName = payload.companyName;

    var listOfConnections = {};

    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
      }
      listOfConnections[companyName].query(
        "CALL `calculate_tds_amounts_for_new_employee` (?,?)",
        [financial_year_value, employee_id_value],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "calculate_tds_amounts_for_new_employee", "post", payload, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.send({ status: false, message: noResponseMsg });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "calculate_tds_amounts_for_new_employee", "post", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}


async function approveEmployeePreviousCompanyPayment(req, res) {
  try {
    let payload = req.body;
    var dbName = await getDatebaseName(req.body.companyName);
    let ptepm_id_value = payload.ptepm_id_value;
    let submission_status_value = payload.submission_status_value;
    let mgr_id_value = payload.mgr_id_value;
    let rejection_reason_value = payload.rejection_reason_value;
    let companyName = payload.companyName;

    var listOfConnections = {};

    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
      }
      listOfConnections[companyName].query(
        "CALL `approve_employee_previous_company_payment` (?,?,?,?)",
        [ptepm_id_value, submission_status_value, mgr_id_value, rejection_reason_value],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "approve_employee_previous_company_payment", "post", payload, err.sqlMessage, null, companyName);
          } else {
            console.log('result', result)
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.send({ status: false, code: 404, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.query.companyName;
    setErrorLogs(apiType, "approve_employee_previous_company_payment", "post", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}

   async function getTdsTaxableEmployeesList(req, res) {
    let companyName = req.body.companyName;
      try {
          let params = {
            p_fn_year:  req.body.fn_year                  
          };

          let results = await common.execProcedureOnDb('get_tds_taxable_employees_list', params,companyName );

          if (results.err) {
              res.send({ status: false, message: results.err });
          } else if (results.result) {
              res.send({ status: true, data: results.result });
          }
      } catch (e) {
          await common.setErrorLogs(apiType,'getTdsTaxableEmployeesList','get', req.body, e.message, null, companyName, null );
          res.send({ status: false, message: e.message });
      }
  }

     async function getTdsForm16DataDorFinance(req, res) {
    let companyName = req.body.companyName;
      try {
          let params = {
            p_fn_year:  req.body.fn_year,  
            p_emp_id: req.body.emp_id          
          };

          let results = await common.execProcedureOnDb('get_tds_form16_data_for_finance', params,companyName );

          if (results.err) {
              res.send({ status: false, message: results.err });
          } else if (results.result) {
              res.send({ status: true, data: results.result });
          }
      } catch (e) {
          await common.setErrorLogs(apiType,'getTdsForm16DataDorFinance','get', req.body, e.message, null, companyName, null );
          res.send({ status: false, message: e.message });
      }
  }