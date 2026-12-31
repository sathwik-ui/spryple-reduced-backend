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
var payroll = require("../payroll-server");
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

/**employeeprofessionaltax */
router.get("/employeeprofessionaltax/:companyName", verifyJWTToken, function (req, res) {
  payroll.employeeprofessionaltax(req, res);
});
/**employerprofessionaltax */
router.get("/employerprofessionaltax/:companyName", verifyJWTToken, function (req, res) {
  payroll.employerprofessionaltax(req, res);
});
/**getesidetails */
router.get("/getesidetails/:companyName", verifyJWTToken, function (req, res) {
  payroll.getesidetails(req, res);
});


/**getpayrollsections */
router.post("/getpayrollsections/:companyName", verifyJWTToken, function (req, res) {
  payroll.getpayrollsections(req, res);
});
/**getearningsalarycomponent */
router.post("/getearningsalarycomponent/:id/:companyName", verifyJWTToken, function (req, res) {
  payroll.getearningsalarycomponent(req, res);
});
/**getdeductionsalarycomponent */
router.post("/getdeductionsalarycomponent/:id/:companyName", verifyJWTToken, function (req, res) {
  payroll.getdeductionsalarycomponent(req, res);
});

/**getpayrollincomegroups*/
router.get("/getpayrollincomegroups/:companyName", verifyJWTToken, function (req, res) {
  payroll.getpayrollincomegroups(req, res);
});
/**getsalarycomponentsforpaygroup */
router.post("/getsalarycomponentsforpaygroup", verifyJWTToken, function (req, res) {
  payroll.getsalarycomponentsforpaygroup(req, res);
});
/**setincomegroup */
router.post("/setincomegroup", verifyJWTToken, function (req, res) {
  payroll.setincomegroup(req, res);
});

/**getErrorMessages */
router.get("/getErrorMessages/:errorCode/:page/:size/:companyName", verifyJWTToken, function (req, res) {
  payroll.getErrorMessages(req, res);
}
);
/**setErrorMessages */
router.post("/setErrorMessages/:companyName", verifyJWTToken, function (req, res) {
  payroll.setErrorMessages(req, res);
}
);
/**getEmployeeDurationsForSalaryDisplay */
router.get("/getEmployeeDurationsForSalaryDisplay/:id/:companyName", verifyJWTToken, function (req, res) {
  payroll.getEmployeeDurationsForSalaryDisplay(req, res);
}
);


/**getEmployee ctc Durations For Salary Display */
router.get("/getEmployeeCtcDurations/:id/:companyName", verifyJWTToken, function (req, res) {
  payroll.getEmployeeCtcDurations(req, res);
}
);
/** getCtcDetails*/
router.get("/getctcDetails/:eid/:ctcid/:companyName", verifyJWTToken, function (req, res) {
  payroll.getCtcDetails(req, res);
}
);
/**getEmployeeInvestments */
router.get("/getEmployeeInvestments/:empid/:companyName", verifyJWTToken, function (req, res) {
  payroll.getEmployeeInvestments(req, res);
}
);

/**deleteEmployeeInvestments */
router.post("/deleteEmployeeInvestments/", verifyJWTToken, function (req, res) {
  payroll.deleteEmployeeInvestments(req, res);
}
);
/**setEmployeeInvestments */
router.post("/setEmployeeInvestments", verifyJWTToken, function (req, res) {
  payroll.setEmployeeInvestments(req, res);
});
/**getComponentEditableConfigurations */
router.get("/getComponentEditableConfigurations/:empid/:companyName", verifyJWTToken, function (req, res) {
  payroll.getComponentEditableConfigurations(req, res);
}
);


/**configurePayGroupComponent */
router.post("/configurePayGroupComponent", verifyJWTToken, function (req, res) {
  payroll.configurePayGroupComponent(req, res);
}
);
/**getPayGroupComponentValues*/
router.get("/getPayGroupComponentValues/:id/:companyName", verifyJWTToken, function (req, res) {
  payroll.getPayGroupComponentValues(req, res);
}
);
/** editPayGroupComponent*/
router.post("/editPayGroupComponent", verifyJWTToken, function (req, res) {
  payroll.editPayGroupComponent(req, res);
});

