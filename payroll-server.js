const bodyParser = require("body-parser");
const express = require("express");
const fs = require("fs");
const path = require("path");
const fileUpload = require("express-fileupload");
const nodemailer = require("nodemailer");
// const helmet = require('helmet');
const app = new express();
// app.use(helmet());
app.use(bodyParser.json());
app.use(
  bodyParser.urlencoded({
    limit: "5mb",
    extended: true,
  })
);
var common = require('./common-server');
var connection = require("./config/databaseConnection");
const { Console } = require("console");
const apiType = "PAYROLLAPI";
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
var save_success = "Data saved successfully.";
var get_success = "Data fetched successfully.";
var no_data = "No data found.";
var no_response = "there is no response from api call.";
var procedure_error = "Procedure execution failed.";
var catch_error = "Internal server catch error.";
module.exports = {
  employeeprofessionaltax: employeeprofessionaltax,
  employerprofessionaltax: employerprofessionaltax,
  getesidetails: getesidetails,
  getpayrollsections: getpayrollsections,
  getearningsalarycomponent: getearningsalarycomponent,
  getdeductionsalarycomponent: getdeductionsalarycomponent,
  getpayrollincomegroups: getpayrollincomegroups,
  getsalarycomponentsforpaygroup: getsalarycomponentsforpaygroup,
  setincomegroup: setincomegroup,
  getErrorMessages: getErrorMessages,
  setErrorMessages: setErrorMessages,
  getEmployeeDurationsForSalaryDisplay: getEmployeeDurationsForSalaryDisplay,
  getCtcDetails: getCtcDetails,
  getEmployeeInvestments: getEmployeeInvestments,
  deleteEmployeeInvestments: deleteEmployeeInvestments,
  setEmployeeInvestments: setEmployeeInvestments,
  getComponentEditableConfigurations: getComponentEditableConfigurations,
  configurePayGroupComponent: configurePayGroupComponent,
  getPayGroupComponentValues: getPayGroupComponentValues,
  editPayGroupComponent: editPayGroupComponent,
  getEmployeesListForInvestmentsApproval:
    getEmployeesListForInvestmentsApproval,
  getEmployerEpfContributionOptions: getEmployerEpfContributionOptions,
  getEmployeeEpfContributionOptions: getEmployeeEpfContributionOptions,
  setCompanyEpfValues: setCompanyEpfValues,
  getStatutoryMaxPfWageForEmployerContribution:
    getStatutoryMaxPfWageForEmployerContribution,
  getCompanyPaySchedule: getCompanyPaySchedule,
  setCompanyPaySchedule: setCompanyPaySchedule,
  updateMonthlySalary: updateMonthlySalary,
  getFinancialYears: getFinancialYears,
  MonthYear: MonthYear,
  getEpfDetails: getEpfDetails,
  getEmployeeListForSalaryProcessing: getEmployeeListForSalaryProcessing,
  getEmployeesForAssignPaygroup: getEmployeesForAssignPaygroup,
  // getPayGroupsForCtc:getPayGroupsForCtc,
  getActiveComponentsValuesForPayGroup: getActiveComponentsValuesForPayGroup,
  assignPayGroup: assignPayGroup,
  getComponentWiseValuesForPayGroupAssignment:
    getComponentWiseValuesForPayGroupAssignment,
  getEmployeePaySlips: getEmployeePaySlips,
  getEmployeePayslipDetails: getEmployeePayslipDetails,
  getEmployeeEpfDetails: getEmployeeEpfDetails,
  getMonthlyPayrollData: getMonthlyPayrollData,
  getMonthlyPayrollDataForGraph: getMonthlyPayrollDataForGraph,
  getComponentConfiguredValuesForPayGroup:
    getComponentConfiguredValuesForPayGroup,
  otherAllowancePopup: otherAllowancePopup,
  getStateForEsi: getStateForEsi,
  setCompanyEsiValues: setCompanyEsiValues,
  setEsiForState: setEsiForState,
  getCompanyEsiValues: getCompanyEsiValues,
  getEsiEmployerContribution: getEsiEmployerContribution,
  getEmployeeCtcDurations: getEmployeeCtcDurations,
  validateSalaryProcessingDate: validateSalaryProcessingDate,
  getEpfValuesForChallan: getEpfValuesForChallan,
  getESIValuesForChallan: getESIValuesForChallan,
  getProfessionalTaxValuesForChallan: getProfessionalTaxValuesForChallan,
  monthlyPayrollReportChallan: monthlyPayrollReportChallan,
  getStatesForProfessionalTax: getStatesForProfessionalTax,
  validateSalaryChallanDownload: validateSalaryChallanDownload,
  validateEpfChallanDownload: validateEpfChallanDownload,
  getSalaryProcessedEmployeeList: getSalaryProcessedEmployeeList,
  validateEsiChallanDownload: validateEsiChallanDownload,
  getEmployeeEsiDetails: getEmployeeEsiDetails,
  getEmployeesForChangePayGroup: getEmployeesForChangePayGroup,
  validateCtcWithPayGroupLimit: validateCtcWithPayGroupLimit,
  getPayGroupsForCtc: getPayGroupsForCtc,
  modifyCtcOfAnEmployee: modifyCtcOfAnEmployee,
  getManagersForBranches: getManagersForBranches,
  getEmployeesForManagers: getEmployeesForManagers,
  getGrossSalaryDetails: getGrossSalaryDetails,
  getPayGroupsForCtcReassign: getPayGroupsForCtcReassign,
  getLeaveBalanceReport: getLeaveBalanceReport,
  setEmployeeAdvanceSalaryRequestDetails:
    setEmployeeAdvanceSalaryRequestDetails,
  setEmployeeAdvanceSalaryApprovalByManager:
    setEmployeeAdvanceSalaryApprovalByManager,
  getEmployeeAdvanceSalaryRequests: getEmployeeAdvanceSalaryRequests,
  getAdvSalaryValuesForEmployee: getAdvSalaryValuesForEmployee,
  validateAdvanceSalaryStatus: validateAdvanceSalaryStatus,
  getEmployeeAdvanceSalaryDetails: getEmployeeAdvanceSalaryDetails,
  setOtherDeduction: setOtherDeduction,
  // getOtherDeductions:getOtherDeductions,
  getOtherDeductions: getOtherDeductions,
  getActivePayGroupsData: getActivePayGroupsData,
  getActiveOtherDeductions: getActiveOtherDeductions,
  setOtherDeductionPayGroupMapping: setOtherDeductionPayGroupMapping,
  getOtherDeductionPayGroupMappingDetails:
    getOtherDeductionPayGroupMappingDetails,
  getProfessionalTaxDetailReport: getProfessionalTaxDetailReport,
  getComponentWiseSalaryDetails: getComponentWiseSalaryDetails,
  setBankAccountsMaster: setBankAccountsMaster,
  getBankAccounts: getBankAccounts,
  getBankAccounts: getBankAccounts,
  getBankDetailsById: getBankDetailsById,
  getPayrollBankPaymentsMapping: getPayrollBankPaymentsMapping,
  getEmployeeSalariesByPayGroups: getEmployeeSalariesByPayGroups,
  setPayrollBankPaymentsMapping: setPayrollBankPaymentsMapping,
  getPayrollBankPaymentsMappingSearch: getPayrollBankPaymentsMappingSearch,
  getEmployeeDetailsByPaygroup: getEmployeeDetailsByPaygroup,
  getOvertimeCompanySetting: getOvertimeCompanySetting,
  getPayrollClientOtSlabs: getPayrollClientOtSlabs,
  setPayrollClientOtSlabs: setPayrollClientOtSlabs,
  getStateId: getStateId,
  getPayrollPolicies: getPayrollPolicies,
  setPayrollRuleValues: setPayrollRuleValues,
  getLeaveBalanceReportForReportsuser: getLeaveBalanceReportForReportsuser,
  getEpfValuesForChallanForReportuser: getEpfValuesForChallanForReportuser,
  getEsiValuesForChallanForReportsuser: getEsiValuesForChallanForReportsuser,
  getProfessionalTaxDetailReportForReportsuser:
    getProfessionalTaxDetailReportForReportsuser,
  getProfessionalTaxValuesForChallanForReportsuser:
    getProfessionalTaxValuesForChallanForReportsuser,
  getComponentWisePayrollReportsForReportuser:
    getComponentWisePayrollReportsForReportuser,
  getIncomeTaxSections: getIncomeTaxSections,
  getEmployeeTaxSavings: getEmployeeTaxSavings,
  getIncomeTaxCategory: getIncomeTaxCategory,
  getEmployeeSectionWiseSavings: getEmployeeSectionWiseSavings,
  setPayrollEmployeeTaxSavings: setPayrollEmployeeTaxSavings,
  getAdvanceSalaryReport: getAdvanceSalaryReport,
  getEmployeeWiseAdvanceSalaryReportAdmin: getEmployeeWiseAdvanceSalaryReportAdmin,
  getPayableDaysConfiguration: getPayableDaysConfiguration,
  getPayableDaysReport: getPayableDaysReport,
  getVariablePaySchedule: getVariablePaySchedule,
  setEmpTdsMonthlydeduction: setEmpTdsMonthlydeduction,
  getEmployeesForTaxDdeduction: getEmployeesForTaxDdeduction,
  getEmployeeTaxDeductionList: getEmployeeTaxDeductionList,
  setVariablePayConfiguration: setVariablePayConfiguration,
  getVariablepayCalculationPeriod: getVariablepayCalculationPeriod,
  getVariablepayDistributionPeriod: getVariablepayDistributionPeriod,
  getLocationWiseEmployeesForVariablePaySetting: getLocationWiseEmployeesForVariablePaySetting,
  setEmployeeVariablePay: setEmployeeVariablePay,
  getVariablePayHistory: getVariablePayHistory,
  getEmployeesForArrears: getEmployeesForArrears,
  getArrearNames: getArrearNames,
  setEmployeeMonthlyArrears: setEmployeeMonthlyArrears,
  getEmployeeArrearDetails: getEmployeeArrearDetails,
  updateMonthlySalaryPreview: updateMonthlySalaryPreview,
  setEmployeeHourlyPay,
  getHourlyPayEmployeeDetails,
  getOptionsForHourlyPayroll,
  getEmployeesForHourlyPay,
  getEmployeeHealthInsuranceDetails,
  getEmployeeForHealthInsuranceAddition,
  setHealthInsuranceAmounts,
  deleteEmpFromHealthInsurance,
  isHealthInsuranceEnabled,
  isHourlyPayEnabled,
  getSalaryStructureOptions: getSalaryStructureOptions,
  validatePayrollExclusion: validatePayrollExclusion,
  getDeductionsAndReimbursements: getDeductionsAndReimbursements,
  getDedAndReimForEmployee: getDedAndReimForEmployee,
  getMonthsForDedAndReimbursements: getMonthsForDedAndReimbursements,
  getDedAndReimDetails: getDedAndReimDetails,
  getEmployeesForDedAndReimbursements: getEmployeesForDedAndReimbursements,
  setDeductionsAndDisbursements: setDeductionsAndDisbursements,
  setEmployeeDeductionsAndReimbursements: setEmployeeDeductionsAndReimbursements,
  setCostCenter: setCostCenter,
  getCostCenters: getCostCenters,
  getEmployeesForCostCenterAssignment: getEmployeesForCostCenterAssignment,
  setEmployeeCostCenterMapping: setEmployeeCostCenterMapping,
  getEmployeeCostCenterDetails: getEmployeeCostCenterDetails,
  setEmployeeDeductionsAndReimbursements: setEmployeeDeductionsAndReimbursements,
  getDeductionandReimbursementStatus: getDeductionandReimbursementStatus,
  getSelectedEmployeesLeaveBalanceReport:getSelectedEmployeesLeaveBalanceReport,

  /**Specila Allowance */
  setSpecialAllowance:setSpecialAllowance,
  getSpecialAllowances:getSpecialAllowances,
  setEmployeeAlloanceMapping:setEmployeeAlloanceMapping,
  getEmployeeSpecialAllowanceDetails:getEmployeeSpecialAllowanceDetails,

  getGrossSalaryIntermediary:getGrossSalaryIntermediary,
  setGrossSalary:setGrossSalary,
  setPayrllBulkuploadExcelData:setPayrllBulkuploadExcelData,
  getPayDaysDetails:getPayDaysDetails,
  setEmployeeExtraAmounts:setEmployeeExtraAmounts

};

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
/**Employee professional tax */
async function employeeprofessionaltax(req, res) {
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
        "CALL `get_employee_professional_tax_details` ()", [], async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employee_professional_tax_details", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true, message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_employee_professional_tax_details", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}