/**getEmployeesListForInvestmentsApproval*/
router.get("/getEmployeesListForInvestmentsApproval/:companyName", verifyJWTToken, function (req, res) {
  payroll.getEmployeesListForInvestmentsApproval(req, res);
}
);
/**getEmployerEpfContributionOptions */
router.get("/getEmployerEpfContributionOptions/:companyName", verifyJWTToken, function (req, res) {
  payroll.getEmployerEpfContributionOptions(req, res);
}
);
/**getEmployeeEpfContributionOptions */
router.get("/getEmployeeEpfContributionOptions/:companyName", verifyJWTToken, function (req, res) {
  payroll.getEmployeeEpfContributionOptions(req, res);
}
);

/**setCompanyEpfValues */
router.post("/setCompanyEpfValues", verifyJWTToken, function (req, res) {
  payroll.setCompanyEpfValues(req, res);
});
/**getStatutoryMaxPfWageForEmployerContribution */
router.get("/getStatutoryMaxPfWageForEmployerContribution/:companyName", verifyJWTToken, function (req, res) {
  payroll.getStatutoryMaxPfWageForEmployerContribution(req, res);
}
);
/**getCompanyPaySchedule */
router.get("/getCompanyPaySchedule/:companyName", verifyJWTToken, function (req, res) {
  payroll.getCompanyPaySchedule(req, res);
}
);
/**setCompanyPaySchedule */
router.post("/setCompanyPaySchedule", verifyJWTToken, function (req, res) {
  payroll.setCompanyPaySchedule(req, res);
});

/**updateMonthlySalary */
router.post("/updateMonthlySalary", verifyJWTToken, function (req, res) {
  payroll.updateMonthlySalary(req, res);
});
/**getFinancialYears */
router.get("/getFinancialYears/:companyName", verifyJWTToken, function (req, res) {
  payroll.getFinancialYears(req, res);
}
);
/**MonthYear */
router.get("/MonthYear/:fyear/:companyName", verifyJWTToken, function (req, res) {
  payroll.MonthYear(req, res);
}
);


/**getEpfDetails */
router.get("/getEpfDetails/:companyName", verifyJWTToken, function (req, res) {
  payroll.getEpfDetails(req, res);
});
/**getEmployeeListForSalaryProcessing */
router.get("/getEmployeeListForSalaryProcessing/:year/:month/:location_id/:dept_id/:section_id/:companyName", verifyJWTToken, function (req, res) {
  payroll.getEmployeeListForSalaryProcessing(req, res);
}
);
/**getEmployeesForAssignPaygroup */
router.get("/getEmployeesForAssignPaygroup/:location_id/:companyName", verifyJWTToken, function (req, res) {
  payroll.getEmployeesForAssignPaygroup(req, res);
}
);

/**getPayGroupsForCtc */
router.get("/getPayGroupsForCtc/:amount/:companyName", verifyJWTToken, function (req, res) {
  payroll.getPayGroupsForCtc(req, res);
}
);
/**getPayGroupsForCtcReassign*/
router.post("/getPayGroupsForreassignCtc", verifyJWTToken, function (req, res) {
  payroll.getPayGroupsForCtcReassign(req, res);
}
);

/**getActiveComponentsValuesForPayGroup */
router.get("/getActiveComponentsValuesForPayGroup/:id/:companyName", verifyJWTToken, function (req, res) {
  payroll.getActiveComponentsValuesForPayGroup(req, res);
}
);
/**assignPayGroup */
router.post("/assignPayGroup", verifyJWTToken, function (req, res) {
  payroll.assignPayGroup(req, res);
});



/**getComponentWiseValuesForPayGroupAssignment */
router.get("/getComponentWiseValuesForPayGroupAssignment/:ctc/:pgid/:companyName", verifyJWTToken, function (req, res) {
  payroll.getComponentWiseValuesForPayGroupAssignment(req, res);
}
);
/**getEmployeePaySlips */
router.get("/getEmployeePaySlips/:fyear/:empid/:companyName", verifyJWTToken, function (req, res) {
  payroll.getEmployeePaySlips(req, res);
}
);
/** getEmployeePayslipDetails*/
router.get("/getEmployeePayslipDetails/:id/:empid/:companyName", verifyJWTToken, function (req, res) {
  payroll.getEmployeePayslipDetails(req, res);
}
);


/**getEmployeeEpfDetails */
router.get("/getEmployeeEpfDetails/:id/:companyName", verifyJWTToken, function (req, res) {
  payroll.getEmployeeEpfDetails(req, res);
}
);
/**getMonthlyPayrollData */
router.get("/getMonthlyPayrollData/:month/:year/:deptid/:companyName", verifyJWTToken, function (req, res) {
  payroll.getMonthlyPayrollData(req, res);
}
);
/** getMonthlyPayrollDataForGraph*/
router.get("/getMonthlyPayrollDataForGraph/:month/:year/:companyName", verifyJWTToken, function (req, res) {
  payroll.getMonthlyPayrollDataForGraph(req, res);
}
);


/**getComponentConfiguredValuesForPayGroup */
router.get("/getComponentConfiguredValuesForPayGroup/:pgmid/:flat/:companyName", verifyJWTToken, function (req, res) {
  payroll.getComponentConfiguredValuesForPayGroup(req, res);
}
);
/**get_epf_values_for_challan */
router.post("/getEpfValuesForChallan", verifyJWTToken, function (req, res) {
  payroll.getEpfValuesForChallan(req, res);
});
/**get_esi_values_for_challan */
router.post("/getESIValuesForChallan", verifyJWTToken, function (req, res) {
  payroll.getESIValuesForChallan(req, res);
});
/**getEmployeeEpfDetails */
router.get("/getEmployeeEsiDetails/:id/:companyName", verifyJWTToken, function (req, res) {
  payroll.getEmployeeEsiDetails(req, res);
}
);


/**getProfessionalTaxValuesForChallan */
router.post("/getProfessionalTaxValuesForChallan", verifyJWTToken, function (req, res) {
  payroll.getProfessionalTaxValuesForChallan(req, res);
}
);
/**monthlyPayrollReportChallan */
router.post("/monthlyPayrollReportChallan", verifyJWTToken, function (req, res) {
  payroll.monthlyPayrollReportChallan(req, res);
}
);
/**get_states_for_professional_tax */
router.post("/getStatesForProfessionalTax", verifyJWTToken, function (req, res) {
  payroll.getStatesForProfessionalTax(req, res);
}
);

/**otherAllowancePopup */
router.get("/otherAllowancePopup/:pgid/:companyName", verifyJWTToken, function (req, res) {
  payroll.otherAllowancePopup(req, res);
});
/**getStateForEsi */
router.get("/getStateForEsi/:companyName", verifyJWTToken, function (req, res) {
  payroll.getStateForEsi(req, res);
}
);
/**set_esi_for_state */
router.post("/setEsiForState", verifyJWTToken, function (req, res) {
  payroll.setEsiForState(req, res);
});

// set_company_esi_values
router.post("/setCompanyEsiValues", verifyJWTToken, function (req, res) {
  payroll.setCompanyEsiValues(req, res);
});

/** api/getCompanyEsiValues/*/
router.get("/getCompanyEsiValues/:companyName", verifyJWTToken, function (req, res) {
  payroll.getCompanyEsiValues(req, res);
}
);
/**get_esi_employer_contribution */
router.get("/getEsiEmployerContribution/:companyName", verifyJWTToken, function (req, res) {
  payroll.getEsiEmployerContribution(req, res);
}
);
/**validate_epf_challan_download */
router.post("/validateEpfChallanDownload", verifyJWTToken, function (req, res) {
  payroll.validateEpfChallanDownload(req, res);
});