/**Employer Professional tax */

async function employerprofessionaltax(req, res) {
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
        "CALL `get_employer_professional_tax_details` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employer_professional_tax_details", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true, message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_employer_professional_tax_details", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}
/**Get Esi Details */
async function getesidetails(req, res) {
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
        "CALL `get_esi_details` ()", [],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_esi_details", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true, message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_esi_details", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

/**getpayrollsections */
async function getpayrollsections(req, res) {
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
        "CALL `get_payroll_sections` ()", [],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_payroll_sections", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true, message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_payroll_sections", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/** getearningsalarycomponent*/

async function getearningsalarycomponent(req, res) {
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
        "CALL `get_salary_components` (?)",
        [req.params.id],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_salary_components", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true, message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_salary_components", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/** getdeductionsalarycomponent*/
async function getdeductionsalarycomponent(req, res) {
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
        "CALL `get_salary_components` (?)", [req.params.id],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_salary_components", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true, message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_salary_components", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
/**getpayroll incomegroups */
async function getpayrollincomegroups(req, res) {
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
        "CALL `get_payroll_income_groups` ()", [],
        async function (err, result, fields) {

          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_payroll_income_groups", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true, message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_payroll_income_groups", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}


/**get salary components of a pay group */

async function getsalarycomponentsforpaygroup(req, res) {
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
        "CALL `get_salary_components_for_pay_group` (?)", [req.body.id],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_salary_components_for_pay_group", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true, message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_salary_components_for_pay_group", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
// app.post('/api/getsalarycomponentsforpaygroup',function(req,res){
//     try{
//         con.query("CALL `get_salary_components_for_pay_group` (?)", [req.body.id], function (err, result, fields) {
//             if(result &&result[0] && result[0].length>0){
//                 res.send({data: result[0], status: true});
//             }
//             else{
//                 res.send({status: false});
//             }
//         });

//     }
//     catch(e){
//         console.log('getsalarycomponentsforpaygroup :', e);
//     }
// })
/**set income group */

async function setincomegroup(req, res) {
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
        "CALL `set_income_group` (?,?,?,?,?,?)",
        [
          req.body.group,
          req.body.from,
          req.body.to,
          req.body.status,
          req.body.description,
          JSON.stringify(req.body.component),
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_income_group", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            res.send({ status: true, message: 'Data saved successfully.' });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_income_group", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
// app.post('/api/setincomegroup',function(req,res){
//     try {
//         console.log(req.body)
//         con.query("CALL `set_income_group` (?,?,?,?,?,?)", [req.body.group,req.body.from,req.body.to,req.body.status,req.body.description,JSON.stringify(req.body.component)], function (err, result, fields) {
//            console.log("err",err);
//            console.log("result",result)
//             if (err) {
//                 res.send({ status: false });
//             } else {
//                 res.send({ status: true })
//             }
//         });

//     }
//     catch (e) {
//         console.log('setincomegroup :', e);
//     }

// })
/*Get Leave Rules*/

async function getErrorMessages(req, res) {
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
      let errorCode;
      if (req.params.errorCode == "null") {
        errorCode = "";
      } else {
        errorCode = req.params.errorCode;
      }

      listOfConnections[companyName].query(
        "CALL `get_payroll_messages` (?,?,?)",
        [errorCode, req.params.page, req.params.size],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_payroll_messages", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true, message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_payroll_messages", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
/*setErrorMessages */
async function setErrorMessages(req, res) {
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
        "CALL `set_payroll_messages` (?)", [JSON.stringify(req.body)],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_payroll_messages", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            res.send({
              status: true,
              message: "Messages updated successfully",
            });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "set_payroll_messages", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**getEmployeeDurationsForSalaryDisplay*/

async function getEmployeeDurationsForSalaryDisplay(req, res) {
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
        "CALL `get_employee_durations_for_salary_display` (?)",
        [JSON.parse(req.params.id)],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employee_durations_for_salary_display", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result, message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_employee_durations_for_salary_display", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**CTC Duration */
async function getEmployeeCtcDurations(req, res) {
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
        "CALL `get_employee_ctc_durations` (?)",
        [JSON.parse(req.params.id)],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employee_ctc_durations", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result, message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_employee_ctc_durations", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

// app.get('/api/getEmployeeDurationsForSalaryDisplay/:id',function(req,res){
//     try{
//         con.query("CALL `get_employee_durations_for_salary_display` (?)", [JSON.parse(req.params.id)], function (err, result, fields) {
//             if(result && result[0] && result[0].length>0){
//                res.send({status:true,data:result});
//             }
//             else{
//                 res.send({status:false});
//             }
//         });

//     }
//     catch(e){
//         console.log('getEmployeeDurationsForSalaryDisplay :', e);
//     }
// })
/**get CtcDetails */

async function getCtcDetails(req, res) {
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
        "CALL `get_ctc_details` (?,?)",
        [JSON.parse(req.params.eid), JSON.parse(req.params.ctcid)],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_ctc_details", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result, message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_ctc_details", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
/**get Employee Investments */
async function getEmployeeInvestments(req, res) {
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
        "CALL `get_employee_investments` (?)",
        [JSON.parse(req.params.empid)],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employee_investments", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result, message: 'Data fetched successfully.' });
            } else {
              res.send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_employee_investments", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**delete_employee_investments */

async function deleteEmployeeInvestments(req, res) {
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
        "CALL `delete_employee_investments` (?)",
        [req.body.id],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "delete_employee_investments", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            res.send({ status: true });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "delete_employee_investments", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**set_employee_investments */
async function setEmployeeInvestments(req, res) {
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
        "CALL `set_employee_investments` (?,?,?,?,?,?,?,?,?,?,?)",
        [
          req.body.iid,
          req.body.empid,
          req.body.investmentid,
          req.body.declaredamount,
          req.body.submittedamount,
          req.body.verifiedamount,
          req.body.receiptnumber,
          req.body.disabilitypercentage,
          req.body.statusvalue,
          req.body.statusreason,
          req.body.actionby,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_employee_investments", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (
              result &&
              result[0] &&
              result[0][0] &&
              result[0][0].successstate == 0
            ) {
              res.send({ data: result[0], status: true, message: 'Data saved successfully.' });
            } else {
              res.send({ status: false, message: 'there is no response from api call' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_employee_investments", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**get_component_editable_configurations*/
async function getComponentEditableConfigurations(req, res) {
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
        "CALL `get_component_editable_configurations` (?)", [JSON.parse(req.params.empid)],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_component_editable_configurations", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result, message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_component_editable_configurations", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/** configure_pay_group_component*/

async function configurePayGroupComponent(req, res) {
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
      // console.log("data",req.body)
      listOfConnections[companyName].query(
        "CALL `validate_pay_group_configuration` (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
        [
          req.body.pigcm_id_value,
          req.body.is_percentage_or_flat_amount_value,
          Number(req.body.input_value),
          req.body.parent_component_id_value,
          req.body.display_name_value,
          req.body.is_this_component_a_part_of_employee_salary_structure_value,
          req.body.calculate_on_pro_rata_basis_value,
          req.body.is_this_component_taxable_value,
          req.body.consider_for_esi_contribution_value,
          req.body.consider_for_epf_contribution_value,
          req.body.epf_always_value,
          req.body.epf_only_when_pf_wage_is_less_than_standard_pf_wage_value,
          req.body.show_this_component_in_payslip_value,
          req.body.status,
          req.body.flatorpercent,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "validate_pay_group_configuration", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            res.send({ status: true, data: result[0][0] });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "validate_pay_group_configuration", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
/**get_pay_group_component_values*/

async function getPayGroupComponentValues(req, res) {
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
        "CALL `get_pay_group_component_values`(?)",
        [JSON.parse(req.params.id)],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_pay_group_component_values", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result, message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_pay_group_component_values", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
/**edit_pay_group_component */
async function editPayGroupComponent(req, res) {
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
        "CALL `edit_pay_group_component` (?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
        [
          req.body.pigcm_id_value,
          req.body.is_percentage_or_flat_amount_value,
          Number(req.body.input_value),
          req.body.parent_component_id_value,
          req.body.display_name_value,
          req.body.is_this_component_a_part_of_employee_salary_structure_value,
          req.body.calculate_on_pro_rata_basis_value,
          req.body.is_this_component_taxable_value,
          req.body.consider_for_esi_contribution_value,
          req.body.consider_for_epf_contribution_value,
          Number(req.body.epf_always_value),
          Number(
            req.body.epf_only_when_pf_wage_is_less_than_standard_pf_wage_value
          ),
          req.body.show_this_component_in_payslip_value,
          req.body.status,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "edit_pay_group_component", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            res.send({ status: true, data: result, message: 'Data saved successfully.' });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "edit_pay_group_component", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

// get_employees_list_for_investments_approval
async function getEmployeesListForInvestmentsApproval(req, res) {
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
        "CALL `get_employees_list_for_investments_approval` ()",
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employees_list_for_investments_approval", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result, message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_employees_list_for_investments_approval", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**  get_employer_epf_contribution_options */
async function getEmployerEpfContributionOptions(req, res) {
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
        "CALL `get_employer_epf_contribution_options` ()",
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employer_epf_contribution_options", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result, message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_employer_epf_contribution_options", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

// get_employee_epf_contribution_options

async function getEmployeeEpfContributionOptions(req, res) {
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
        "CALL `get_employee_epf_contribution_options` ()",
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employee_epf_contribution_options", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result, message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_employee_epf_contribution_options", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

//setCompanyEpfValues

async function setCompanyEpfValues(req, res) {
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
        "CALL `set_company_epf_values` (?,?,?,?,?,?,?,?)",
        [
          req.body.pf_number,
          req.body
            .actual_pf_wage_or_restricted_pf_wage_for_employer_contribution,
          req.body
            .actual_pf_wage_or_restricted_pf_wage_for_employee_contribution,
          req.body.include_employer_contribution_in_ctc_value,
          req.body.include_employer_edli_contribution_in_ctc_value,
          req.body.include_admin_charges_in_ctc_value,
          req.body.consider_all_comp_if_pf_wage_is_lt_statutory_value,
          req.body.effective_fdate,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_company_epf_values", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            res.send({ status: true, data: result, message: 'Data saved successfully.' });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_company_epf_values", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

// get_statutory_max_pf_wage_for_employer_contribution
async function getStatutoryMaxPfWageForEmployerContribution(req, res) {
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
        "CALL `get_statutory_max_pf_wage_for_employer_contribution` (CURDATE())",
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_statutory_max_pf_wage_for_employer_contribution", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result, message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_statutory_max_pf_wage_for_employer_contribution", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
// update_epf_wages
app.post("/api/updateEpfWages", function (req, res) {
  try {
    // con.query("CALL `update_epf_wages` (?,?,?,?,?,?,?,?)",   [req.body.pf_number,req.body.actual_pf_wage_or_restricted_pf_wage_for_employer_contribution,req.body.actual_pf_wage_or_restricted_pf_wage_for_employee_contribution ,req.body.include_employer_contribution_in_ctc_value ,req.body.include_employer_edli_contribution_in_ctc_value,req.body.include_admin_charges_in_ctc_value,req.body.consider_all_comp_if_pf_wage_is_lt_statutory_value,req.body.effective_fdate],function (err, result, fields) {
    //     if(err){
    //         res.send({status:false})
    //     }
    //     else{
    //         res.send({status:true,data:result})
    //     }
    // });
  } catch (e) {
    console.log("updateEpfWages", e);
  }
});
// calculate_monthly_epf_values
app.post("/api/calculateMonthlyEpfValues", function (req, res) {
  try {
    // con.query("CALL `calculate_monthly_epf_values` (?,?,?,?,?,?,?,?)",   [req.body.pf_number,req.body.actual_pf_wage_or_restricted_pf_wage_for_employer_contribution,req.body.actual_pf_wage_or_restricted_pf_wage_for_employee_contribution ,req.body.include_employer_contribution_in_ctc_value ,req.body.include_employer_edli_contribution_in_ctc_value,req.body.include_admin_charges_in_ctc_value,req.body.consider_all_comp_if_pf_wage_is_lt_statutory_value,req.body.effective_fdate],function (err, result, fields) {
    //     if(err){
    //         res.send({status:false})
    //     }
    //     else{
    //         res.send({status:true,data:result})
    //     }
    // });
  } catch (e) {
    console.log("calculateMonthlyEpfValues", e);
  }
});
//getCompanyPaySchedule
async function getCompanyPaySchedule(req, res) {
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
        "CALL `get_company_pay_schedule`()",
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_company_pay_schedule", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result, message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_payroll_sections", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
/**set_company_pay_schedule*/
async function setCompanyPaySchedule(req, res) {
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
        "CALL `set_company_pay_schedule` (?,?,?,?,?,?,?,?,?,?,?)",
        [
          req.body.monthlySalaryCalculationBasis,
          req.body.payDayOfMonth,
          req.body.payrollWindowFromDate,
          req.body.payrollWindowToDate,
          req.body.leaveWindowFromDateInPreviousMonth,
          req.body.leaveWindowToDateInCurrentMonth,
          req.body.nonWorkingDayPaymentOption,
          req.body.usePayrollWindowForSalaryCalculation ?? false,
         req.body.monthly_pay_value,
         req.body.hourly_pay_value,
         req.body.updated_by_value
        ],
        async function (err, result, fields) {

          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_company_pay_schedule", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (
              result &&
              result[0] &&
              result[0][0] &&
              result[0][0].successstate == 0
            ) {
              res.send({ status: true, message: 'Data saved successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'there is no response from api call' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_company_pay_schedule", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
/**update_monthly_salary */
async function updateMonthlySalary(req, res) {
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
      /** in if condition individual payschedule */
      if (req.body.dynamicPayScheduleAllowed == true) {
        listOfConnections[companyName].query(
          "CALL `update_monthly_salary_individual` (?,?,?,?,?)",
          [
            JSON.stringify(req.body.employee_list),
            req.body.year_value,
            req.body.month_value,
            req.body.financial_year_value,
            req.body.created_by_value,
          ],
          async function (err, result, fields) {
            if (err) {
              res.send({ code: 500, status: false, message: 'API call failed' });
              setErrorLogs(apiType, "update_monthly_salary_individual", "POST", req.body, err.sqlMessage, null, companyName);
            } else {
              if (result[0][0].statuscode == -1) {
                res.send({ code: 500, status: false, message: 'API call failed -statuscode == -1', data: result[0][0] });
                setErrorLogs(apiType, "update_monthly_salary_individual", "POST", req.body, err.sqlMessage, null, companyName);
              } else {
                res.send({ status: true, data: result });
              }
            }
          }
        );
      } else {
        listOfConnections[companyName].query(
          "CALL `update_monthly_salary` (?,?,?,?,?)",
          [
            JSON.stringify(req.body.employee_list),
            req.body.year_value,
            req.body.month_value,
            req.body.financial_year_value,
            req.body.created_by_value,
          ],
          async function (err, result, fields) {
            if (err) {
              res.send({ code: 500, status: false, message: 'API call failed' });
              setErrorLogs(apiType, "update_monthly_salary", "POST", req.body, err.sqlMessage, null, companyName);
            } else {
              if (result[0][0].statuscode == -1) {
                res.send({ code: 500, status: false, message: 'API call failed -statuscode == -1', data: result[0][0] });
                setErrorLogs(apiType, "update_monthly_salary", "POST", req.body, err.sqlMessage, null, companyName);
              } else {
                res.send({ status: true, data: result });
              }
            }
          }
        );
      }
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "update_monthly_salary", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
/**getFinancialYears */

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
              res.send({ status: true, data: result[0], message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_financial_years", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**MonthYear Details */

async function MonthYear(req, res) {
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
        "CALL `get_months_for_financial_year`(?)",
        [req.params.fyear],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_months_for_financial_year", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0], message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_months_for_financial_year", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**get_epf_details */

async function getEpfDetails(req, res) {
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
        "CALL `get_epf_details`()",
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_epf_details", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0], message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_epf_details", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**get Employee List For Salary Processing */
async function getEmployeeListForSalaryProcessing(req, res) {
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
        "CALL `get_employee_list_for_salary_processing`(?,?,?,?,?)",
        [req.params.year, req.params.month, req.params.location_id,req.params.dept_id,req.params.section_id],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employee_list_for_salary_processing", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result, message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_employee_list_for_salary_processing", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

/** getEmployeesForAssignPaygroup */
async function getEmployeesForAssignPaygroup(req, res) {
  try {
    var dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
    let location_id =  Number(req.params.location_id) == 0 ? null : Number(req.params.location_id)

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
        "CALL `get_employees_for_assign_pay_group`(?)",[location_id],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employees_for_assign_pay_group", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0], message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_employees_for_assign_pay_group", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}
/**getPayGroupsForCtc */

async function getPayGroupsForCtc(req, res) {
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
        "CALL `get_pay_groups_for_ctc`(?)",
        [req.params.amount],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_pay_groups_for_ctc", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0], message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_pay_groups_for_ctc", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
/**getActiveComponentsValuesForPayGroup */
async function getActiveComponentsValuesForPayGroup(req, res) {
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
        "CALL `get_active_components_values_for_pay_group`(?)",
        [Number(req.params.id)],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_active_components_values_for_pay_group", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0], message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_active_components_values_for_pay_group", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
/**get StateForEsi */
async function getStateForEsi(req, res) {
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
        "CALL `get_states_for_esi`()",
        async function (err, result, fields) {

          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_states_for_esi", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0], message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_states_for_esi", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
/**assignPayGroup*/
async function assignPayGroup(req, res) {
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
        "CALL `set_pay_group_to_employee` (?,?,?,?,?,?)",
        [
          Number(req.body.empid),
          Number(req.body.paygroupid),
          Number(req.body.CTC),
          JSON.stringify(req.body.data),
          Number(req.body.esi_applicable),
          Number(req.body.l_id)
        ],
        async function (err, result, fields) {
          console.log("result",err)
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_pay_group_to_employee", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            res.send({ status: true, data: result, message: 'Data saved successfully.' });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_pay_group_to_employee", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**get_component_wise_values_for_pay_group_assignment  */
async function getComponentWiseValuesForPayGroupAssignment(req, res) {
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
        "CALL `get_component_wise_values_for_pay_group_assignment`(?,?)",
        [req.params.ctc, Number(req.params.pgid)],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_component_wise_values_for_pay_group_assignment", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0], message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_component_wise_values_for_pay_group_assignment", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
/**get EmployeePaySlips */
async function getEmployeePaySlips(req, res) {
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
        // The procedure runs whatever SQL is left in @short_name_text when the employee has no pay group,
        // and pooled connections keep that variable. Clear it first so nobody gets another request's rows.
        "SET @short_name_text = NULL; CALL `get_employee_payslips`(?,?)",
        [Number(req.params.empid), req.params.fyear],
        async function (err, results, fields) {
          const result = results && results.slice(1); // skip the SET result
          if (err && err.errno === 1064 && /near 'NULL' at line 1$/.test(err.sqlMessage)) {
            // nothing to run: no active pay group or no earnings set up for this employee
            res.status(200).send({ status: false, message: 'No data found' });
          } else if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employee_payslips", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0], message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_employee_payslips", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**get_employee_payslip_details */
async function getEmployeePayslipDetails(req, res) {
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
        "CALL `get_employee_payslip_details`(?,?)",
        [Number(req.params.id), Number(req.params.empid)],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employee_payslip_details", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result, message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {

    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_employee_payslip_details", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

// get_employee_epf_details
async function getEmployeeEpfDetails(req, res) {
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
        "CALL `get_employee_epf_details`(?)",
        [Number(req.params.id)],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employee_epf_details", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0], message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_employee_epf_details", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

// get_monthly_payroll_data
// get_monthly_payroll_data
async function getMonthlyPayrollData(req, res) {
  try {
    var dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;
    let month = parseInt(req.params.month);
    let year = parseInt(req.params.year);
    let deptid =
      req.params.deptid == "null" ? null : parseInt(req.params.deptid);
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
        "CALL `get_monthly_payroll_data`(?,?,?)",
        [month, year, deptid],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_monthly_payroll_data", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0], message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_monthly_payroll_data", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

// get_monthly_payroll_data_for_graph
async function getMonthlyPayrollDataForGraph(req, res) {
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
        "CALL `get_monthly_payroll_data_for_graph`(?,?)",
        [Number(req.params.month), req.params.year],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_monthly_payroll_data_for_graph", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0], message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_monthly_payroll_data_for_graph", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
// get_component_configured_values_for_pay_group
async function getComponentConfiguredValuesForPayGroup(req, res) {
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
        "CALL `get_component_configured_values_for_pay_group`(?,?)",
        [Number(req.params.pgmid), Number(req.params.flat)],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_payroll_sections", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0], message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_payroll_sections", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
// module.exports = app;
// otherAllowancePopup
async function otherAllowancePopup(req, res) {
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
        "CALL `other_allowance_popup`(?)",
        [Number(req.params.pgid)],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_payroll_sections", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0], message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_payroll_sections", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

async function setEsiForState(req, res) {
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
        "CALL `set_esi_for_state` (?,?)",
        [req.body.esi_number, req.body.state_id],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_esi_for_state", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            res.send({ status: true, data: result, message: 'Data saved successfully.' });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_esi_for_state", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
/**set CompanyEsiValues */
async function setCompanyEsiValues(req, res) {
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
        "CALL `set_company_esi_values` (?)",
        [Number(req.body.include_employer_contribution_in_ctc)],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_company_esi_values", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            res.send({ status: true, data: result, message: 'Data saved successfully.' });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_company_esi_values", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
async function getCompanyEsiValues(req, res) {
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
        "CALL `get_esi_for_states` ()",
        async function (err, result, fields) {

          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_esi_for_states", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            res.send({ status: true, data: result, message: 'Data fetched successfully.' });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_esi_for_states", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
/**get EsiEmployerContribution */
async function getEsiEmployerContribution(req, res) {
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
        "CALL `get_esi_employer_contribution` ()",
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_esi_employer_contribution", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            res.send({ status: true, data: result, message: 'Data fetched successfully.' });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_esi_employer_contribution", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/** error logs */
async function errorLogs(errorLogArray) {
  return new Promise(async (res, rej) => {
    try {
      let companyName = errorLogArray[6];
      let dbName = errorLogArray[7];
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `set_error_logs` (?,?,?,?,?,?)",
        [
          errorLogArray[0],
          errorLogArray[1],
          errorLogArray[2],
          JSON.stringify(errorLogArray[3]),
          errorLogArray[4],
          errorLogArray[5],
        ],
        function (err, result, fields) {
          if (result) {
            res({ status: true });
          } else {
            res({ status: false });
          }
        }
      );
    } catch (e) {
      rej(e);
    }
  });
}

/**validateSalaryProcessingDate */
async function validateSalaryProcessingDate(req, res) {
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
        "CALL `validate_salary_processing_date` (?,?)",
        [Number(req.params.year), Number(req.params.month)],
        async function (err, result, fields) {
          if (err) {
            setErrorLogs(apiType, "validate_salary_processing_date", "POST", req.params, err.sqlMessage, null, companyName);
            res.send({ status: false });
          } else {
            res.send({ status: true, data: result[0] });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    setErrorLogs(apiType, "validate_salary_processing_date", "POST", req.params, err.message, null, companyName);

  }
}
async function getEpfValuesForChallan(req, res) {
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
        "CALL `get_epf_values_for_challan` (?,?)",
        [req.body.year, req.body.month],
        async function (err, result, fields) {

          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_epf_values_for_challan", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result, status: true, message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_epf_values_for_challan", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
async function getESIValuesForChallan(req, res) {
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
        "CALL `get_esi_values_for_challan` (?,?,?)",
        [req.body.year, req.body.month, req.body.state],
        async function (err, result, fields) {
       //   console.log("result", result);
          console.log("err", err);
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_esi_values_for_challan", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {

              res.send({ data: result, status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_esi_values_for_challan", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function getProfessionalTaxValuesForChallan(req, res) {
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
        "CALL `get_professional_tax_values_for_challan` (?,?,?)",
        [req.body.year, req.body.month, req.body.state],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_professional_tax_values_for_challan", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_professional_tax_values_for_challan", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function getStatesForProfessionalTax(req, res) {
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
        "CALL `get_states_for_professional_tax` (?,?)",
        [req.body.year, req.body.month],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_states_for_professional_tax", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_states_for_professional_tax", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
async function monthlyPayrollReportChallan(req, res) {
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
        "CALL `get_professional_tax_values_for_challan` (?,?)",
        [req.body.year, req.body.month],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_professional_tax_values_for_challan", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_professional_tax_values_for_challan", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function validateEpfChallanDownload(req, res) {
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
        "CALL `validate_epf_challan_download` (?,?)",
        [req.body.year, req.body.month],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "validate_epf_challan_download", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "validate_epf_challan_download", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
async function validateSalaryChallanDownload(req, res) {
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
        "CALL `validate_salary_challan_download` (?,?,?)",
        [req.body.year, req.body.month, req.body.location_id],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "validate_salary_challan_download", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'there is no response from api call' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "validate_salary_challan_download", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function validateEsiChallanDownload(req, res) {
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
        "CALL `validate_esi_challan_download` (?,?)",
        [req.body.year, req.body.month],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "validate_esi_challan_download", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'there is no response from api call' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "validate_esi_challan_download", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}
async function getSalaryProcessedEmployeeList(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let dept_id = req.body.dept_id;
    let section_id = req.body.section_id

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
        "CALL `get_salary_processed_employee_list` (?,?,?,?,?)",
        [req.body.year, req.body.month, req.body.location_id,dept_id,section_id],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_salary_processed_employee_list", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result, status: true });
            } else {
              res.status(200).send({ status: false, message: 'there is no response from api call' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_salary_processed_employee_list", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
// get_employee_esi_details
async function getEmployeeEsiDetails(req, res) {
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
        "CALL `get_employee_esi_details`(?)",
        [Number(req.params.id)],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employee_esi_details", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_employee_esi_details", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**get EmployeesForChangePayGroup */
async function getEmployeesForChangePayGroup(req, res) {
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
        "CALL `get_employees_for_change_pay_group` ()",
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employees_for_change_pay_group", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            res.send({ status: true, data: result });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_employees_for_change_pay_group", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**validate CtcWithPayGroupLimit */
async function validateCtcWithPayGroupLimit(req, res) {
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
        "CALL `validate_ctc_with_pay_group_limit` (?,?)",
        [req.body.pay_group_id, req.body.ctc_value],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "validate_ctc_with_pay_group_limit", "POST", req.body, err.sqlMessage, null, companyName);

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
    setErrorLogs(apiType, "validate_ctc_with_pay_group_limit", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**getPayGroupsForCtc */
// async function getPayGroupsForCtc(req,res){
//     try {
//         var  dbName = await getDatebaseName(req.body.companyName)
//         let companyName = req.body.companyName;

//         var listOfConnections = {};
//         if(dbName){
//             listOfConnections= connection.checkExistingDBConnection(companyName)
//             if(!listOfConnections.succes) {
//                 listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
//             }
//             listOfConnections[companyName].query("CALL `get_pay_groups_for_ctc` (?,?)",[req.body.ctc,req.body.empid],  async function (err, result, fields) {
//                 if (err) {
//                     let errorLogArray = [];
//                     errorLogArray.push("PAYROLLAPI");
//                     errorLogArray.push("getPayGroupsForCtc");
//                     errorLogArray.push("POST");
//                     errorLogArray.push('');
//                     errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
//                     errorLogArray.push(null);
//                     errorLogArray.push(companyName);
//                     errorLogArray.push(dbName);
//                      await errorLogs(errorLogArray);
//                     res.send({status:false})
//                 }
//                 else{
//                     res.send({status:true,data:result})
//                 }
//             });
//         } else {
//             res.send({status: false,Message:'Database Name is missed'})
//         }
//     }catch (e) {
//         // console.log('editPayGroupComponent :',e);
//         let companyName =req.body.companyName;
//         let  dbName = await getDatebaseName(companyName)
//         let errorLogArray = [];
//         errorLogArray.push("PAYROLLAPI");
//         errorLogArray.push("getPayGroupsForCtc");
//         errorLogArray.push("POST");
//         errorLogArray.push("");
//         errorLogArray.push( e.message);
//         errorLogArray.push(null);
//         errorLogArray.push(companyName);
//         errorLogArray.push(dbName);
//         await errorLogs(errorLogArray);

//     }
// }

/**modifyCtcOfAnEmployee */
async function modifyCtcOfAnEmployee(req, res) {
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
        "CALL `modify_ctc_of_an_employee` (?,?,?,?,?,?)",
        [
          Number(req.body.empid),
          Number(req.body.paygroupid),
          req.body.CTC,
          JSON.stringify(req.body.data),
          req.body.date,
          Number(req.body.esi_applicable),
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "modify_ctc_of_an_employee", "POST", req.body, err.sqlMessage, null, companyName);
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
    setErrorLogs(apiType, "modify_ctc_of_an_employee", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

async function getManagersForBranches(req, res) {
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
      var id = null;
      listOfConnections[companyName].query(
        "CALL `get_managers_for_branches` (?)",
        [req.body.location_id],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_managers_for_branches", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_managers_for_branches", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

async function getEmployeesForManagers(req, res) {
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
      var id = null;
      listOfConnections[companyName].query(
        "CALL `get_employees_for_managers` (?)",
        [req.body.rm_id],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employees_for_managers", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_employees_for_managers", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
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

async function getGrossSalaryDetails(req, res) {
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
      var id = null;
      listOfConnections[companyName].query(
        "CALL `get_gross_salary_details` (?,?,?)",
        [req.body.empids_json, req.body.year_value, req.body.month_value],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_gross_salary_details", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_gross_salary_details", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}
async function getPayGroupsForCtcReassign(req, res) {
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
        "CALL `get_pay_groups_for_ctc`(?,?,?)",
        [req.body.ctc, Number(req.body.empid), req.body.date],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_pay_groups_for_ctc", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_pay_groups_for_ctc", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

/** * get Leave Balance Report for manager */
async function getLeaveBalanceReport(req, res) {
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
      listOfConnections[companyName].query(
        "CALL `get_leave_balance_report` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_leave_balance_report", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_leave_balance_report", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

/**set EmployeeAdvanceSalaryRequestDetails */
async function setEmployeeAdvanceSalaryRequestDetails(req, res) {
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
      var id = null;
      listOfConnections[companyName].query(
        "CALL `set_employee_advance_salary_request_details` (?,?,?,?,?,?,?)",
        [
          Number(req.body.employee_id),
          req.body.year_value,
          req.body.month_value,
          req.body.amount_value,
          req.body.recovery_duration,
          req.body.request_status,
          req.body.created_by_value,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_employee_advance_salary_request_details", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0][0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'there is no response from api call' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_employee_advance_salary_request_details", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

/**setEmployeeAdvanceSalaryApprovalByManager */
async function setEmployeeAdvanceSalaryApprovalByManager(req, res) {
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
      var id = null;

      listOfConnections[companyName].query(
        "CALL `set_employee_advance_salary_approval_by_manager` (?,?,?,?,?,?)",
        [
          Number(req.body.empid),
          Number(req.body.easrd_id_value),
          req.body.paid_amount_value,
          req.body.created_by_value,
          req.body.reject_reason_value,
          req.body.status_value,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_employee_advance_salary_approval_by_manager", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            res.send({ status: true, message: 'Data saved successfully.' });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_employee_advance_salary_approval_by_manager", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

/** getEmployeeAdvanceSalaryRequests*/
async function getEmployeeAdvanceSalaryRequests(req, res) {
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
      var id = null;
      listOfConnections[companyName].query(
        "CALL `get_employee_advance_salary_requests` (?)",
        [Number(req.body.empid)],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employee_advance_salary_requests", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_employee_advance_salary_requests", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

/**get AdvSalaryValuesForEmployee */
async function getAdvSalaryValuesForEmployee(req, res) {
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
      var id = null;
      listOfConnections[companyName].query(
        "CALL `get_adv_salary_values_for_employee` (?)",
        [Number(req.body.empid)],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_adv_salary_values_for_employee", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_adv_salary_values_for_employee", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
/**validate AdvanceSalaryStatus */
async function validateAdvanceSalaryStatus(req, res) {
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
      var id = null;
      listOfConnections[companyName].query(
        "CALL `validate_advance_salary_status` (?)",
        [Number(req.body.empid)],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "validate_advance_salary_status", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'there is no response from api call' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "validate_advance_salary_status", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

/**get EmployeeAdvanceSalaryDetails */
async function getEmployeeAdvanceSalaryDetails(req, res) {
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
      var id = null;
      listOfConnections[companyName].query(
        "CALL `get_employee_advance_salary_details` (?)",
        [Number(req.body.empid)],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employee_advance_salary_details", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({
                data: result[0],
                obj: result[1],
                res_gs: result[2],
                status: true,
              });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_employee_advance_salary_details", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

/**set OtherDeduction */

async function setOtherDeduction(req, res) {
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
      var id = null;
      listOfConnections[companyName].query(
        "CALL `set_other_deduction` (?,?,?,?,?)",
        [
          req.body.id,
          req.body.deductionName,
          req.body.deductionAmount,
          req.body.status,
          req.body.created_by,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_other_deduction", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'there is no response from api call' });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_other_deduction", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

/**get OtherDeductions */
async function getOtherDeductions(req, res) {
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
      var id = null;
      listOfConnections[companyName].query(
        "CALL `get_other_deductions` (?)",
        [null],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_other_deductions", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_other_deductions", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

/**set OtherDeductionPayGroupMapping */
async function setOtherDeductionPayGroupMapping(req, res) {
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
      var id = null;
      listOfConnections[companyName].query(
        "CALL `set_other_deduction_pay_group_mapping` (?,?,?,?)",
        [
          req.body.deduction,
          req.body.payGroup,
          req.body.created_by,
          req.body.status,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_other_deduction_pay_group_mapping", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            res.send({ status: true, data: result[0][0] });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_other_deduction_pay_group_mapping", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

/**get ActiveOtherDeductions */
async function getActiveOtherDeductions(req, res) {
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
        "CALL `get_active_other_deductions` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_active_other_deductions", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_active_other_deductions", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}
/**get ActivePayGroupsData */

async function getActivePayGroupsData(req, res) {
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
        "CALL `get_active_pay_groups` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_active_pay_groups", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_active_pay_groups", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}
/**get OtherDeductionPayGroupMappingDetails */
async function getOtherDeductionPayGroupMappingDetails(req, res) {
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
        "CALL `get_other_deduction_pay_group_mapping_details` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_other_deduction_pay_group_mapping_details", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_other_deduction_pay_group_mapping_details", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function getProfessionalTaxDetailReport(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let year_value = req.body.year;
    let month_value = req.body.month;
    let state = req.body.state;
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
        "CALL `get_professional_tax_detail_report` (?,?,?)",
        [year_value, month_value, state],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_professional_tax_detail_report", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_professional_tax_detail_report", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}
async function getComponentWiseSalaryDetails(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let year_value = req.body.year_value;
    let month_value = req.body.month_value;
    let location_id = req.body.location_id ? req.body.location_id:null;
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
        "CALL `get_component_wise_salary_details` (?,?,?)",
        [year_value, month_value, location_id],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_component_wise_salary_details", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_component_wise_salary_details", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}
async function setBankAccountsMaster(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let id_value = req.body.id_value ? req.body.id_value : 0;
    let bankname_value = req.body.bankname_value;
    let ifsccode_value = req.body.ifsccode_value;
    let address1_value = req.body.address1_value;
    let address2_value = req.body.address2_value;
    let country_value = req.body.country_value;
    let city_value = req.body.city_value;
    let state_value = req.body.state_value;
    let accountnumber_value = req.body.accountnumber_value;
    let status_value = req.body.status_value;
    let epf = req.body.is_default_to_epf_payment;
    let esi = req.body.is_default_to_esi_payment;
    let pt = req.body.is_default_to_pt_payment;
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
        "CALL `set_bank_accounts_master` (?,?,?,?,?,?,?,?,?,?,?,?,?)",
        [
          id_value,
          bankname_value,
          ifsccode_value,
          address1_value,
          address2_value,
          city_value,
          state_value,
          country_value,
          accountnumber_value,
          status_value,
          epf,
          esi,
          pt,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_bank_accounts_master", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'there is no response from api call' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_bank_accounts_master", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}
async function getBankAccounts(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let year_value = req.body.year_value;
    let month_value = req.body.month_value;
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
        "CALL `get_bank_accounts` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_bank_accounts", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_bank_accounts", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

async function getBankDetailsById(req, res) {
  try {
    var companyName = req.params.companyName;
    var dbName = await getDatebaseName(companyName);
    let bank_id_value = req.params.bankId;
    var listOfConnections = {};
    if (dbName) {
      listOfConnections = await connection.checkExistingDBConnection(
        companyName
      );
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `get_bank_details_byid` (?)",
        [bank_id_value],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_payroll_sections", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_payroll_sections", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}
/*** get Payroll Bank Payments Mapping */
async function getPayrollBankPaymentsMapping(req, res) {
  try {
    var companyName = req.body.companyName;
    let year_value = req.body.year_value;
    let month_value = req.body.month_value;
    let bank_id_value = req.body.bank_id_value;
    var dbName = await getDatebaseName(companyName);
    var listOfConnections = {};
    if (dbName) {
      listOfConnections = await connection.checkExistingDBConnection(
        companyName
      );
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `get_payroll_bank_payments_mapping` (?,?,?)",
        [year_value, month_value, bank_id_value],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_payroll_bank_payments_mapping", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_payroll_bank_payments_mapping", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

async function getEmployeeSalariesByPayGroups(req, res) {
  try {
    var companyName = req.body.companyName;
    let year_value = req.body.year_value;
    let month_value = req.body.month_value;
    let paygroup_value = req.body.paygroup_value;
    var dbName = await getDatebaseName(companyName);
    var listOfConnections = {};
    if (dbName) {
      listOfConnections = await connection.checkExistingDBConnection(
        companyName
      );
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `get_employee_salaries_bypaygroups` (?,?,?)",
        [month_value, year_value, paygroup_value],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employee_salaries_bypaygroups", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_employee_salaries_bypaygroups", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

async function setPayrollBankPaymentsMapping(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let bank_payments = req.body.bank_payments;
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
        "CALL `set_payroll_bank_payments_mapping` (?)",
        [JSON.stringify(bank_payments)],
        async function (err, result, fields) {

          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_payroll_bank_payments_mapping", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'there is no response from api call' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_payroll_bank_payments_mapping", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

async function getPayrollBankPaymentsMappingSearch(req, res) {
  try {
    var companyName = req.body.companyName;
    let year_value = req.body.year_value;
    let month_value = req.body.month_value;
    let paygroup_value = req.body.paygroup_value;
    var dbName = await getDatebaseName(companyName);
    var listOfConnections = {};
    if (dbName) {
      listOfConnections = await connection.checkExistingDBConnection(
        companyName
      );
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `get_payroll_bank_payments_mapping_search` (?,?)",
        [month_value, year_value],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_payroll_bank_payments_mapping_search", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_payroll_bank_payments_mapping_search", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

async function getEmployeeDetailsByPaygroup(req, res) {
  try {
    var companyName = req.body.companyName;
    var emp_name_value = req.body.emp_name_value;
    var location_value = req.body.location_value;
    var paygroup_id_value = req.body.paygroup_id_value;

    var dbName = await getDatebaseName(companyName);
    var listOfConnections = {};
    if (dbName) {
      listOfConnections = await connection.checkExistingDBConnection(
        companyName
      );
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `get_employee_details_by_paygroup` (?,?,?)",
        [emp_name_value, location_value, paygroup_id_value],
        async function (err, result, fields) {

          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employee_details_by_paygroup", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              //
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_employee_details_by_paygroup", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

async function getOvertimeCompanySetting(req, res) {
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
        "CALL `get_overtime_company_setting` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_overtime_company_setting", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_overtime_company_setting", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

/**get PayrollClientOtSlabs */
async function getPayrollClientOtSlabs(req, res) {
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
        "CALL `get_payroll_client_ot_slabs`()",
        [],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_payroll_client_ot_slabs", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_payroll_client_ot_slabs", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

async function setPayrollClientOtSlabs(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let state_id_value = Number(req.body.state_id_value);
    let slab_quotient_value = Number(req.body.slab_quotient_value);
    let ot_setting_value = Number(req.body.ot_setting_value);
    let user_id_value = req.body.user_id;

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
        "CALL `set_payroll_client_ot_slabs` (?,?,?,?)",
        [ot_setting_value, state_id_value, slab_quotient_value, user_id_value],
        async function (err, result, fields) {

          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_payroll_client_ot_slabs", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'there is no response from api call' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_payroll_client_ot_slabs", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

/**getStateId */
async function getStateId(req, res) {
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
        "CALL `get_states_by_company_work_location` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_states_by_company_work_location", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_states_by_company_work_location", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

/**get PayrollPolicies */
async function getPayrollPolicies(req, res) {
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
        "CALL `get_payroll_policies` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_payroll_policies", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_payroll_policies", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

/**set payroll Rule Values */
async function setPayrollRuleValues(req, res) {
  let ruleData = req.body.ruleData;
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
        "CALL `set_payroll_rule_values` (?)",
        [JSON.stringify(ruleData)],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_payroll_rule_values", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            res.send({
              message: "Payroll Policy Rules Updated Successfully",
              status: true,
            });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_payroll_rule_values", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

// get_leave_balance_report_for_reportsuser

async function getLeaveBalanceReportForReportsuser(req, res) {
  try {
    var companyName = req.body.companyName;
    var rempid = req.body.id;

    var dbName = await getDatebaseName(companyName);
    var listOfConnections = {};
    if (dbName) {
      listOfConnections = await connection.checkExistingDBConnection(
        companyName
      );
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `get_leave_balance_report_for_reportsuser` (?)",
        [rempid],
        async function (err, result, fields) {

          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_leave_balance_report_for_reportsuser", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              //
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'there is no response from api call' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_leave_balance_report_for_reportsuser", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function getEpfValuesForChallanForReportuser(req, res) {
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
        "CALL `get_epf_values_for_challan_for_reportsuser` (?,?,?)",
        [req.body.year_value, req.body.month_value, req.body.rempid],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_epf_values_for_challan_for_reportsuser", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_epf_values_for_challan_for_reportsuser", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

async function getEsiValuesForChallanForReportsuser(req, res) {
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
        "CALL `get_esi_values_for_challan_for_reportsuser` (?,?,?,?)",
        [
          req.body.year_value,
          req.body.month_value,
          req.body.stateid_value,
          req.body.rempid,
        ],
        async function (err, result, fields) {

          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_esi_values_for_challan_for_reportsuser", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_esi_values_for_challan_for_reportsuser", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

// getProfessionalTaxDetailReportForReportsuser

async function getProfessionalTaxDetailReportForReportsuser(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let year_value = req.body.year_value;
    let month_value = req.body.month_value;
    let state_id_value = req.body.state_id_value;
    let rempid = req.body.rempid;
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
        "CALL `get_professional_tax_detail_report_for_reportsuser` (?,?,?,?)",
        [year_value, month_value, state_id_value, rempid],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_professional_tax_detail_report_for_reportsuser", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_professional_tax_detail_report_for_reportsuser", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

// getProfessionalTaxValuesForChallanForReportsuser

async function getProfessionalTaxValuesForChallanForReportsuser(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let year_value = req.body.year_value;
    let month_value = req.body.month_value;
    let state_id_value = req.body.state_id_value;
    let rempid = req.body.rempid;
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
        "CALL `get_professional_tax_values_for_challan_for_reportsuser` (?,?,?,?)",
        [year_value, month_value, state_id_value, rempid],
        async function (err, result, fields) {

          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_professional_tax_values_for_challan_for_reportsuser", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_professional_tax_values_for_challan_for_reportsuser", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

async function getComponentWisePayrollReportsForReportuser(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let year_value = req.body.year_value;
    let month_value = req.body.month_value;
    let rempid = req.body.rempid;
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
        "CALL `get_component_wise_salary_details_for_reportsuser` (?,?,?)",
        [year_value, month_value, rempid],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_component_wise_salary_details_for_reportsuser", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'there is no response from api call' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_component_wise_salary_details_for_reportsuser", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

// getIncomeTaxSections
async function getIncomeTaxSections(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let category_id_value = req.body.category_id_value;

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
        "CALL `get_income_tax_sections` (?)",
        [category_id_value],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_income_tax_sections", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_income_tax_sections", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

// getEmployeeTaxSavings
async function getEmployeeTaxSavings(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let manager_id_value = req.body.manager_id_value;
    let employee_id_value = req.body.employee_id_value;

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
        "CALL `get_employee_tax_savings` (?,?)",
        [manager_id_value, employee_id_value],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employee_tax_savings", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });

            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_employee_tax_savings", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

// getIncomeTaxCategory
async function getIncomeTaxCategory(req, res) {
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
        "CALL `get_income_tax_category` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_income_tax_category", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_income_tax_category", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

// getEmployeeSectionWiseSavings
async function getEmployeeSectionWiseSavings(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let mapping_id_value = req.body.mapping_id_value;
    let employee_id_value = req.body.employee_id_value;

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
        "CALL `get_employee_section_wise_savings` (?,?)",
        [mapping_id_value, employee_id_value],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employee_section_wise_savings", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_employee_section_wise_savings", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

// set Payroll Employee Tax Savings
async function setPayrollEmployeeTaxSavings(req, res) {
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
        "CALL `set_payroll_employee_tax_savings` (?,?,?,?,?,?,?,?,?,?,?,?)",
        [
          req.body.id_value,
          req.body.employee_id_value,
          req.body.section_id_value,
          req.body.mapping_id_value,
          req.body.amount_value,
          req.body.file_path_value,
          req.body.created_by_value,
          req.body.receipt_number_value,
          req.body.status_value,
          req.body.description_value,
          req.body.approved_amount_value,
          req.body.approved_by_value,
        ],
        async function (err, result, fields) {

          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_payroll_employee_tax_savings", "POST", req.body, err.sqlMessage, null, companyName);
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
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_payroll_employee_tax_savings", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}

async function getAdvanceSalaryReport(req, res) {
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
      var id = null;
      listOfConnections[companyName].query(
        "CALL `get_advance_salary_report` (?)",
        [Number(req.body.empid)],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_advance_salary_report", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({
                data: result[0],
                obj: result[1],
                res_gs: result[2],
                status: true,
              });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_advance_salary_report", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });

  }
}


/** employee wise advance salary report for admin */
async function getEmployeeWiseAdvanceSalaryReportAdmin(req, res) {
  try {
    let dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let locationId = req.body.locationId;
    let year = req.body.year;
    let month = req.body.month;
    let employeeId = req.body.employeeId;
    var listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      var id = null;
      listOfConnections[companyName].query(
        "CALL `get_employee_wise_advance_salary_report_admin` (?,?,?,?)",
        [year, month, locationId, employeeId],
        async function (err, result, fields) {

          if (err) {
            res.send({ code: 500, status: false, data: 'Internal server error' });
            setErrorLogs(apiType, "get_employee_wise_advance_salary_report_admin", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false, data: 'Data not found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_employee_wise_advance_salary_report_admin", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**get Payable Days Configuration */
async function getPayableDaysConfiguration(req, res) {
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
        "CALL `get_payable_days_configuration` ()", [], async function (err, result, fields) {

          if (err) {
            setErrorLogs(apiType, "get_payable_days_configuration", "GET", {}, err.sqlMessage, null, companyName);
            res.send({ status: false, data: 'unable to get data-proerror' });
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0][0], status: true });
            } else {
              res.send({ status: false, data: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    setErrorLogs(apiType, "get_payable_days_configuration", "GET", {}, e.message, null, companyName);
  }
}

/**get Payable Days Report*/
async function getPayableDaysReport(req, res) {
  try {
    var dbName = await getDatebaseName(req.body.companyName);
    let companyName = req.body.companyName;
    let locationId = req.body.location_id_value;
    let managerId = req.body.manager_id_value;
    let year = req.body.year_value;
    let month = req.body.month_value;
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
        "CALL `get_payable_days_report` (?,?,?,?)", [locationId, managerId, year, month],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_payable_days_report", "POST", req.body, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false, data: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_payable_days_report", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}



async function setEmpTdsMonthlydeduction(req, res) {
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
        "CALL `set_emp_tds_Monthly_deduction` (?,?,?,?)",
        [
          req.body.year_value,
          req.body.month_value,
          req.body.employeedata,
          req.body.user_id_value,
        ],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_emp_tds_Monthly_deduction", "POST", req.body, err.sqlMessage, null, companyName);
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
    setErrorLogs(apiType, "set_emp_tds_Monthly_deduction", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**get Variable Pay Schedule */
async function getVariablePaySchedule(req, res) {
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
        "CALL `get_variable_pay_schedule` ()", [], async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_variable_pay_schedule", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false, data: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_variable_pay_schedule", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

// get EmployeesForTaxDdeduction

async function getEmployeesForTaxDdeduction(req, res) {
  try {
    let companyName = req.body.companyName;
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
      listOfConnections[companyName].query(
        "CALL `get_employees_for_tax_deduction` (?,?,?)",
        [req.body.year_value, req.body.month_value, req.body.location_id_value],
        async function (err, result, fields) {
          if (err) {
            setErrorLogs(apiType, "get_employees_for_tax_deduction", "GET", req.body, err.sqlMessage, null, companyName);
            res.status(500).send({ status: false, message: 'API call failed' });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false, data: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_employees_for_tax_deduction", "POST", req.body, e.message, null, companyName);
  }

}

// getEmployeeTaxDeductionList

async function getEmployeeTaxDeductionList(req, res) {
  try {
    let companyName = req.body.companyName;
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
      listOfConnections[companyName].query(
        "CALL `get_employee_tax_deduction_list` (?,?,?)",
        [req.body.year_value, req.body.month_value, req.body.location_id_value],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employee_tax_deduction_list", "GET", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false, data: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_employee_tax_deduction_list", "POST", req.body, e.message, null, companyName);
  }

}
/** set Variable Pay Configuration **/
async function setVariablePayConfiguration(req, res) {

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
        "CALL `set_variable_pay_configuration` (?,?)",
        [JSON.stringify(req.body.json_val), req.body.action_by],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_variable_pay_configuration", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0][0].statuscode == 0) {
              res.send({ status: true, data: result[0][0] });
            } else {
              res.send({ status: false, data: 'there is no response from api call' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_variable_pay_configuration", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}


/**get Variable pay Calculation Period */
async function getVariablepayCalculationPeriod(req, res) {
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
        "CALL `get_variablepay_calculation_period` ()", [], async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_variablepay_calculation_period", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_variablepay_calculation_period", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**get Variable pay Distribution Period */
async function getVariablepayDistributionPeriod(req, res) {
  try {
    var scheduleId = req.params.scheduleId;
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
        "CALL `get_variablepay_distribution_period` (?)", [scheduleId], async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_variablepay_distribution_period", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_variablepay_distribution_period", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/**get Location Wise Employees For VariablePay Setting */
async function getLocationWiseEmployeesForVariablePaySetting(req, res) {
  try {
    var scheduleId = req.params.scheduleId;
    var locationId = req.params.locationId;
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
        "CALL `get_location_wise_employees_for_variable_pay_setting` (?,?)", [scheduleId, locationId],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_location_wise_employees_for_variable_pay_setting", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true, message: 'Data fetched successfully.' });
            } else {
              res.send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_location_wise_employees_for_variable_pay_setting", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}


/** set Variable Pay Configuration **/
async function setEmployeeVariablePay(req, res) {
  try {
    let calc_period = req.body.calc_period;
    let dist_period = req.body.dist_period;
    let action_by = req.body.user_id_value;
    let emp_amounts_array = req.body.emp_amounts_array;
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
        "CALL `set_employee_variable_pay` (?,?,?,?)",
        [calc_period, dist_period, action_by, emp_amounts_array],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_employee_variable_pay", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0][0].statuscode == 0) {
              res.send({ status: true, data: result[0][0] });
            } else {
              res.status(200).send({ status: false, message: 'there is no response from api call' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_employee_variable_pay", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

/** set Variable Pay Configuration **/
async function getVariablePayHistory(req, res) {

  try {
    let locationId = req.body.location_id;
    let employeeId = req.body.employee_id;
    let status = req.body.status;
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
        "CALL `get_variable_pay_history` (?,?,?)",
        [locationId, employeeId, status],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_variable_pay_history", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0].length > 0) {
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
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_variable_pay_history", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function getEmployeesForArrears(req, res) {
  try {
    let companyName = req.body.companyName;
    let month = req.body.month;
    let year = req.body.year;
    let locationId = req.body.locationId;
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
      listOfConnections[companyName].query(
        "CALL `get_employees_for_arrears` (?,?,?)", [year, month, locationId],

        async function (err, result, fields) {
          if (err) {
            res.send({ statuscode: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employees_for_arrears", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_employees_for_arrears", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}

async function getArrearNames(req, res) {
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
      listOfConnections[companyName].query(
        "CALL `get_arrear_names` ()", [],
        async function (err, result, fields) {
          if (err) {
            res.send({ statuscode: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_arrear_names", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_arrear_names", "GET", JSON.stringify(req.params), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function setEmployeeMonthlyArrears(req, res) {
  try {
    let employee_id_value = req.body.employee_id_value;
    let year_value = req.body.year_value;
    let month_value = req.body.month_value;
    let amount_value = req.body.amount_value;
    let arrear_value = req.body.arrear_value;
    let user_id_value = req.body.user_id_value;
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
        "CALL `set_employee_monthly_arrears` (?,?,?,?,?,?)",
        [employee_id_value, year_value, month_value, amount_value, arrear_value, user_id_value],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_employee_monthly_arrears", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0]) {
              res.send({ status: true, data: result[0], message: 'Data saved successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'there is no response from api call' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_employee_monthly_arrears", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function getEmployeeArrearDetails(req, res) {
  try {
    let companyName = req.body.companyName;
    let month = req.body.month_value;
    let year = req.body.year_value;
    let locationId = req.body.location_id_value;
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
      listOfConnections[companyName].query(
        "CALL `get_employee_arrear_details` (?,?,?)", [month, year, locationId],

        async function (err, result, fields) {

          if (err) {
            res.send({ statuscode: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employee_arrear_details", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "get_employee_arrear_details", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}

async function updateMonthlySalaryPreview(req, res) {
  try {
   // console.log("Request Body:", req.body);
    let { empids_json, year_value, month_value, financial_year_value, created_by_value, companyName } = req.body;

    if (!companyName) {
      console.error("Error: Missing companyName");
      return res.status(400).send({ status: false, message: "companyName is required" });
    }

    let dbName = await getDatebaseName(companyName);
    if (!dbName) {
      console.error("Error: Database name not found");
      return res.status(500).send({ status: false, message: "Database Name is missing" });
    }

    let listOfConnections = connection.checkExistingDBConnection(companyName);
    if (!listOfConnections.succes) {
      listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
    }

    listOfConnections[companyName].query(
      "CALL `update_monthly_salary_preview` (?,?,?,?,?)",
      [empids_json, year_value, month_value, financial_year_value, created_by_value],

      function (err, result, fields) {
        if (err) {
          console.error("Database Error:", err);
          return res.status(500).send({ status: false, message: 'DB Error', error: err.sqlMessage });
        } else {

          // if (result[0][0].statuscode == -1) {
          if (result[0] && result[0][0] && result[0][0].statuscode == -1) {


            res.send({ code: 500, status: false, message: 'API call failed -statuscode == -1', data: result[0][0] });
            setErrorLogs(apiType, "update_monthly_salary_individual", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
          //  console.log('result', result)
            res.send({ status: true, data: result });
          }

        }
      }
    );


  } catch (e) {
    console.error("Unexpected Error:", e.message);
    res.status(500).send({ status: false, message: "Internal server error" });
  }
}

async function getSalaryStructureOptions(req, res) {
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
      listOfConnections[companyName].query(
        "CALL `get_salary_structure_options` ()", [],
        async function (err, result, fields) {
          if (err) {
            res.send({ statuscode: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_salary_structure_options", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_salary_structure_options", "GET", JSON.stringify(req.params), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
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
          console.error(`Error executing procedure ${procedureName}:`, err);
          if (methodType == 'POST') {
            setErrorLogs(apiType, procedureName, methodType, req.body, err.sqlMessage, null, companyName);
          } else {
            setErrorLogs(apiType, procedureName, methodType, req.params, err.sqlMessage, null, companyName);
          }
          res.status(500).send({ status: false, message: procedure_error });
          return resolve({ success: false });
        }

        return resolve({ success: true, result });
      });
    });

  } catch (error) {
    console.error(`Unexpected error in procedure ${procedureName}:`, error);
    setErrorLogs(apiType, procedureName, methodType, req.body, error.message, null, companyName);
    res.status(500).send({ status: false, message: catch_error });
    return { success: false };
  }
}

async function setEmployeeHourlyPay(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [
      value.id_value,
      value.employee_id_value,
      value.hourly_pay,
      value.esi_deductible_value,
      value.epf_deductible_value,
      value.pt_deductible_value,
      value.tds_deductible_value,
      value.created_by_value,
    ];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'set_employee_hourly_pay(?,?,?,?,?,?,?,?)',
      parameters,
      procedureName: 'set_employee_hourly_pay',
      methodType: 'POST',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "set_employee_hourly_pay", "POST", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }

}

async function getHourlyPayEmployeeDetails(req, res) {
  try {
    const companyName = req.params.companyName;
    const value = req.params;
    const parameters = [];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_hourly_pay_employee_details()',
      parameters,
      procedureName: 'get_hourly_pay_employee_details',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "get_hourly_pay_employee_details", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }

}

async function getOptionsForHourlyPayroll(req, res) {
  try {
    const companyName = req.params.companyName;
    const value = req.params;
    const parameters = [];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_options_for_hourly_payroll()',
      parameters,
      procedureName: 'get_options_for_hourly_payroll',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "get_options_for_hourly_payroll", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }

}

async function getEmployeesForHourlyPay(req, res) {
  try {
    const companyName = req.params.companyName;
    const value = req.params;
    const parameters = [];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_employees_for_hourly_pay()',
      parameters,
      procedureName: 'get_employees_for_hourly_pay',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "get_employees_for_hourly_pay", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }

}

async function getEmployeeHealthInsuranceDetails(req, res) {
  try {
    const companyName = req.params.companyName;
    const value = req.params;
    const parameters = [];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_employee_health_insurance_details()',
      parameters,
      procedureName: 'get_employee_health_insurance_details',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "get_employee_health_insurance_details", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }

}

async function getEmployeeForHealthInsuranceAddition(req, res) {
  try {
    const companyName = req.params.companyName;
    const value = req.params;
    const parameters = [];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_employees_for_health_insurance_addition()',
      parameters,
      procedureName: 'get_employees_for_health_insurance_addition',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "get_employees_for_health_insurance_addition", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }

}

async function setHealthInsuranceAmounts(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [
      value.emp_amounts_array,
      value.user_id_value,
    ];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'set_health_insurance_amounts(?,?)',
      parameters,
      procedureName: 'set_health_insurance_amounts',
      methodType: 'POST',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "set_health_insurance_amounts", "POST", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function deleteEmpFromHealthInsurance(req, res) {

  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [
      value.id_value,
      value.updated_by_value,
    ];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'delete_emp_from_health_insurance(?,?)',
      parameters,
      procedureName: 'delete_emp_from_health_insurance',
      methodType: 'POST',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "delete_emp_from_health_insurance", "POST", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }

}

async function isHealthInsuranceEnabled(req, res) {
  try {
    const companyName = req.params.companyName;
    const value = req.params;
    const parameters = [];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'is_health_insurance_enabled()',
      parameters,
      procedureName: 'is_health_insurance_enabled',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "is_health_insurance_enabled", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }

}


async function isHourlyPayEnabled(req, res) {
  try {
    const companyName = req.params.companyName;
    const value = req.params;
    const parameters = [];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'is_hourly_pay_enabled()',
      parameters,
      procedureName: 'is_hourly_pay_enabled',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "is_hourly_pay_enabled", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }

}

async function validatePayrollExclusion(req, res) {
  try {
    const Id = req.params.id_value;
    const dbName = await getDatebaseName(req.params.companyName);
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
        "CALL `validate_payroll_exclusion` (?)", [Id],
        async function (err, result, fields) {

          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "validate_payroll_exclusion", "GET", req.params, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "validate_payroll_exclusion", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }

}




async function getDeductionsAndReimbursements(req, res) {
  try {
    const companyName = req.params.companyName;
    const value = req.params;
    const parameters = [];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_deductions_and_reimbursements()',
      parameters,
      procedureName: 'get_deductions_and_reimbursements',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "get_deductions_and_reimbursements", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }

}

async function getDedAndReimForEmployee(req, res) {
  try {
    const companyName = req.params.companyName;
    const value = req.params;
    const parameters = [
      value.employee_id_value
    ];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_ded_and_reim_for_employee(?)',
      parameters,
      procedureName: 'get_ded_and_reim_for_employee',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "get_ded_and_reim_for_employee", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }

}

async function getMonthsForDedAndReimbursements(req, res) {
  try {
    const companyName = req.params.companyName;
    const value = req.params;
    const parameters = [
      value.employee_id,
      value.edrm_id_value
    ];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_months_for_ded_and_reimbursements(?,?)',
      parameters,
      procedureName: 'get_months_for_ded_and_reimbursements',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "get_months_for_ded_and_reimbursements", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }

}

async function getDedAndReimDetails(req, res) {
  try {
    const companyName = req.params.companyName;
    const value = req.params;
    // helper to convert param strings to proper JS values
    // helper to convert param strings to proper JS values
    const parseParam = (v) => {
      if (v === undefined || v === null) return null;
      if (typeof v !== 'string') return v; // already correct type
      if (v.trim().toLowerCase() === 'null') return null;

      // try to parse as integer (use parseFloat if you expect decimals)
      const n = Number(v);
      if (!Number.isNaN(n)) return n;

      // fallback: return original string (or return null / throw error if you prefer)
      return v;
    };

    const employee_id_value = parseParam(req.params.employee_id_value);
    const manager_id_value = parseParam(req.params.manager_id_value);

    const parameters = [employee_id_value, manager_id_value];


    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_ded_and_reim_details(?,?)',
      parameters,
      procedureName: 'get_ded_and_reim_details',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "get_ded_and_reim_details", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }

}

async function getEmployeesForDedAndReimbursements(req, res) {
  try {
    const companyName = req.params.companyName;
    const value = req.params;
    const parameters = [];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_employees_for_ded_and_reimbursements()',
      parameters,
      procedureName: 'get_employees_for_ded_and_reimbursements',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "get_employees_for_ded_and_reimbursements", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}


async function setEmployeeDeductionsAndReimbursements(req, res) {
  try {
    let json_data = req.body.json_data;
    let created_by_value = req.body.created_by_value;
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
        "CALL `set_employee_ded_and_reim` (?,?)",
        [json_data, created_by_value],
        async function (err, result, fields) {
          if (err) {

            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_employee_ded_and_reim", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result[0]) {
              res.send({ status: true, data: result[0], message: 'Data saved successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'there is no response from api call' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_employee_ded_and_reim", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function setDeductionsAndDisbursements(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [
      value.id_value,
      value.component_name_value,
      value.d_enabled,
      value.r_enabled,
      value.months_value,
      value.updated_by_value,
    ];
    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'set_deductions_and_disbursements(?,?,?,?,?,?)',
      parameters,
      procedureName: 'set_deductions_and_disbursements',
      methodType: 'POST',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "set_deductions_and_disbursements", "POST", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function setCostCenter(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [
      value.id_value,
      value.cost_center_name_value,
      value.bank_id_value,
      value.created_by_value,
    ];
    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'set_cost_center(?,?,?,?)',
      parameters,
      procedureName: 'set_cost_center',
      methodType: 'POST',
      apiType
    });


    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {

    setErrorLogs(apiType, "set_cost_center", "POST", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getCostCenters(req, res) {
  try {
    const companyName = req.params.companyName;
    const value = req.params;
    const parameters = [];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_cost_center()',
      parameters,
      procedureName: 'get_cost_center',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "get_cost_center", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}


async function getEmployeesForCostCenterAssignment(req, res) {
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
        "CALL `get_employees_for_cost_center_assignment`(?)",
        [req.params.location_ids],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: 'API call failed' });
            setErrorLogs(apiType, "get_employees_for_cost_center_assignment", "GET", req.params, err.sqlMessage, null, companyName);

          } else {
            if (result && result[0] && result[0].length > 0) {
              res.send({ status: true, data: result[0], message: 'Data fetched successfully.' });
            } else {
              res.status(200).send({ status: false, message: 'No data found' });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    setErrorLogs(apiType, "get_employees_for_cost_center_assignment", "GET", req.params, e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function setEmployeeCostCenterMapping(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [
      value.mapping_data,
      value.created_by_value,
    ];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'set_employee_cost_center_mapping(?,?)',
      parameters,
      procedureName: 'set_employee_cost_center_mapping',
      methodType: 'POST',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "set_employee_cost_center_mapping", "POST", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getEmployeeCostCenterDetails(req, res) {
  try {
    const companyName = req.params.companyName;
    const value = req.params;
    const parameters = [];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_employee_cost_center_details()',
      parameters,
      procedureName: 'get_employee_cost_center_details',
      methodType: 'GET',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "get_employee_cost_center_details", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getDeductionandReimbursementStatus(req, res) {
  try {
    const companyName = req.params.companyName;


    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: "get_ded_and_reim_status()",
      parameters: [],
      procedureName: "get_ded_and_reim_status",
      methodType: "POST",
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0][0] });
    } else {
      res
        .status(200)
        .send({ status: false, message: "No response from procedure" });
    }
  } catch (e) {

    return res
      .status(500)
      .send({ status: false, message: e.message || "Catch error" });
  }
}
async function getSelectedEmployeesLeaveBalanceReport(req,res){
    let jsn = JSON.parse(req.params.data);
    let companyName = jsn.companyName||'';
    try {
        let params = {
            manager_employee_id:jsn.manager_employee_id,
            location_id:jsn.location_id,
            employee_id:jsn.employee_id,
        }

        let results = await common.execProcedureOnDb('get_leave_balance_report_selected',params,companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
                if(results.result[0] && results.result[0].resultmsg)
                    res.send({ status: false,message:results.result.resultmsg });
                else {
                    if(results.result[0] && results.result.length){
                        for(let i=0;i< results.result.length;i++){
                            results.result[i].data = await connection.JsonStringToObject(results.result[i].data);
                        }
                    }
                    res.send({ data: results.result,status: true });
                } 
        }        
    }
    catch(e){
        await common.setErrorLogs(apiType,'getSelectedEmployeesLeaveBalanceReport','get',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
    }
  }


/**Special ALlowance API's */

/**set Special Allowance */
async function setSpecialAllowance(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [
      value.id_value,
      value.allowance_name_value,
      value.ibld_value,
      value.statu_value,
      value.status_value,
      value.created_by_value,
    ];
    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'set_special_allowance(?,?,?,?,?,?)',
      parameters,
      procedureName: 'set_special_allowance',
      methodType: 'POST',
      apiType
    });
  // console.log("test Data",result)

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
 console.log("e",e)
    setErrorLogs(apiType, "set_special_allowance", "POST", req.body, e.message, null, req.body.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getSpecialAllowances(req, res) {
  try {
    const companyName = req.params.companyName;
    const value = req.params;
    const parameters = [];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_special_allowances()',
      parameters,
      procedureName: 'get_special_allowances',
      methodType: 'GET',
      apiType
    });
   console.log("result",result)
    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "get_special_allowances", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function setEmployeeAlloanceMapping(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [
      value.mapping_data,
      new Date().toISOString().split('T')[0],
      value.created_by_value,
    ];
    // console.log("test",parameters)
    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'set_employee_allowance_mapping(?,?,?)',
      parameters,
      procedureName: 'set_employee_allowance_mapping',
      methodType: 'POST',
      apiType
    });
   //  console.log("set_employee_allowance_mapping",result)

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {

    setErrorLogs(apiType, "set_employee_allowance_mapping", "POST", req.body, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

async function getEmployeeSpecialAllowanceDetails(req, res) {
  try {
    const companyName = req.params.companyName;     
    let allowance_id = req.params.allowance_id !== "null" ? Number(req.params.allowance_id) : null;
    let location_id = req.params.location_id !== "null" ? Number(req.params.location_id) : null;
    const parameters = [
      allowance_id,
      location_id
    ];
   // console.log("parameters",parameters)
    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_employee_special_allowance_details(?,?)',
      parameters,
      procedureName: 'get_employee_special_allowance_details',
      methodType: 'GET',
      apiType
    });
    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    setErrorLogs(apiType, "get_employee_special_allowance_details", "GET", req.params, e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

/**Approval Salary - Assign Paygroup */
/**getGrossSalaryIntermediary */
async function getGrossSalaryIntermediary(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [
      value.id_value,
      value.emp_id,
      value.paygroup_id,
      value.status_value,
    ];
    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_gross_salary_intermediary(?,?,?,?)',
      parameters,
      procedureName: 'get_gross_salary_intermediary',
      methodType: 'POST',
      apiType
    });
  // console.log("test Data",result)

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
 console.log("e",e)
    setErrorLogs(apiType, "get_gross_salary_intermediary", "POST", req.body, e.message, null, req.body.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}
/**set Special Allowance */
async function setGrossSalary(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [
      value.id_value,
      value.empid,
      value.paygroupid,
      value.grosssalary,
      JSON.stringify(req.body.data),
      value.esi_applicable_value,
      value.submitted_by_value,
      value.status_value,
      value.reason
    ];
    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'set_gross_salary(?,?,?,?,?,?,?,?,?)',
      parameters,
      procedureName: 'set_gross_salary',
      methodType: 'POST',
      apiType
    });
 //  console.log("test Data",result)

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
 console.log("e",e)
    setErrorLogs(apiType, "set_gross_salary", "POST", req.body, e.message, null, req.body.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}

/** */
async function setPayrllBulkuploadExcelData(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const emplist = req.body.emplist;
    // Required fields
    const requiredFields = [
      'Spryple_ID',
      'Employee_Name',
      // 'Department',
      // 'Designation',
      // 'Aadhar_Number',
      // 'Branch_Name',
      // 'Pay_group'

    ];

    // Collect validation errors
    const validationErrors = [];

    emplist.forEach((emp, index) => {
      requiredFields.forEach(field => {
        if (
          emp[field] === undefined ||
          emp[field] === null ||
          String(emp[field]).trim() === ''
        ) {
          validationErrors.push(
            `Row ${index + 1}: ${field} is required`
          );
        }
      });
    });

    // If validation fails, stop here
    if (validationErrors.length > 0) {

      res.send({  status: false,
        success_statusCode:400,
        message: 'Validation failed Please Check and Upload Data',
        errors: validationErrors });
    }
    else{

        const parameters = [Number(req.body.month),Number(req.body.year),JSON.stringify({"emplist":req.body.emplist}), req.body.financialYear, Number(req.body.createdby)];
        const { success, result } = await executeProcedure({
          req,
          res,
          companyName,
          procedure: 'set_bulk_upload_emp_details(?,?,?,?,?)',
          parameters,
          procedureName: 'set_bulk_upload_emp_details',
          methodType: 'POST',
          apiType
        });
      //  console.log("success",success);
      //  console.log("result",result);
     //   console.log("result[0]",result[0])

        if (success && result && result[0].length > 0) {
          res.send({ status: true,success_statusCode:201, data: result[0] });
        } else if (success) {
          res.status(200).send({ status: false,success_statusCode:201, message: no_response });
        }
  }
  } catch (e) {
    setErrorLogs(apiType, "set_bulk_upload_emp_details", "POST", JSON.stringify(req.body), e.message, null, req.params.companyName);
    return res.status(500).send({ status: false,success_statusCode:500, message: catch_error });
  }

}
async function getPayDaysDetails(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;

    const parameters = [
      value.empids_json,          
      value.year_value,
      value.month_value,
      value.financial_year_value
    ];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'get_pay_days_details(?,?,?,?)',
      parameters,
      procedureName: 'get_pay_days_details',
      methodType: 'POST',
      apiType
    });

    // console.log("Pay Days Data", result);

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }

  } catch (e) {
    console.log("e", e);

    setErrorLogs(
      apiType,
      "get_pay_days_details",
      "POST",
      req.body,
      e.message,
      null,
      req.body.companyName
    );

    return res.status(500).send({ status: false, message: catch_error });
  }
}
async function setEmployeeExtraAmounts(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;

    const parameters = [
      value.employee_id_value,
      value.year_id_value,
      value.month_id_value,
      value.op_value,
      value.op_comments_value,
      value.od_value,
      value.od_comments_value,
      value.financial_year_value,
      value.created_by_value
    ];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'set_employee_extra_amounts(?,?,?,?,?,?,?,?,?)',
      parameters,
      procedureName: 'set_employee_extra_amounts',
      methodType: 'POST',
      apiType
    });

    // console.log("Save Extra Amounts Result", result);

    if (success && result && result[0].length > 0) {
      res.send({
        status: result[0][0].statuscode === 0,
        message: result[0][0].message
      });
    } else if (success) {
      res.status(200).send({
        status: false,
        message: no_response
      });
    }

  } catch (e) {
    console.log("Error:", e);

    setErrorLogs(
      apiType,
      "set_employee_extra_amounts",
      "POST",
      req.body,
      e.message,
      null,
      req.body.companyName
    );

    return res.status(500).send({
      status: false,
      message: catch_error
    });
  }
}