/**validate_salary_challan_download */
router.post("/validateSalaryChallanDownload", verifyJWTToken, function (req, res) {
  payroll.validateSalaryChallanDownload(req, res);
});
/**validate_esi_challan_download */

router.post("/validateEsiChallanDownload", verifyJWTToken, function (req, res) {
  payroll.validateEsiChallanDownload(req, res);
});
/**get_salary_processed_employee_list */
router.post("/getSalaryProcessedEmployeeList", verifyJWTToken, function (req, res) {
  payroll.getSalaryProcessedEmployeeList(req, res);
});

/**Re Assign Paygroup */

/**get_employees_for_change_pay_group*/
router.get("/getEmployeesForChangePayGroup/:companyName", verifyJWTToken, function (req, res) {
  payroll.getEmployeesForChangePayGroup(req, res);
});

/**validate_ctc_with_pay_group_limit */
router.post("/validateCtcWithPayGroupLimit", verifyJWTToken, function (req, res) {
  payroll.validateCtcWithPayGroupLimit(req, res);
});


/**modify_ctc_of_an_employee */
router.post("/modifyCtcOfAnEmployee", verifyJWTToken, function (req, res) {
  payroll.modifyCtcOfAnEmployee(req, res);
});

/** getEmployeeDetailsByPaygroup */

router.post("/getEmployeeDetailsByPaygroup", verifyJWTToken, function (req, res) {
  payroll.getEmployeeDetailsByPaygroup(req, res);
});

/**validateSalaryProcessingDate */
router.get("/validateSalaryProcessingDate/:year/:month/:companyName", verifyJWTToken, function (req, res) {
  payroll.validateSalaryProcessingDate(req, res);
}
);


/**get ManagersForBranches*/
router.post("/getManagersForBranches", verifyJWTToken, function (req, res) {
  payroll.getManagersForBranches(req, res);
});

/**get EmployeesForManagers*/
router.post("/getEmployeesForManagers", verifyJWTToken, function (req, res) {
  payroll.getEmployeesForManagers(req, res);
});

router.post("/getGrossSalaryDetails", verifyJWTToken, function (req, res) {
  payroll.getGrossSalaryDetails(req, res);
});

/**set_employee_advance_salary_request_details */
router.post("/setEmployeeAdvanceSalaryRequestDetails", verifyJWTToken, function (req, res) {
  payroll.setEmployeeAdvanceSalaryRequestDetails(req, res);
}
);

/**set_employee_advance_salary_approval_by_manager */
router.post("/setEmployeeAdvanceSalaryApprovalByManager", verifyJWTToken, function (req, res) {
  payroll.setEmployeeAdvanceSalaryApprovalByManager(req, res);
}
);
/**get_employee_advance_salary_requests */
router.post("/getEmployeeAdvanceSalaryRequests", verifyJWTToken, function (req, res) {
  payroll.getEmployeeAdvanceSalaryRequests(req, res);
}
);


/**get_adv_salary_values_for_employee */
router.post("/getAdvSalaryValuesForEmployee", verifyJWTToken, function (req, res) {
  payroll.getAdvSalaryValuesForEmployee(req, res);
}
);

/**validate_advance_salary_status */
router.post("/validateAdvanceSalaryStatus", verifyJWTToken, function (req, res) {
  payroll.validateAdvanceSalaryStatus(req, res);
}
);
/**get_employee_advance_salary_details */
router.post("/getEmployeeAdvanceSalaryDetails", verifyJWTToken, function (req, res) {
  payroll.getEmployeeAdvanceSalaryDetails(req, res);
}
);


/**set_other_deduction */
router.post("/setOtherDeduction", verifyJWTToken, function (req, res) {
  payroll.setOtherDeduction(req, res);
});
/**get_other_deductions */
router.post("/getOtherDeductions", verifyJWTToken, function (req, res) {
  payroll.getOtherDeductions(req, res);
});

/**set_other_deduction_pay_group_mapping */
router.post("/setOtherDeductionPayGroupMapping", verifyJWTToken, function (req, res) {
  payroll.setOtherDeductionPayGroupMapping(req, res);
});

/**get_active_pay_groups */
router.get("/getActivePayGroupsData/:companyName", verifyJWTToken, function (req, res) {
  payroll.getActivePayGroupsData(req, res);
});


/**get_active_other_deductions */
router.get("/getActiveOtherDeductions/:companyName", verifyJWTToken, function (req, res) {
  payroll.getActiveOtherDeductions(req, res);
});

/**get_other_deduction_pay_group_mapping_details */
router.get("/getOtherDeductionPayGroupMappingDetails/:companyName", verifyJWTToken, function (req, res) {
  payroll.getOtherDeductionPayGroupMappingDetails(req, res);
}
);
/**get_professional_tax_detail_report */
router.post("/getProfessionalTaxDetailReport", verifyJWTToken, function (req, res) {
  payroll.getProfessionalTaxDetailReport(req, res);
});
/**get_component_wise_salary_details */
router.post("/getComponentWiseSalaryDetails", verifyJWTToken, function (req, res) {
  payroll.getComponentWiseSalaryDetails(req, res);
}
);


/**set_bank_accounts_master */
router.post("/setBankAccountsMaster", verifyJWTToken, function (req, res) {
  payroll.setBankAccountsMaster(req, res);
});
/**get_bank_accounts */
router.post("/getBankAccounts", verifyJWTToken, function (req, res) {
  payroll.getBankAccounts(req, res);
});

/** * get Leave Balance Report for manager */
router.get("/getLeaveBalanceReport/:companyName", verifyJWTToken, function (req, res) {
  payroll.getLeaveBalanceReport(req, res);
}
);

/*Get bank account details by id*/
router.get("/getBankDetailsById/:bankId/:companyName", verifyJWTToken, function (req, res) {
  payroll.getBankDetailsById(req, res);
});

/*** get Payroll Bank Payments Mapping */
router.post("/getPayrollBankPaymentsMapping", verifyJWTToken, function (req, res) {
  payroll.getPayrollBankPaymentsMapping(req, res);
}
);


router.post("/getEmployeeSalariesByPayGroups/", verifyJWTToken, function (req, res) {
  payroll.getEmployeeSalariesByPayGroups(req, res);
}
);

router.post("/setPayrollBankPaymentsMapping/", verifyJWTToken, function (req, res) {
  payroll.setPayrollBankPaymentsMapping(req, res);
}
);

/*** get Payroll Bank Payments Mapping Search */
router.post("/getPayrollBankPaymentsMappingSearch", verifyJWTToken, function (req, res) {
  payroll.getPayrollBankPaymentsMappingSearch(req, res);
}
);


/**getOvertimeCompanySetting */
router.get("/getOvertimeCompanySetting/:companyName", verifyJWTToken, function (req, res) {
  payroll.getOvertimeCompanySetting(req, res);
}
);


/**getPayrollClientOtSlabs */
router.get("/getPayrollClientOtSlabs/:companyName", verifyJWTToken, function (req, res) {
  payroll.getPayrollClientOtSlabs(req, res);
}
);
/**setPayrollClientOtSlabs */
router.post("/setPayrollClientOtSlabs", verifyJWTToken, function (req, res) {
  payroll.setPayrollClientOtSlabs(req, res);
});

/**getStateId */
router.get("/getStateId/:companyName", verifyJWTToken, function (req, res) {
  payroll.getStateId(req, res);
});


/**get payroll Rule Values */
router.get("/getPayrollPolicies/:companyName", verifyJWTToken, function (req, res) {
  payroll.getPayrollPolicies(req, res);
}
);

/**set payroll Rule Values */
router.post("/setPayrollRuleValues", verifyJWTToken, function (req, res) {
  payroll.setPayrollRuleValues(req, res);
});

// getLeaveBalanceReportForReportsuser getLeaveBalanceReport

router.post("/getLeaveBalanceReportForReportsuser", verifyJWTToken, function (req, res) {
  payroll.getLeaveBalanceReportForReportsuser(req, res);
}
);

// getEpfValuesForChallanForReportuser

router.post("/getEpfValuesForChallanForReportuser", verifyJWTToken, function (req, res) {
  payroll.getEpfValuesForChallanForReportuser(req, res);
}
);

/**getEsiValuesForChallanForReportsuser */
router.post("/getEsiValuesForChallanForReportsuser", verifyJWTToken, function (req, res) {
  payroll.getEsiValuesForChallanForReportsuser(req, res);
}
);

// getProfessionalTaxDetailReportForReportsuser
router.post("/getProfessionalTaxDetailReportForReportsuser", verifyJWTToken, function (req, res) {
  payroll.getProfessionalTaxDetailReportForReportsuser(req, res);
}
);

//get_professional_tax_values_for_challan_for_reportsuser

router.post("/getProfessionalTaxValuesForChallanForReportsuser", verifyJWTToken, function (req, res) {
  payroll.getProfessionalTaxValuesForChallanForReportsuser(req, res);
}
);


// getComponentWisePayrollReportsForReportuser
router.post("/getComponentWisePayrollReportsForReportuser", verifyJWTToken, function (req, res) {
  payroll.getComponentWisePayrollReportsForReportuser(req, res);
}
);

// getIncomeTaxSections

router.post("/getIncomeTaxSections", verifyJWTToken, function (req, res) {
  payroll.getIncomeTaxSections(req, res);
});


// getEmployeeTaxSavings
router.post("/getEmployeeTaxSavings", verifyJWTToken, function (req, res) {
  payroll.getEmployeeTaxSavings(req, res);
});

// getIncomeTaxCategory
router.get("/getIncomeTaxCategory/:companyName", verifyJWTToken, function (req, res) {
  payroll.getIncomeTaxCategory(req, res);
}
);


// getEmployeeSectionWiseSavings
router.post("/getEmployeeSectionWiseSavings", verifyJWTToken, function (req, res) {
  payroll.getEmployeeSectionWiseSavings(req, res);
}
);

// set Payroll Employee Tax Savings
router.post("/setPayrollEmployeeTaxSavings", verifyJWTToken, function (req, res) {
  payroll.setPayrollEmployeeTaxSavings(req, res);
}
);


// getAdvanceSalaryReport
router.post("/getAdvanceSalaryReport", verifyJWTToken, function (req, res) {
  payroll.getAdvanceSalaryReport(req, res);
});

/** employee wise advance salary report for admin */
router.post("/getEmployeeWiseAdvanceSalaryReportAdmin", verifyJWTToken, function (req, res) {
  payroll.getEmployeeWiseAdvanceSalaryReportAdmin(req, res);
}
);


router.get("/getPayableDaysConfiguration/:companyName", verifyJWTToken, function (req, res) {
  payroll.getPayableDaysConfiguration(req, res);
});

/**get payable days report pdf */
router.post("/getPayableDaysReport", verifyJWTToken, function (req, res) {
  payroll.getPayableDaysReport(req, res);
});

router.get("/getVariablePaySchedule/:companyName", verifyJWTToken, function (req, res) {
  payroll.getVariablePaySchedule(req, res);
});

router.post("/setEmpTdsMonthlydeduction", verifyJWTToken, function (req, res) {
  payroll.setEmpTdsMonthlydeduction(req, res);
});


router.post("/getEmployeesForTaxDdeduction", verifyJWTToken, function (req, res) {
  payroll.getEmployeesForTaxDdeduction(req, res);
})

router.post("/getEmployeeTaxDeductionList", verifyJWTToken, function (req, res) {
  payroll.getEmployeeTaxDeductionList(req, res);
})


/** set Variable Pay Configuration **/
router.post("/setVariablePayConfiguration", verifyJWTToken, function (req, res) {
  payroll.setVariablePayConfiguration(req, res);
});

/**get Variable pay Calculation Period */
router.get("/getVariablepayCalculationPeriod/:companyName", verifyJWTToken, function (req, res) {
  payroll.getVariablepayCalculationPeriod(req, res);
});

/**get Variable pay Distribution Period */
router.get("/getVariablepayDistributionPeriod/:scheduleId/:companyName", verifyJWTToken, function (req, res) {
  payroll.getVariablepayDistributionPeriod(req, res);
});

/**get Location Wise Employees For VariablePay Setting */
router.get("/getLocationWiseEmployeesForVariablePaySetting/:scheduleId/:locationId/:companyName", verifyJWTToken, function (req, res) {
  payroll.getLocationWiseEmployeesForVariablePaySetting(req, res);
});



/** set Employee Variable Pay **/
router.post("/setEmployeeVariablePay", verifyJWTToken, function (req, res) {
  payroll.setEmployeeVariablePay(req, res);
});

/** set Employee Variable Pay **/
router.post("/getVariablePayHistory", verifyJWTToken, function (req, res) {
  payroll.getVariablePayHistory(req, res);
});

router.post("/getEmployeesForArrears", verifyJWTToken, function (req, res) {
  payroll.getEmployeesForArrears(req, res);
});

router.get("/getArrearNames/:companyName", verifyJWTToken, function (req, res) {
  payroll.getArrearNames(req, res);
});

router.post("/setEmployeeMonthlyArrears", verifyJWTToken, function (req, res) {
  payroll.setEmployeeMonthlyArrears(req, res);
});

router.post("/getEmployeeArrearDetails", verifyJWTToken, function (req, res) {
  payroll.getEmployeeArrearDetails(req, res);
});

router.post("/updateMonthlySalaryPreview", verifyJWTToken, function (req, res) {
  payroll.updateMonthlySalaryPreview(req, res);
});

router.post("/setEmployeeHourlyPay", verifyJWTToken, function (req, res) {
  payroll.setEmployeeHourlyPay(req, res);
});

router.get("/getHourlyPayEmployeeDetails/:companyName", verifyJWTToken, function (req, res) {
  payroll.getHourlyPayEmployeeDetails(req, res);
});

router.get("/getOptionsForHourlyPayroll/:companyName", verifyJWTToken, function (req, res) {
  payroll.getOptionsForHourlyPayroll(req, res);
});

router.get("/getEmployeesForHourlyPay/:companyName", verifyJWTToken, function (req, res) {
  payroll.getEmployeesForHourlyPay(req, res);
});

router.get("/getEmployeeHealthInsuranceDetails/:companyName", verifyJWTToken, function (req, res) {
  payroll.getEmployeeHealthInsuranceDetails(req, res);
});

router.get("/getEmployeeForHealthInsuranceAddition/:companyName", verifyJWTToken, function (req, res) {
  payroll.getEmployeeForHealthInsuranceAddition(req, res);
});


router.post("/setHealthInsuranceAmounts", verifyJWTToken, function (req, res) {
  payroll.setHealthInsuranceAmounts(req, res);
});

router.post("/deleteEmpFromHealthInsurance", verifyJWTToken, function (req, res) {
  payroll.deleteEmpFromHealthInsurance(req, res);
});

router.get("/isHealthInsuranceEnabled/:companyName", verifyJWTToken, function (req, res) {
  payroll.isHealthInsuranceEnabled(req, res);
});

router.get("/getSalaryStructureOptions/:companyName", verifyJWTToken, function (req, res) {
  payroll.getSalaryStructureOptions(req, res);
});

router.get("/isHourlyPayEnabled/:companyName", verifyJWTToken, function (req, res) {
  payroll.isHourlyPayEnabled(req, res);
});
router.get("/validatePayrollExclusion/:id_value/:companyName", verifyJWTToken, function (req, res) {
  payroll.validatePayrollExclusion(req, res);
});

router.get("/getDeductionsAndReimbursements/:companyName", verifyJWTToken, function (req, res) {
  payroll.getDeductionsAndReimbursements(req, res);
});

/**getDedAndReimForEmployee */
router.get("/getDedAndReimForEmployee/:companyName/:employee_id_value", verifyJWTToken, function (req, res) {
  payroll.getDedAndReimForEmployee(req, res);
});
/** getMonthsForDedAndReimbursements */
router.get("/getMonthsForDedAndReimbursements/:companyName/:employee_id/:edrm_id_value", verifyJWTToken, function (req, res) {
  payroll.getMonthsForDedAndReimbursements(req, res);
});
/** getDedAndReimDetails*/
router.get("/getDedAndReimDetails/:companyName/:employee_id_value/:manager_id_value", verifyJWTToken, function (req, res) {
  payroll.getDedAndReimDetails(req, res);
});
/** getEmployeesForDedAndReimbursements */
router.get("/getEmployeesForDedAndReimbursements/:companyName", verifyJWTToken, function (req, res) {
  payroll.getEmployeesForDedAndReimbursements(req, res);
});
router.post("/setDeductionsAndDisbursements", verifyJWTToken, function (req, res) {
  payroll.setDeductionsAndDisbursements(req, res);
});

router.post("/setEmployeeDeductionsAndReimbursements", verifyJWTToken, function (req, res) {
  payroll.setEmployeeDeductionsAndReimbursements(req, res);
});

router.get("/getDeductionandReimbursementStatus/:companyName", verifyJWTToken,
  function (req, res) {
    payroll.getDeductionandReimbursementStatus(req, res);
  }
);

router.post("/setCostCenter", verifyJWTToken, function (req, res) {
  payroll.setCostCenter(req, res);
});

router.get("/getCostCenters/:companyName", verifyJWTToken, function (req, res) {
  payroll.getCostCenters(req, res);
});

router.get("/getEmployeesForCostCenterAssignment/:location_ids/:companyName", verifyJWTToken, function (req, res) {
  payroll.getEmployeesForCostCenterAssignment(req, res);
});

router.post("/setEmployeeCostCenterMapping", verifyJWTToken, function (req, res) {
  payroll.setEmployeeCostCenterMapping(req, res);
});

router.get("/getEmployeeCostCenterDetails/:companyName", verifyJWTToken, function (req, res) {
  payroll.getEmployeeCostCenterDetails(req, res);
});
router.get("/getSelectedEmployeesLeaveBalanceReport/:data", verifyJWTToken, function (req, res) {
  payroll.getSelectedEmployeesLeaveBalanceReport(req, res);
});

/**Special llowance */
router.post("/setSpecialAllowance", verifyJWTToken, function (req, res) {
  payroll.setSpecialAllowance(req, res);
});


router.get("/getSpecialAllowances/:companyName", verifyJWTToken, function (req, res) {
  payroll.getSpecialAllowances(req, res);
});

router.get("/getEmployeeSpecialAllowanceDetails/:allowance_id/:location_id/:companyName", verifyJWTToken, function (req, res) {
  payroll.getEmployeeSpecialAllowanceDetails(req, res);
});

router.post("/setEmployeeAlloanceMapping", verifyJWTToken, function (req, res) {
  payroll.setEmployeeAlloanceMapping(req, res);
});
router.post("/getGrossSalaryIntermediary", verifyJWTToken, function (req, res) {
  payroll.getGrossSalaryIntermediary(req, res);
});
// set_gross_salary

router.post("/setGrossSalary", verifyJWTToken, function (req, res) {
  payroll.setGrossSalary(req, res);
});

router.post("/setPayrllBulkuploadExcelData", verifyJWTToken, function (req, res) {
  payroll.setPayrllBulkuploadExcelData(req, res);
});
router.post("/getPayDaysDetails", verifyJWTToken, function (req, res) {
  payroll.getPayDaysDetails(req, res);
});
router.post("/setPayDaysDetails", verifyJWTToken, function (req, res) {
  payroll.setEmployeeExtraAmounts(req, res);
});