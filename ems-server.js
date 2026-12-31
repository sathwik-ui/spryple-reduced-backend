var bodyParser = require("body-parser");
var express = require("express");
var fs = require("fs");
var path = require("path");
var fileUpload = require("express-fileupload");
var nodemailer = require("nodemailer");
// const helmet = require('helmet');
const app = new express();
// app.use(helmet());
var connection = require("./config/databaseConnection");
var con_params = connection.get_selected_con();
const moment = require("moment");
var global_url = connection.get_global_url();
const apiType = "EMSAPI";
const AWS = require("aws-sdk");

const aws_keys = connection.get_aws_keys();
const s3 = new AWS.S3(aws_keys);
var cronJobs = require("./cron-jobs");
app.use(bodyParser.json());
app.use(
  bodyParser.urlencoded({
    limit: "5mb",
    extended: true,
  })
);

var common = require("./common-server");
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
var emailComponentData = [];
var companyNameData = [];
var saveSuccess = "Data saved successfully.";
var fetchSuccess = "Data fetched successfully.";
var no_data = "No data found.";
var no_response = "there is no response from api call.";
var procedure_error = "API call failed.";
var catch_error = "Internal server catch error.";
var dbError = "Database Name is missed.";
const { RekognitionClient, ListCollectionsCommand, DeleteCollectionCommand } = require('@aws-sdk/client-rekognition');
const imageUrlCache = new Map();
const CACHE_TTL = 1000 * 60 * 60 * 3;

const Ss3 = new AWS.S3({
  accessKeyId: aws_keys.accessKeyId,
  secretAccessKey: aws_keys.secretAccessKey,
  region: "ap-south-1"
});
module.exports = {
  setProgramsMaster: setProgramsMaster,
  getProgramsMaster: getProgramsMaster,
  setProgramTasks: setProgramTasks,
  getProgramTasks: getProgramTasks,
  setProgramSchedules: setProgramSchedules,
  getProgramSchedules: getProgramSchedules,
  setEmployeeProgramSchedules: setEmployeeProgramSchedules,
  getEmployeeProgramSchedules: getEmployeeProgramSchedules,
  setChecklistsMaster: setChecklistsMaster,
  getChecklistsMaster: getChecklistsMaster,
  setNewHire: setNewHire,
  getNewHireDetails: getNewHireDetails,
  setReasonMaster: setReasonMaster,
  getActiveReasonList: getActiveReasonList,
  getReasonMasterData: getReasonMasterData,
  setTerminationCategory: setTerminationCategory,
  getTerminationCategory: getTerminationCategory,
  setDocumentCategory: setDocumentCategory,
  getDocumentCategory: getDocumentCategory,
  getEmployeesList: getEmployeesList,
  getEmployeesListFromHCM: getEmployeesListFromHCM,
  setPreonboardCandidateInformation: setPreonboardCandidateInformation,
  getEmployeeChecklists: getEmployeeChecklists,
  getCandidateDetails: getCandidateDetails,
  getEmployeesTermination: getEmployeesTermination,
  setEmployeeTermination: setEmployeeTermination,
  setEmployeeResignation: setEmployeeResignation,
  getEmployeesResignation: getEmployeesResignation,
  setCandidateExperience: setCandidateExperience,
  setCandidateEducation: setCandidateEducation,
  getActiveTerminationCategories: getActiveTerminationCategories,
  getEmployeeslistforTermination: getEmployeeslistforTermination,
  getDepartmentEmployeesByDesignation: getDepartmentEmployeesByDesignation,
  setselectEmployeesProgramSchedules: setselectEmployeesProgramSchedules,
  setProgramSchedulemail: setProgramSchedulemail,
  getallEmployeeProgramSchedules: getallEmployeeProgramSchedules,
  getEmployeesForProgramSchedule: getEmployeesForProgramSchedule,

  setEmpPersonalInfo: setEmpPersonalInfo,
  getOnboardingSettings: getOnboardingSettings,
  updateselectEmployeesProgramSchedules: updateselectEmployeesProgramSchedules,
  getEmpPersonalInfo: getEmpPersonalInfo,
  setEmpJobDetails: setEmpJobDetails,
  setEmpEducationDetails: setEmpEducationDetails,
  getEmpEducationDetails: getEmpEducationDetails,
  setEmpEmployement: setEmpEmployement,
  getEmpEmployement: getEmpEmployement,
  getEmpJobDetails: getEmpJobDetails,
  getFileMasterForEMS: getFileMasterForEMS,
  setFileMasterForEMS: setFileMasterForEMS,
  getEmsEmployeeColumnConfigurationValue:
    getEmsEmployeeColumnConfigurationValue,
  setEmsEmployeeColumnConfigurationValues:
    setEmsEmployeeColumnConfigurationValues,
  getFilecategoryMasterForEMS: getFilecategoryMasterForEMS,
  getFilepathsMasterForEMS: getFilepathsMasterForEMS,
  setFilesMasterForEMS: setFilesMasterForEMS,
  setDocumentOrImageForEMS: setDocumentOrImageForEMS,
  getDocumentsForEMS: getDocumentsForEMS,
  getDocumentOrImagesForEMS: getDocumentOrImagesForEMS,
  removeDocumentOrImagesForEMS: removeDocumentOrImagesForEMS,
  deleteFilesMaster: deleteFilesMaster,
  Messages: Messages,
  getUserLoginData: getUserLoginData,
  usersLogin: usersLogin,
  getEmsEmployeeColumnFilterData: getEmsEmployeeColumnFilterData,
  getEmployeesPendingChecklists: getEmployeesPendingChecklists,
  getChecklistsMasterActive: getChecklistsMasterActive,

  getEmsEmployeeDataForReports: getEmsEmployeeDataForReports,
  getOffboardingSettings: getOffboardingSettings,
  setOffboardingSettings: setOffboardingSettings,
  setOnboardingSettings: setOnboardingSettings,
  getActiveAnnouncementsTopics: getActiveAnnouncementsTopics,
  getAnnouncements: getAnnouncements,
  setAnnouncements: setAnnouncements,
  getFilesForApproval: getFilesForApproval,
  documentApproval: documentApproval,
  getEmployeesResignationForHr: getEmployeesResignationForHr,
  setEmployeeChecklists: setEmployeeChecklists,
  getReportingManagerForEmp: getReportingManagerForEmp,
  getHrDetails: getHrDetails,
  getEmpOffboardTerminationChecklists: getEmpOffboardTerminationChecklists,
  getEmpResignationPendingChecklists: getEmpResignationPendingChecklists,
  getnoticeperiods: getnoticeperiods,
  setprogramspasterstatus: setprogramspasterstatus,
  getEmailsByEmpid: getEmailsByEmpid,
  getActiveEmployeeProgramSchedules: getActiveEmployeeProgramSchedules,
  sendEmailToAdminAboutNewHire: sendEmailToAdminAboutNewHire,
  sendEmailToEmployeeAboutLogins: sendEmailToEmployeeAboutLogins,
  sendEmailToChecklistManager: sendEmailToChecklistManager,
  sendEmailToEmployeeAboutChecklistUpdate:
    sendEmailToEmployeeAboutChecklistUpdate,
  checklistFinalUpdateEmailToEmployee: checklistFinalUpdateEmailToEmployee,
  checklistCompleteEmailToEmployee: checklistCompleteEmailToEmployee,
  roleRemoveInformationEmailToEmployee: roleRemoveInformationEmailToEmployee,
  newRoleInformationEmailToEmployee: newRoleInformationEmailToEmployee,
  documentReuploadInformationEmailToHr: documentReuploadInformationEmailToHr,
  documentRejectEmailtoEmployee: documentRejectEmailtoEmployee,
  documentApprovalEmailToEmployee: documentApprovalEmailToEmployee,
  documentApprovalEmailToHR: documentApprovalEmailToHR,
  inductionProgramCancelEmailToEmployee: inductionProgramCancelEmailToEmployee,
  getEmployeeEmailData: getEmployeeEmailData,
  rescheduledInductionProgramEmail: rescheduledInductionProgramEmail,
  getInductionProgramAssignedEmployee: getInductionProgramAssignedEmployee,
  getEmpAnnouncements: getEmpAnnouncements,
  getEmployeesListByDeptId: getEmployeesListByDeptId,
  setInductionConductedby: setInductionConductedby,
  getInductionConductedbyEmployees: getInductionConductedbyEmployees,
  getCondcutedEmployeesByPrgIdAndDeptId: getCondcutedEmployeesByPrgIdAndDeptId,
  getDepartmentsByProgramId: getDepartmentsByProgramId,
  updateInductionConductedbyStatus: updateInductionConductedbyStatus,
  getAttendanceCountsForDate: getAttendanceCountsForDate,
  getEmployeeProgramAlerts: getEmployeeProgramAlerts,
  getDocumentsFiles: getDocumentsFiles,
  validateReportingManager: validateReportingManager,
  setEmployeeExcelData: setEmployeeExcelData,
  preonboardingSetDocumentOrImageForEMS: preonboardingSetDocumentOrImageForEMS,
  updateEmployeeTerminationStatus: updateEmployeeTerminationStatus,
  separtionSetEmployeeChecklists: separtionSetEmployeeChecklists,
  getFinanceManagersList: getFinanceManagersList,
  getHRManagersList: getHRManagersList,
  getDepartmentsForReportingManagers: getDepartmentsForReportingManagers,
  getDesignationDepartmentMappingEnabledFlag:
    getDesignationDepartmentMappingEnabledFlag,
  getTerminationBackdatedDatesValues: getTerminationBackdatedDatesValues,
  getResignedEmployees: getResignedEmployees,
  getTerminationReport: getTerminationReport,
  getEmployeeDetails: getEmployeeDetails,
  getProfileImageData: getProfileImageData,
  getFilesMasterData: getFilesMasterData,
  getSectionsForDepartment: getSectionsForDepartment,
  getEmployeesDetailsBySearch: getEmployeesDetailsBySearch,
  getAllEmployeeTerminations: getAllEmployeeTerminations,
  getAllEmployeeSResignation: getAllEmployeeSResignation,
  getEmployeesForAdvanceSalary: getEmployeesForAdvanceSalary,
  setEmployeeterminationExcelData: setEmployeeterminationExcelData,
  validateAletterDownload: validateAletterDownload,
  getAppointmentLetterData: getAppointmentLetterData,
  getContractLetterData: getContractLetterData,
  getInternLetterData: getInternLetterData,
  setTemplateChanges: setTemplateChanges,
  getTemplateChanges: getTemplateChanges,
  upsertHrTemplate: upsertHrTemplate,
  getTemplateWithVariables: getTemplateWithVariables,
  generateHrLetter: generateHrLetter,
  issueHrLetter: issueHrLetter,
  markLetterSent: markLetterSent,
  cancelLetterRequest: cancelLetterRequest,
  getEmployeeLetters: getEmployeeLetters,
  setDefaultTemplate: setDefaultTemplate,
  getWarningLetterPrefillData: getWarningLetterPrefillData,
  getTerminationLetterData: getTerminationLetterData,
  getRelievingLetterData: getRelievingLetterData,
  getOfferLetterData: getOfferLetterData,
  validateOfferletterDownload: validateOfferletterDownload,
  getContractOfferLetterData: getContractOfferLetterData,
  getInternOfferLetterData: getInternOfferLetterData,
  getHrLetterHistory: getHrLetterHistory,
  getEmployeePaymentDetails: getEmployeePaymentDetails
};



//// set new hire list

async function setNewHire(req, res) {

  let emailData = req?.body ? req.body : null;
  let companyName = req.body.companyName;
  let origin_url = connection.get_global_url();
  let cnd_mail_status = null;
  let offer_mail_status = null;
  origin_url = (req.headers && req.headers.origin) ? req.headers.origin : origin_url;
  // /#/
  // let dbName = await getDatebaseName(companyName);
  // let loginToken = req.body.loginToken;
  try {
    let params = {
      newhiredata: JSON.stringify(req.body)
    }

    let results = await common.execProcedureOnDb('set_new_hire', params, companyName, 'POST');
    if (results.err)
      res.send({ status: false, message: results.err });
    else if (results.result) {
      let candidate_id = (results.result[0] && results.result[0].candidate_id) ? results.result[0].candidate_id : 0;
      if (results.result[0].statuscode == 0) {
        if (req.body.personal_email != ("" || undefined || null)) {
          if (!req.body?.candidate_id) {
            try {
              cnd_mail_status = await sendEmailToEmployeeCandidateDetails(req.body, candidate_id, origin_url);
              console.log(cnd_mail_status);
            }
            catch (cndmail_err) {
              common.setErrorLogs(apiType, 'setNewHire', 'POST', req.body, cndmail_err.message, null, companyName, null);
            }
          }
          // if(req.body.sendOffer){
          //   try{
          //     offer_mail_status = await sendEmailToEmployeeAboutOfferLetter(req.body,candidate_id); 
          //      console.log(offer_mail_status);
          //   }
          //   catch(offr_ltr_mail_error){
          //     common.setErrorLogs(apiType,'setNewHire','POST',req.body, offr_ltr_mail_error.message,null,companyName,null);
          //   }                  
          // } 
        }
        res.send({ status: true, data: { candidate_id: results.result[0].candidate_id, email: null } });
      }
      else if (results.result[0].statuscode == 2) {

        //   // if (req.body.personal_email != ("" || undefined || null) && req.body.sendOffer) {
        //   //   try{
        //   //       offer_mail_status = await sendEmailToEmployeeAboutOfferLetter(req.body,candidate_id); 
        //   //       console.log(offer_mail_status);
        //   //     }
        //   //     catch(offr_ltr_mail_error){
        //   //       common.setErrorLogs(apiType,'setNewHire','POST',req.body, offr_ltr_mail_error.message,null,companyName,null);
        //   //     }   
        //   // }
        if (req.body.personal_email && req.body.personal_email.trim() !== "") {

          try {
            cnd_mail_status = await sendEmailToEmployeeCandidateDetails(req.body, candidate_id, origin_url);

            console.log("Mail Status:", cnd_mail_status);

          } catch (err) {
            console.log(err);
          }
        }
        //      /** if update new hire record */
        res.send({ status: true, data: { candidate_id: results.result[0].candidate_id, email: null }, cnd_mail_status: cnd_mail_status, offer_mail_status: offer_mail_status });
      }
      else if (results.result[0].statuscode == 1) {    /** if email already exist */
        res.send({ status: true, data: { candidate_id: results.result[0].candidate_id, email: results.result[0].email }, cnd_mail_status: cnd_mail_status, offer_mail_status: offer_mail_status });
      }
      else res.send({ data: results.result, status: true });
    }

  }
  catch (e) {
    common.setErrorLogs(apiType, 'setNewHire', 'POST', req.body, e.message, null, companyName, null);
    res.send({ status: false, Message: e.message, cnd_mail_status: cnd_mail_status, offer_mail_status: offer_mail_status });
  }
}

//// set new hire list - old
async function setNewHire_old(req, res) {
  try {
    let emailData = req.body;
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let loginToken = req.body.loginToken;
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
        "CALL `set_new_hire` (?)",
        [JSON.stringify(req.body)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setNewHire");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            /** first time save with email */
            if (result[0][0].statuscode == 0) {
              if (emailData.personal_email != "" || undefined || null) {
                /** offer letter email */
                sendEmailToEmployeeAboutOfferLetter(emailData);

                var transporter = nodemailer.createTransport({
                  host: "smtp-mail.outlook.com", // hostname
                  secureConnection: false, // TLS requires secureConnection to be false
                  port: 587, // port for secure SMTP
                  tls: {
                    ciphers: "SSLv3",
                  },
                  auth: {
                    user: "no-reply@spryple.com",
                    pass: require("./config/secrets")("SMTP_PASSWORD"),
                  },
                });
                var token = Buffer.from(
                  JSON.stringify({
                    companyName: companyName,
                    candidateId: result[0][0].candidate_id,
                    email: emailData.personal_email,
                    date: new Date(),
                    loginToken: loginToken,
                  })
                ).toString("base64");

                var url = global_url + "pre-onboarding/" + token;

                let mname =
                  emailData.middlename != null ? emailData.middlename : " ";
                var name =
                  emailData.firstname + " " + mname + " " + emailData.lastname;
                var html = `<html>
                        <head>
                        <title>Candidate Form</title></head>
                        <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
                        <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
                        <p style="color:black">Dear ${name},</p>
                        <p style="color:black"> We are excited to have you aboard and look forward to working with you. Click on the link below, fill your details, and submit the form ASAP.<b></b></p>
                        <p style="color:black"> Please make it a note that, the below link can be deactivated in 24 Hours.</p>
                        <p style="color:black"> <a href="${url}" >${url} </a></p>   
                        <p style="color:black"> If you experience any issues when accessing the above link, please reach out <b>hr@spryple.com</b>  </p>  
                        <p style="color:black">Thank you!</p>
                        <p style="color:black">Human Resources Team.</p>
                        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
                        </div></body>
                        </html> `;
                var mailOptions = {
                  from: "no-reply@spryple.com",
                  to: emailData.personal_email,
                  subject: "Welcome to Spryple",
                  html: html,
                };
                transporter.sendMail(mailOptions, function (error, info) {
                  if (error) {
                    res.send({ status: false });
                  } else {
                    res.send({
                      status: true,
                      data: { empid: result[0][0].empid, email: null },
                    });
                  }
                });
              } else {
                res.send({
                  status: true,
                  data: { empid: result[0][0].empid, email: null },
                });
              }
            } else if (result[0][0].statuscode == 2) {
              /** if update new hire record */
              res.send({
                status: true,
                data: { empid: result[0][0].empid, email: null },
              });
            } else if (result[0][0].statuscode == 1) {
              /** if email already exist */
              res.send({
                status: true,
                data: { empid: result[0][0].empid, email: result[0][0].email },
              });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setNewHire");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
//// get new hire list
async function getNewHireDetails(req, res) {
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
        "CALL `get_new_hire_details` (?)",
        [JSON.parse(req.params.id)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getNewHireDetails");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getNewHireDetails");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/** setattendanceapprovalstatus
 `set_reason_master`(
  in reason_id int(11),
  in reason varchar(64),
    in reason_status int(11), -- values: 1(Active) , 2(Inactive)
    in actionby int(11)
) */
async function setReasonMaster(req, res) {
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
        "CALL `set_reason_master` (?,?,?,?)",
        [
          req.body.reason_id,
          req.body.reason,
          parseInt(req.body.reason_status),
          req.body.actionby,
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setReasonMaster");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result[0][0].statuscode == 0) {
              res.send({ status: true, message: "", data: result[0][0] });
            } else {
              res.send({ status: false, message: "unable to save" });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setReasonMaster");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**Get Reason Data **/
async function getActiveReasonList(req, res) {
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
        "CALL `get_active_reasons` ()",
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getActiveReasonList");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getActiveReasonList");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**Get reason list
 **@reason_id  parameters
 * **/
async function getReasonMasterData(req, res) {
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
        "CALL `get_reason_master` (?)",
        [null],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getReasonMasterData");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getReasonMasterData");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/** set terminate category
    in termination_id int(11),
    in termination_category varchar(64),
    in termination_status int(11), -- values: 1(Active) , 2(Inactive)
    in actionby int(11)
 **/
async function setTerminationCategory(req, res) {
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
        "CALL `set_termination_category` (?,?,?,?)",
        [
          req.body.termination_id,
          req.body.termination_category,
          parseInt(req.body.termination_status),
          req.body.actionby,
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setTerminationCategory");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            console.log("errorLogArray", errorLogArray);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result[0][0].statuscode == 0) {
              res.send({ status: true, message: "", data: result[0][0] });
            } else {
              res.send({ status: false, message: "unable to save" });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setTerminationCategory");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**Get termination category Data **/

async function getTerminationCategory(req, res) {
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
        "CALL `get_termination_category` (null)",
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getTerminationCategory");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getTerminationCategory");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
/** set document category
     in document_id int(11),
    in document_category varchar(64),
    in document_status int(11), -- values: 1(Active) , 2(Inactive)
    in actionby int(11)
) */
async function setDocumentCategory(req, res) {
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
        "CALL `set_document_category` (?,?,?,?)",
        [
          req.body.document_id,
          req.body.document_category,
          parseInt(req.body.document_status),
          req.body.actionby,
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setDocumentCategory");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result[0][0].statuscode == 0) {
              res.send({ status: true, message: "", data: result[0][0] });
            } else {
              res.send({ status: false, message: "unable to save" });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setDocumentCategory");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
/**Get document category Data **/
async function getDocumentCategory(req, res) {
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
        "CALL `get_document_category` (null)",
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getDocumentCategory");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getDocumentCategory");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

// module.exports = app;

async function setProgramsMaster(req, res) {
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
        "CALL `set_programs_master` (?,?,?,?,?)",
        [
          req.body.pid,
          req.body.programType,
          req.body.pDescription,
          req.body.pStatus,
          req.body.actionby,
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setProgramsMaster");
            errorLogArray.push("post");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result) {
              result[0][0].pid = req.body.pid;
              res.send({ data: result[0] });
            } else {
              res.send({ data: [{ successstate: -1, pid: req.body.pid }] });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setProgramsMaster");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getProgramsMaster(req, res) {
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
        "CALL `get_programs_master` (?)",
        [parseInt(req.params.pId) ? parseInt(req.params.pId) : null],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getProgramsMaster");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getProgramsMaster");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function setProgramTasks(req, res) {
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
        "CALL `set_program_tasks` (?)",
        [req.params.employee_id],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setProgramTasks");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setProgramTasks");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getProgramTasks(req, res) {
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
        "CALL `get_program_tasks` (?)",
        [req.params.employee_id],
        function (err, result, fields) {
          if (result && result.length > 0) {
            res.send({ data: result[0], status: true });
          } else {
            res.send({ status: false });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    console.log("getProgramTasks :", e);
  }
}

async function setProgramSchedules(req, res) {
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
        "CALL `set_program_schedules` (?,?,?,?,?,?,?,?,?,?,?)",
        [
          req.body.scheduleid,
          req.body.programid,
          req.body.department_id,
          //req.body.designation,
          req.body.s_description,
          req.body.s_status,
          req.body.reason,
          req.body.conductedby,
          req.body.scheduledate,
          req.body.starttime,
          req.body.endtime,
          req.body.actionby,
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setProgramSchedules");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result[0][0].successstate == 0) {
              res.send({ status: true, data: result[0][0].successstate });
              if (req.body.s_status == "Rescheduled") {
                rescheduledInductionProgramEmail(req.body);
              } else if (req.body.s_status == "Cancelled") {
                inductionProgramCancelEmailToEmployee(req.body);
              }
            } else if (result && result[0][0].successstate == 1) {
              res.send({ status: true, data: result[0][0].successstate });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setProgramSchedules");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getProgramSchedules(req, res) {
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
        "CALL `get_program_schedules` (?,?)",
        [JSON.parse(req.params.sid), JSON.parse(req.params.pid)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getProgramSchedules");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getProgramSchedules");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function setEmployeeProgramSchedules(req, res) {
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
        "CALL `set_employee_program_schedules` (?,?,?,?,?)",
        [
          req.body.esId,
          req.body.scheduleId,
          req.body.employeeid,
          req.body.status,
          req.body.actionby,
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setEmployeeProgramSchedules");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setEmployeeProgramSchedules");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
async function getEmployeeProgramSchedules(req, res) {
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
        "CALL `get_employee_program_schedules` (?,?)",
        [JSON.parse(req.params.eid), JSON.parse(req.params.sid)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getEmployeeProgramSchedules");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
              let data;
              data = result[0];
              scheduleEmpList = data.map((e) => {
                return e.officeemail;
              });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getEmployeeProgramSchedules");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
/** set Checklists Master */
async function setChecklistsMaster(req, res) {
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
        "CALL `set_checklists_master` (?,?)",
        [JSON.stringify(req.body), req.body.actionby],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setChecklistsMaster");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs = errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (
              result[0][0].successstate == 0 &&
              JSON.parse(result[0][0].failed_descriptions).length == 0
            ) {
              res.send({
                status: true,
                data: JSON.parse(result[0][0].failed_descriptions),
              });
            } else if (
              result[0][0].successstate == 0 &&
              JSON.parse(result[0][0].failed_descriptions).length > 0
            ) {
              res.send({
                status: true,
                data: JSON.parse(result[0][0].failed_descriptions),
              });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setChecklistsMaster");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
//** */
async function getChecklistsMasterActive(req, res) {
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
        "CALL `get_checklists_master` (?,?,?,?)",
        [
          null,
          JSON.parse(req.params.deptId),
          req.params.category,
          req.params.status,
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getChecklistsMasterActive");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getChecklistsMasterActive");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

//** */

async function getChecklistsMaster(req, res) {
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
        "CALL `get_checklists_master` (?,?,?,?)",
        [null, JSON.parse(req.params.deptId), req.params.category, null],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getChecklistsMaster");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getChecklistsMaster");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

function getImageUrl(id, cname) {
  const cName = 'spryplelite' + cname.toLowerCase()
  return Ss3.getSignedUrl("getObject", {
    Bucket: cName,
    Key: id.toString(),   // because stored as empId only (no extension)
    Expires: 3600
  });
}





function getCachedImageUrl(empId, company) {
  const key = company + "_" + empId;
  const cached = imageUrlCache.get(key);

  if (cached && cached.expires > Date.now()) {
    return cached.url;
  }

  const bucket = "spryplelite" + company.toLowerCase();
  const url = Ss3.getSignedUrl("getObject", {
    Bucket: bucket,
    Key: empId.toString(),
    Expires: 3600
  });

  imageUrlCache.set(key, { url, expires: Date.now() + CACHE_TTL });
  return url;
}

async function getEmployeesListFromHCM(req, res) {
  try {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);

    if (!dbName) return res.send({ status: false, Message: "Database Name is missed" });

    let listOfConnections = connection.checkExistingDBConnection(companyName);
    if (!listOfConnections.succes) {
      listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
    }

    listOfConnections[companyName].query(
      "CALL `get_employees_list` (?)",
      [JSON.parse(req.params.locationId)],
      async function (err, result) {
        if (err) return res.send({ status: false });

        if (!result || result.length === 0) return res.send({ status: false });

        const employees = result[0];

        // Get only employees with photo sttus 1
        listOfConnections[companyName].query(
          "SELECT id FROM employee WHERE photo = 1",
          async (err2, photoRows) => {
            if (err2) return res.send({ status: false });

            const photoIds = new Set(photoRows.map(r => r.id));

            const resultData = employees.map(emp => {
              let imageUrl = 'assets/img/new-profile.png'; // default image add here

              if (photoIds.has(emp.id)) {
                // Here we use cached URLs
                imageUrl = getCachedImageUrl(emp.id, companyName);
                //  console.log("Generated imageUrl for empId:", imageUrl, emp.id);
              }

              return {
                id: emp.id,
                empid: emp.empid,
                ename: emp.ename,
                location: emp.location,
                designation: emp.designation,
                imageUrl
              };
            });

            res.send({ data: resultData, status: true });
          }
        );
      }
    );

  } catch (e) {
    console.log("Exception in getEmployeesList", e.message);
    res.send({ status: false });
  }
}
function queryPromise(connection, sql, args) {
  return new Promise((resolve, reject) => {
    // Assuming 'connection' is your MySQL/DB connection object
    connection.query(sql, args, (err, result) => {
      if (err) {
        return reject(err);
      }
      resolve(result);
    });
  });
}

/** get hired employee list */
async function getEmployeesList(req, res) {
  let companyName = req.params.companyName;
  let dbName = await getDatebaseName(companyName);

  if (!dbName) {
    return res.send({ status: false, Message: "Database Name is missed" });
  }

  try {
    let listOfConnections = connection.checkExistingDBConnection(companyName);
    if (!listOfConnections.succes) {
      listOfConnections[companyName] = await connection.getNewDBConnection(
        companyName,
        dbName
      );
    }
    const dbResult = await queryPromise(
      listOfConnections[companyName],
      "CALL `get_employees_list` (?)",
      [JSON.parse(req.params.locationId)]
    );

    if (dbResult && dbResult.length > 0 && dbResult[0] && dbResult[0].length > 0) {
      let employeesData = dbResult[0];

      // --- 2. Prepare Parallel Image Fetching ---
      const imagePromises = employeesData.map(employee => {
        return (async () => {
          // Default image URL
          employee.imageUrl = 'assets/img/new-profile.png';

          let fileMasterInfo = {
            employeeId: employee.id,
            candidateId: null,
            filecategory: 'PROFILE',
            moduleId: 1,
            requestId: null,
            status: 'Submitted',
            companyName: companyName
          };

          // Get file metadata for this employee
          const imageInfo = await getFilesMasterData(fileMasterInfo, dbName, companyName);

          if (imageInfo) {
            // Get the actual image data
            const base64Image = await getProfileImageData(imageInfo);

            if (base64Image) {
              employee.imageUrl = base64Image;
            }
          }
          // Return the modified employee object
          return employee;
        })();
      });

      // --- 3. Wait for ALL promises to complete (Parallel Execution) ---
      const employeesWithImages = await Promise.all(imagePromises);

      // --- 4. Send the final, complete result (Only ONE res.send) ---
      res.send({ data: employeesWithImages, status: true });

    } else {
      res.send({ status: false });
    }

  } catch (e) {
    console.error("getEmployeesList error:", e);
    // Log error details
    let errorLogArray = ["EMSAPI", "getEmployeesList", "GET", JSON.stringify(req.params), e.message, null, companyName, dbName];
    errorLogs(errorLogArray);
    res.send({ status: false });
  }
}

/** candidate pre onboarding  */

async function setPreonboardCandidateInformation(req, res) {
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
        "CALL `set_preonboard_candidate_information` (?)",
        [JSON.stringify(req.body)],
        async function (err, result, fields) {
          if (err) {
            res.status(500).send({ status: false, message: procedure_error });
            setErrorLogs(apiType, "set_preonboard_candidate_information", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            if (result && result.length > 0) {
              res.status(200).send({ data: result[0], status: true });
            } else {
              res.status(200).send({ status: false, message: no_response });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: dbError });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_preonboard_candidate_information", "POST", req.body, e.message, null, companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }
}
/** get candidates list */
async function getCandidateDetails(req, res) {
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
        "CALL `get_candidate_details` (?)",
        [req.params.emp_Id],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getCandidateDetails");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getCandidateDetails");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/** get employee check list */
async function getEmployeeChecklists(req, res) {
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
        "CALL `get_employee_checklists` (?,?,?,?)",
        [
          null,
          JSON.parse(req.params.emp_Id),
          req.params.category,
          JSON.parse(req.params.dept_Id),
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getEmployeeChecklists");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getEmployeeChecklists");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

// get_employees_terminations
async function getEmployeesTermination(req, res) {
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
        "CALL `get_employees_terminations` (?,?)",
        [null, JSON.parse(req.params.id)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getEmployeesTermination");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getEmployeesTermination");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function setEmployeeTermination(req, res) {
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
        "CALL `set_employee_termination` (?)",
        [JSON.stringify(req.body)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setEmployeeTermination");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (
              result &&
              result[0] &&
              result[0][0] &&
              result[0][0].statuscode == 0
            ) {
              deleteFaceFromCollection(req.body)
              res.send({ data: result[0][0].statuscode, status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setEmployeeTermination");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

// `get_resignation_data`(in resgid int, in employee_id int(11), in manager_employee_id int(11))
async function getEmployeesResignation(req, res) {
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
        "CALL `get_resignation_data` (?,?,?)",
        [null, req.params.id, null],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getEmployeesResignation");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getEmployeesResignation");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
async function setEmployeeResignation(req, res) {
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
        "CALL `set_employee_resignation` (?)",
        [JSON.stringify(req.body)],
        async function (err, result, fields) {
          if (err) {
            console.log("set_employee_resignation-error--", err);
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setEmployeeResignation");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false, statusCode: req.body.resg_status });
          } else {
            if (result[0][0].statuscode == 0) {
              res.send({
                status: true,
                data: result[0][0].statuscode,
                statusCode: req.body.resg_status,
              });
              if (req.body.resg_status == "Submitted") {
                if (
                  req.body.emailData.rm_email != "" ||
                  req.body.emailData.rm_email != null
                ) {
                  separationRequestEmail(req.body);
                }
              } else if (req.body.resg_status == "Approved") {
                separationRequestApprovedEmail(req.body);
              } else if (req.body.resg_status == "Rejected") {
                separationRequestRejectedEmail(req.body);
              }
            } else {
              res.send({ status: false, statusCode: req.body.resg_status });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setEmployeeResignation");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
async function getActiveTerminationCategories(req, res) {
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
        "CALL `get_active_termination_categories` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getActiveTerminationCategories");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getActiveTerminationCategories");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getEmployeeslistforTermination(req, res) {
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
        "CALL `get_active_emps_list` (?)",
        [req.params.locationid],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getEmployeeslistforTermination");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getEmployeeslistforTermination");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function setCandidateExperience(req, res) {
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
        "CALL `set_preonboard_candidate_experience` (?)",
        [JSON.stringify(req.body)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setCandidateExperience");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setCandidateExperience");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/** set candidate education details */
async function setCandidateEducation(req, res) {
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
        "CALL `set_preonboard_candidate_educations` (?)",
        [JSON.stringify(req.body)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setCandidateEducation");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setCandidateEducation");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
// get_department_employees_by_designation
async function getDepartmentEmployeesByDesignation(req, res) {
  try {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    var listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(
        "e26",
        companyName
      );
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(
          companyName,
          dbName
        );
      }
      listOfConnections[companyName].query(
        "CALL `get_department_employees_by_designation` (?,?)",
        [JSON.parse(req.params.sid), JSON.parse(req.params.pid)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getDepartmentEmployeesByDesignation");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getDepartmentEmployeesByDesignation");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function setselectEmployeesProgramSchedules(req, res) {
  try {
    let array = [];
    array.push(req.body.email);
    array.push(req.body.companyname);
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
        "CALL `set_employee_program_schedules` (?,?,?,?,?)",
        [
          req.body.esid,
          req.body.scheduleid,
          JSON.stringify(req.body.empid),
          req.body.status,
          req.body.actionby,
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setselectEmployeesProgramSchedules");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result[0][0].successstate == 0) {
              array.push(result[0][0]);
              setProgramSchedulemail(array);
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setselectEmployeesProgramSchedules");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function updateselectEmployeesProgramSchedules(req, res) {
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
        "CALL `set_employee_program_schedules` (?,?,?,?,?)",
        [
          JSON.stringify(req.body.esid),
          req.body.scheduleid,
          JSON.stringify(req.body.empid),
          req.body.status,
          req.body.actionby,
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("updateselectEmployeesProgramSchedules");
            errorLogArray.push("PUT");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result[0][0].successstate == 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("updateselectEmployeesProgramSchedules");
    errorLogArray.push("PUT");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

function setProgramSchedulemail(mailData) {
  try {
    let fdate =
      (new Date(mailData[2].schedule_date).getDate() < 10
        ? "0" + new Date(mailData[2].schedule_date).getDate()
        : new Date(mailData[2].schedule_date).getDate()) +
      "-" +
      (new Date(mailData[2].schedule_date).getMonth() + 1 < 10
        ? "0" + (new Date(mailData[2].schedule_date).getMonth() + 1)
        : new Date(mailData[2].schedule_date).getMonth() + 1) +
      "-" +
      new Date(mailData[2].schedule_date).getFullYear();
    let email = mailData;
    var transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com", // hostname
      secureConnection: false, // TLS requires secureConnection to be false
      port: 587, // port for secure SMTP
      tls: {
        ciphers: "SSLv3",
      },
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./config/secrets")("SMTP_PASSWORD"),
      },
    });
    var html = `<html>
        <head>
        <title>Induction Meeting</title></head>
        <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
        <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
        <p style="color:black">Dear Employee,</p>
        <p style="color:black">We are very excited to welcome you to our organization!<b></b></p>
        <p style="color:black"> At ${mailData[1]} we care about giving our employees everything they need to perform their best. As you will soon see, we have prepared your workstation with all necessary equipment.</p>
        <p style="color:black">You are requested to attend the induction program as per schedule mentioned below </p>
        <p style="color:black">Name of the Induction Program: <b>${mailData[2].program_name}</b></p>
        <p style="color:black">Your Meeting Scheduled On <b>${fdate}</b></p>
        <p style="color:black">from <b>${mailData[2].schedule_starttime}</b> to <b>${mailData[2].schedule_endtime}</b></p>
        <p style="color:black">We are looking forward to working with you and seeing you achieve great things!<b></b></p>
        
        <p style="color:black">Best Regards,</p>
        <p style="color:black">Human Resources Team.</p>
        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
        </div></body>
        </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      subject: "Induction Program Meeting",
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Filed to sent Mail", error);
        // res.send({ status: false });
      } else {
        console.log("Mail sent Successfully");
        // res.send({ status: true });
      }
    });
  } catch (e) {
    console.log("setProgramSchedulemail :", e);
  }
}

async function getallEmployeeProgramSchedules(req, res) {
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
        "CALL `get_employee_program_schedules` (?,?)",
        [JSON.parse(req.params.eid), JSON.parse(req.params.sid)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getallEmployeeProgramSchedules");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getallEmployeeProgramSchedules");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getEmployeesForProgramSchedule(req, res) {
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
        "CALL `get_employees_for_program_schedule` (?)",
        [JSON.parse(req.params.id)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getEmployeesForProgramSchedule");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getEmployeesForProgramSchedule");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

// get_employees_for_program_schedule

async function getFileMasterForEMS(req, res) {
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
        "CALL `get_files_master` (?,?,?,?,?)",
        [
          req.body.employeeId,
          req.body.candidateId,
          req.body.moduleId,
          req.body.filecategory,
          req.body.requestId,
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getFileMasterForEMS");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getFileMasterForEMS");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function setFileMasterForEMS(req, res) {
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
        "CALL `set_files_master` (?,?,?,?,?,?)",
        [
          req.body.employeeId,
          req.body.candidateId,
          req.body.moduleId,
          req.body.filecategory,
          req.body.requestId,
          req.body.sta,
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setFileMasterForEMS");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setFileMasterForEMS");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getFilecategoryMasterForEMS(req, res) {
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
        "CALL `get_filecategory_master` (?,?)",
        [req.body.id, req.body.moduleId],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getFilecategoryMasterForEMS");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getFilecategoryMasterForEMS");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function setEmpPersonalInfo(req, res) {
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
        "CALL `set_emp_personal_info` (?)", [JSON.stringify(req.body)],
        async function (err, result, fields) {
          if (err) {
            res.send({ code: 500, status: false, message: 'API call failed' });
            setErrorLogs(apiType, "set_emp_personal_info", "POST", req.body, err.sqlMessage, null, companyName);
          } else {
            /** employee save */
            if (result && result[0][0].statuscode == 0) {
              res.send({
                status: true,
                data: { empid: result[0][0].empid, email: null },
              });
              let edata = {
                empid: result[0][0].empid,
                cname: companyName,
              };
              getEmailsByEmpid(edata);
            } else if (result && result[0][0].statuscode == 2) {
              if (
                req.body.isNewReportingManager == true &&
                req.body.officeemail != ""
              ) {
                reportingManagerUpdateMail(req.body);
              }
              res.send({
                status: true,
                data: { empid: result[0][0].empid, email: null },
              });
            } else if (result && result[0][0].statuscode == 1) {
              res.send({
                status: true,
                data: { empid: result[0][0].empid, email: result[0][0].email },
              });
            } else {
              res.send({ status: false, message: 'there is no response from api call due to error', data: result });
              setErrorLogs(apiType, "set_emp_personal_info", "POST", req.body, result[0].Message, null, companyName);
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(apiType, "set_emp_personal_info", "POST", JSON.stringify(req.body), e.message, null, companyName);
    return res.status(500).send({ status: false, message: 'Internal server catch error' });
  }
}

async function getOnboardingSettings(req, res) {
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
        "CALL `get_onboard_settings` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getOnboardingSettings");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getOnboardingSettings");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**  */
async function setEmpJobDetails(req, res) {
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
        "CALL `set_emp_job_details` (?)",
        [JSON.stringify(req.body)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setEmpJobDetails");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setEmpJobDetails");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**  */
async function getEmpJobDetails(req, res) {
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
        "CALL `get_emp_job_details` (?)",
        [JSON.parse(req.params.id)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getEmpJobDetails");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getEmpJobDetails");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

// //** get employee personal detials(HR) */
// function getEmpPersonalInfo(req, res) {
//   try {
//     let companyName = req.params.companyName;
//     let dbName = await getDatebaseName(companyName)
//     var listOfConnections = {};
//     if (dbName) {
//         listOfConnections = connection.checkExistingDBConnection('e26', companyName)
//         if (!listOfConnections.succes) {
//             listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
//         }
//         listOfConnections[companyName].query(
//       "CALL `get_emp_personal_info` (?)",
//       [JSON.parse(req.params.id)],
//         function (err, result, fields) {
//           console.log("err-",err)
//           console.log("res-",result)
//         if (result && result.length > 0) {
//           res.send({ data: result[0], status: true });
//         } else {
//           res.send({ status: false });
//         }
//       }
//     );
//     }else{
//         res.send({status:false})
//     }
//   } catch (e) {
//     console.log("getEmpPersonalInfo :", e);
//   }
// }

/**  */
async function setEmpEmployement(req, res) {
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
        "CALL `set_emp_employement` (?)",
        [JSON.stringify(req.body)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setEmpEmployement");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setEmpEmployement");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
/** get hired employee list */
async function getEmpEmployement(req, res) {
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
        "CALL `get_emp_employement` (?)",
        [JSON.parse(req.params.id)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getEmpEmployement");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getEmpEmployement");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/**  */
async function setEmpEducationDetails(req, res) {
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
        "CALL `set_emp_education_details` (?)",
        [JSON.stringify(req.body)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setEmpEducationDetails");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setEmpEducationDetails");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/** get hired employee list */
async function getEmpEducationDetails(req, res) {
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
        "CALL `get_emp_education_details` (?)",
        [JSON.parse(req.params.id)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getEmpEducationDetails");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getEmpEducationDetails");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getEmsEmployeeColumnConfigurationValue(req, res) {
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
        "CALL `get_ems_employee_column_configuration_values` (?)",
        [req.params.id],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getEmsEmployeeColumnConfigurationValue");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getEmsEmployeeColumnConfigurationValue");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function setEmsEmployeeColumnConfigurationValues(req, res) {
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
        "CALL `set_ems_employee_column_configuration_values`(?,?,?,?,?,?,?,?,?,?,?,?)",
        [
          req.body.empid,
          req.body.employee_status_value,
          req.body.employee_type,
          req.body.department_value,
          req.body.designation_value,
          req.body.location_value,
          req.body.gender_value,
          req.body.blood_group_value,
          req.body.marital_status_value,
          req.body.shift_value,
          req.body.reporting_manager_value,
          req.body.roles
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setEmsEmployeeColumnConfigurationValues");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (err) {
              res.send({ status: false });
            } else {
              res.send({ status: true });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setEmsEmployeeColumnConfigurationValues");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getFilepathsMasterForEMS(req, res) {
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
        "CALL `get_filepaths_master`(?)",
        [req.params.moduleId],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getFilepathsMasterForEMS");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (err) {
              res.send({ status: false });
            } else {
              res.send({ status: true, data: result[0] });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (err) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getFilepathsMasterForEMS");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function setDocumentOrImageForEMS(req, res) {
  //** for local deployment */
  if (con_params.tag !== "production") {
    try {
      let emailData;
      file = req.files.file;
      var localPath = JSON.parse(req.body.info);
      var folderName = localPath.filepath;
      let dataa = JSON.parse(JSON.stringify(folderName));
      if (req.body.email != undefined) {
        emailData = JSON.parse(req.body.email);
      }
      try {
        if (!fs.existsSync(folderName)) {
          fs.mkdirSync(dataa, { recursive: true });
          file.mv(
            path.resolve(__dirname, dataa, localPath.filename),
            function (error) {
              if (error) {
                res.send({ status: false });
              } else {
                res.send({
                  status: true,
                  message: "Image Uploaded Succesfully",
                });
                if (req.body.data != "Approved") {
                  if (emailData.rm_email != "" || emailData.rm_name != null)
                    [documentApprovalEmailToHR(emailData)];
                }
              }
            }
          );
        } else {
          try {
            file.mv(
              path.resolve(__dirname, folderName, localPath.filename),
              async function (error) {
                if (error) {
                  res.send({ status: false });
                  let errorLogArray = [];
                  let companyName = req.params.companyName;
                  let dbName = await getDatebaseName(companyName);
                  errorLogArray.push("EMSAPI");
                  errorLogArray.push("setDocumentOrImageForEMS");
                  errorLogArray.push("POST");
                  errorLogArray.push(JSON.stringify(req.body));
                  errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
                  errorLogArray.push(null);
                  errorLogArray.push(companyName);
                  errorLogArray.push(dbName);
                  errorLogs(errorLogArray);
                } else {
                  res.send({
                    status: true,
                    message: "Image Uploaded Succesfully",
                  });
                  if (req.body.data != "Approved") {
                    if (emailData.rm_email != "" || emailData.rm_name != null)
                      [documentApprovalEmailToHR(emailData)];
                  }
                }
              }
            );
          } catch (err) {
            res.send({ status: false });
            let companyName = req.params.companyName;
            let dbName = await getDatebaseName(companyName);
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setDocumentOrImageForEMS");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(e.message);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
          }
        }
      } catch (e) {
        res.send({ status: false });
        let companyName = req.body.companyName;
        let dbName = await getDatebaseName(companyName);
        let errorLogArray = [];
        errorLogArray.push("EMSAPI");
        errorLogArray.push("setDocumentOrImageForEMS");
        errorLogArray.push("POST");
        errorLogArray.push(JSON.stringify(req.body));
        errorLogArray.push(e.message);
        errorLogArray.push(null);
        errorLogArray.push(companyName);
        errorLogArray.push(dbName);
        errorLogs(errorLogArray);
      }
    } catch (e) {
      res.send({ status: false });
      let companyName = req.body.companyName;
      let dbName = await getDatebaseName(companyName);
      let errorLogArray = [];
      errorLogArray.push("EMSAPI");
      errorLogArray.push("setDocumentOrImageForEMS");
      errorLogArray.push("POST");
      errorLogArray.push(JSON.stringify(req.body));
      errorLogArray.push(e.message);
      errorLogArray.push(null);
      errorLogArray.push(companyName);
      errorLogArray.push(dbName);
      errorLogs(errorLogArray);
    }
  }

  /**For AWS Documents */
  if (con_params.tag === "production") {
    try {
      let emailData;
      file = req.files.file;
      var localPath = JSON.parse(req.body.info);
      var folderName = localPath.filepath;
      if (req.body.email != undefined) {
        emailData = JSON.parse(req.body.email);
      }
      try {
        const params = {
          Bucket: folderName, //format:spryple/core
          Key: localPath.filename, // file will be saved as testBucket/contacts.csv
          Body: file.data,
        };
        s3.upload(params, function (error, data) {
          if (error) {
            res.send({ status: false });
          } else {
            res.send({ status: true, message: "Image Uploaded Succesfully" });
            if (req.body.data != "Approved") {
              if (emailData.rm_email != "" || emailData.rm_name != null)
                [documentApprovalEmailToHR(emailData)];
            }
          }
        });
      } catch (err) {
        console.error(err);
        res.send({ status: false });
      }
    } catch (e) {
      console.log("setDocumentOrImageForEMS:", e);
      res.send({ status: false });
    }
  }
}

async function setFilesMasterForEMS(req, res) {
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
        "CALL `set_files_master` (?,?,?,?,?,?,?,?,?,?)",
        [
          req.body.id,
          req.body.employeeId,
          req.body.candidateId,
          req.body.filecategory,
          req.body.moduleId,
          req.body.documentnumber,
          req.body.fileName,
          req.body.modulecode,
          req.body.requestId,
          req.body.status,
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setFilesMasterForEMS");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setFilesMasterForEMS");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getDocumentOrImagesForEMS(req, res) {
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
      folderName = req.body.filepath + "/";
      /**for AWS */
      // folderName = req.body.filepath;
      let data = JSON.parse(JSON.stringify(folderName));
      var imageData = {};
      var flag = false;

      /** AWS */
      if (con_params.tag === "production") {
        const params = {
          Bucket: JSON.parse(JSON.stringify(req.body.filepath)), // pass your bucket name
          Key: req.body.filename,
        };

        s3.getObject(params, function (err, data) {
          if (err) {
            flag = false;
          } else {
            flag = true;
            imageData.image = data.Body;
          }
          imageData.success = flag;
          res.send(imageData);
        });
      }
      /** AWS upto here */

      /**Local */
      if (con_params.tag !== "production") {
        fs.readFile(
          folderName + req.body.filename,
          async function (err, result) {
            if (err) {
              console.log("image upload error--", err);
              let companyName = req.params.companyName;
              let dbName = await getDatebaseName(companyName);
              let errorLogArray = [];
              errorLogArray.push("EMSAPI");
              errorLogArray.push("getDocumentOrImagesForEMS");
              errorLogArray.push("GET");
              errorLogArray.push("");
              errorLogArray.push(err);
              errorLogArray.push(null);
              errorLogArray.push(companyName);
              errorLogArray.push(dbName);
              errorLogs(errorLogArray);
            } else {
              flag = true;
              imageData.image = result;

              imageData.success = flag;
              res.send(imageData);
            }
          }
        );
      }
      /** Local upto here */
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getDocumentOrImagesForEMS");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

function removeDocumentOrImagesForEMS(req, res) {
  try {
    var localPath = JSON.parse(decodeURI(req.params.path));
    let foldername = localPath.filepath;
    fs.unlink(foldername + localPath.filename, function (err, result) {
      if (err) {
        console.log(err);
      } else {
        res.send({ status: true });
        console.log("Image Deleted successfully");
      }
    });
  } catch (e) {
    console.log("removeImage", e);
  }
}

async function getUserLoginData(req, res) {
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
        "CALL `get_user_login_data` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getUserLoginData");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getUserLoginData");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function usersLogin(req, res) {
  try {
    let array = [
      {
        empname: req.body.empname,
        email: req.body.email,
        empid: req.body.empid,
        userid: req.body.userid,
        password: req.body.password,
        companyname: req.body.companyname,
        companycode: req.body.companyCode,
      },
    ];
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
        "CALL `setemployeelogin`(?,?,?,?,?)",
        [
          req.body.empid,
          req.body.userid,
          req.body.password,
          req.body.status,
          "N",
        ],
        async function (err, result) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("usersLogin");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else if (result[0][0].successstate == 1) {
            res.send({
              status: false,
              successstate: result[0][0].successstate,
            });
          } else {
            if (array[0].email != "" && array[0].email != null) {
              sendEmailToEmployeeAboutLogins(array, result);
            }
            res.send({ status: true });
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("usersLogin");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

// function setDocumentOrImageForEMS(req, res) {
//     try {
//         file=req.files.file;
//         var localPath = JSON.parse(decodeURI(req.params.path))
async function getEmsEmployeeColumnFilterData(req, res) {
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
        "CALL `get_ems_employee_column_filter_data` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getEmsEmployeeColumnFilterData");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getEmsEmployeeColumnFilterData");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getOffboardingSettings(req, res) {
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
        "CALL `get_offboard_settings` ()",
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getOffboardingSettings");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getOffboardingSettings");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function setAnnouncements(req, res) {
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
        "CALL `set_announcements` (?)",
        [JSON.stringify(req.body)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setAnnouncements");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (
              result &&
              result[0] &&
              result[0][0] &&
              result[0][0].statuscode == 0
            ) {
              let cday = new Date().toISOString().slice(0, 10);
              let push_notification_enabled = result[0][0].push_notification_enabled ? Number(result[0][0].push_notification_enabled) : 0;
              if (push_notification_enabled && cday == req.body.fromdate && req.body.status == 'Published') cronJobs.getHcmEmployeesWithFcmDevice(companyName, null, [req.body]);
              res.send({ status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setAnnouncements");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function deleteFilesMaster(req, res) {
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
        "CALL `delete_files_master` (?)",
        [req.params.id],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("deleteFilesMaster");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
              // res.send({status: false});
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("deleteFilesMaster");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getHrDetails(req, res) {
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
        "CALL `get_hr_details` ()",
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getHrDetails");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getHrDetails");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getnoticeperiods(req, res) {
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
        "CALL `get_notice_period` ()",
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getnoticeperiods");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getnoticeperiods");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

// async function usersLogin(req,res) {
//     try {
//         let companyName = req.body.companyName;
//         let dbName = await getDatebaseName(companyName)
//         var listOfConnections = {};
//         if (dbName) {
//             listOfConnections = connection.checkExistingDBConnection(companyName)
//             if (!listOfConnections.succes) {
//                 listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
//             }
//             listOfConnections[companyName].query('CALL `setemployeelogin`(?,?,?,?,?)', [req.body.empid, req.body.userid, req.body.password, req.body.status, 'N'], async function (err, result) {
//                 if (err) {
//                     let errorLogArray = [];
//                     errorLogArray.push("EMSAPI");
//                     errorLogArray.push("usersLogin");
//                     errorLogArray.push("POST");
//                     errorLogArray.push(JSON.stringify(req.body));
//                     errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
//                     errorLogArray.push(null);
//                     errorLogArray.push(companyName);
//                     errorLogArray.push(dbName);
//                      errorLogs(errorLogArray);
//                     res.send({ status: false })
//                 } else {
//                     if (err) {
//                         res.send({ status: false })

//                     }
//                     else {
//                         res.send({ status: true })
//                     }
//                 }
//             })
//         }
//         else {
//             res.send({status: false,Message:'Database Name is missed'})
//         }

//     }
//     catch (e) {
//         let companyName =req.body.companyName;
//     let  dbName = await getDatebaseName(companyName)
//     let errorLogArray = [];
//     errorLogArray.push("EMSAPI");
//     errorLogArray.push("usersLogin");
//     errorLogArray.push("POST");
//     errorLogArray.push(JSON.stringify(req.body));
//     errorLogArray.push( e.message);
//     errorLogArray.push(null);
//     errorLogArray.push(companyName);
//     errorLogArray.push(dbName);
//      errorLogs(errorLogArray)
//     }
// }

async function setprogramspasterstatus(req, res) {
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
        "CALL `set_programs_status` (?,?,?)",
        [req.body.pid, req.body.pStatus, req.body.actionby],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setprogramspasterstatus");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result[0][0].successstate == 0) {
              res.send({ status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setprogramspasterstatus");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getEmailsByEmpid(req, res) {
  try {
    let companyName = req.cname;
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
        "CALL `get_emails_by_empid` (?)",
        [req.empid],
        async function (err, result, fields) {
          emailComponentData = [];
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getEmailsByEmpid");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              emailComponentData = result[0][0];
              let data = JSON.parse(emailComponentData.jsonvalu)[0];
              if (data.rm_email != null || data.rm_email != "") {
                sendEmailToAdminAboutNewHire(emailComponentData);
                sendEmailToChecklistManager(emailComponentData);
              }
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getEmailsByEmpid");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/** send email to Admin About NewHire */
function sendEmailToAdminAboutNewHire(mailData) {
  try {
    let data = JSON.parse(mailData.jsonvalu)[0];
    let email = data.admin_email;
    let empname = data.emp_name;
    var transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com", // hostname
      secureConnection: false, // TLS requires secureConnection to be false
      port: 587, // port for secure SMTP
      tls: {
        ciphers: "SSLv3",
      },
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./config/secrets")("SMTP_PASSWORD"),
      },
    });
    var html = `<html>
        <head>
        <title>New login Creation</title></head>
        <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
        <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
      
        <p style="color:black">Hi ${data.admin_name},</p>
        
        <p style="color:black">Please create login credentials for the new employee: <b>${data.emp_name}</b> at the earliest possible time.</p>
        
        <p style="color:black">Thank you,</p>
        <p style="color:black">Human Resources Team.</p>
        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
        </div></body>
        </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      subject: "Create a new login for" + " " + empname,
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail for", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("sendEmailToAdminAboutNewHire :", e);
  }
}

/** send email to employee About logins */
function sendEmailToEmployeeAboutLogins(maileData, result) {
  try {
    let email = maileData[0].email;
    var transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com", // hostname
      secureConnection: false, // TLS requires secureConnection to be false
      port: 587, // port for secure SMTP
      tls: {
        ciphers: "SSLv3",
      },
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./config/secrets")("SMTP_PASSWORD"),
      },
    });
    var url = global_url + "Login";
    var html = `<html>
        <head>
        <title>New login Credentiols</title></head>
        <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
        <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
      
        <p style="color:black">Hello ${maileData[0].empname},</p>
        
        <p style="color:black">Welcome to ${maileData[0].companyname}</p>


        <p style="color:black">We’d like to inform you that your login credentials were created successfully. To access your account, click on the link below. </p>
       
        <p style="color:black"> <a href="${url}" >${url} </a></p>   
                   
        <p style="color:black">Your login credentials:</p>
        <p style="color:black"><b>Company Code: </b>${maileData[0].companycode}</p>
        <p style="color:black"><b>Username: </b>${maileData[0].userid}</p>
        <p style="color:black"><b>Password: </b>${maileData[0].password}</p>
        <p style="color:black">If you experience any issues while login to your account, reach out to us at <b>contact@spryple.com</b> </p>
        
        <p style="color:black">Best Regards,</p>

        <p style="color:black">Human Resources Team.</p>
        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
        </div></body>
        </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      subject: "New Login Credentials",
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("sendEmailToEmployeeAboutLogins :", e);
  }
}

/**  */
async function setOffboardingSettings(req, res) {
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
        "CALL `set_offboard_settings` (?)",
        [JSON.stringify(req.body)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setOffboardingSettings");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setOffboardingSettings");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/** send email to checklist manager */
function sendEmailToChecklistManager(mailData) {
  try {
    let data = JSON.parse(mailData.jsonvalu)[0];
    let email = data.rm_email;
    var transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com", // hostname
      secureConnection: false, // TLS requires secureConnection to be false
      port: 587, // port for secure SMTP
      tls: {
        ciphers: "SSLv3",
      },
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./config/secrets")("SMTP_PASSWORD"),
      },
    });
    var html = `<html>
        <head>
        <title>Employee Onboarding Checklist</title></head>
        <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
        <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
      
        <p style="color:black">Hi ${data.rm_name},</p>
        
        <p style="color:black">Hopefully, you're aware of the onboarding checklist for the new employees 
        and everything should be taken care of. The checklist should be followed in order and needs to 
        be completed in one or two days of time.</p>

        <p style="color:black">It's very important that all the checklist items should be completed as 
        soon as possible before the new hire starts working.</p>
    
        <p style="color:black">Thanks<br>Human Resources Team.</p>
        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
        </div></body>
        </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      subject: "New Employee Onboarding Checklist",
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("sendEmailToChecklistManager :", e);
  }
}

async function setOnboardingSettings(req, res) {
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
        "CALL `set_onboard_settings` (?)",
        [JSON.stringify(req.body)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setOnboardingSettings");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setOnboardingSettings");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getEmsEmployeeDataForReports(req, res) {
  try {
    let empid = req.body.empid;
    let emptype =
      req.body.emptype.length > 0 ? req.body.emptype.toString() : "";
    let empstatus =
      req.body.empstatus.length > 0 ? req.body.empstatus.toString() : "";
    let dept = req.body.dept.length > 0 ? req.body.dept.toString() : "";
    let desg = req.body.desg.length > 0 ? req.body.desg.toString() : "";
    let location =
      req.body.location.length > 0 ? req.body.location.toString() : "";
    let gender = req.body.gender.length > 0 ? req.body.gender.toString() : "";
    let bloodgroup =
      req.body.bloodgroup.length > 0 ? req.body.bloodgroup.toString() : "";
    let shift = req.body.shift.length > 0 ? req.body.shift.toString() : "";
    let maritalstatus =
      req.body.maritalstatus.length > 0
        ? req.body.maritalstatus.toString()
        : "";
    let manager =
      req.body.manager.length > 0 ? req.body.manager.toString() : "";
    let roles =
      req.body.roles.length > 0 ? req.body.roles.toString() : "";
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
        "CALL `get_ems_employee_data_for_reports` (?,?,?,?,?,?,?,?,?,?,?,?,?)",
        [
          empid,
          empstatus,
          emptype,
          dept,
          desg,
          location,
          gender,
          bloodgroup,
          maritalstatus,
          shift,
          manager,
          "",
          roles
        ],
        async function (err, result, fields) {
          if (err) {
            console.log("get_ems_employee_data_for_reports-err-", err);
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getEmsEmployeeDataForReports");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getEmsEmployeeDataForReports");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
/** send email to employee about checklist update */
function sendEmailToEmployeeAboutChecklistUpdate(maileData) {
  try {
    let email = maileData;
    var transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com", // hostname
      secureConnection: false, // TLS requires secureConnection to be false
      port: 587, // port for secure SMTP
      tls: {
        ciphers: "SSLv3",
      },
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./config/secrets")("SMTP_PASSWORD"),
      },
    });
    var html = `<html>
        <head>
        <title>Employee Onboarding Checklist</title></head>
        <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
        <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
      
        <p style="color:black">Hi ${req[0].emp_name},</p>
        
        <p style="color:black">I wanted to give you an update about the checklist.</p>

        <p style="color:black">We completed 80% of it! We've also added a few things that we think will be helpful for your department, and we'll be in touch with more updates soon. <b></b></p>
                   
        <p style="color:black">If you have any questions, feel free to reach out anytime! </p>
        
        <p style="color:black">Thanks, and have a great day!<br>Human Resources Team. </p>
        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
        </div></body>
        </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      subject: "Onboarding Checklist Updates",
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("sendEmailToEmployeeAboutChecklistUpdate :", e);
  }
}

/*To get active announcements*/
async function getActiveAnnouncementsTopics(req, res) {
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
        "CALL `get_active_announcements_topics` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            console.log("get_active_announcements_topics-errr-", err);
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getActiveAnnouncementsTopics");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getActiveAnnouncementsTopics");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/*To Get Announcements*/
async function getAnnouncements(req, res) {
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
        "CALL `get_announcements` (?)",
        [null],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getAnnouncements");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getAnnouncements");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getEmployeesPendingChecklists(req, res) {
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
        "CALL `get_employees_pending_checklists` (?,?,?,?)",
        [req.body.name, req.body.date, req.body.eid, req.body.did],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getEmployeesPendingChecklists");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getEmployeesPendingChecklists");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function Messages(req, res) {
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
        "CALL `get_ems_messages` (?,?,?)",
        [req.body.code, req.body.pagenumber, req.body.pagesize],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("Messages");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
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
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("Messages");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/*To Get Announcements*/
async function getFilesForApproval(req, res) {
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
        "CALL `get_files_for_approval` (?,?)",
        [null, null],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getFilesForApproval");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getFilesForApproval");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function documentApproval(req, res) {
  try {
    let emailData = JSON.parse(req.body.email);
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
        "CALL `set_files_master_status` (?,?)",
        [req.body.id, req.body.status],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("documentApproval");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (
              result &&
              result[0] &&
              result[0][0] &&
              result[0][0].successstate == 0
            ) {
              res.send({ status: true });
              if (emailData.emp_email != "" || emailData.emp_email != null) {
                if (req.body.status == "Approved") {
                  documentApprovalEmailToEmployee(emailData);
                } else {
                  documentRejectEmailtoEmployee(emailData);
                }
              }
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("documentApproval");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function setEmployeeChecklists(req, res) {
  try {
    let mailData = req.body.emaildata;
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
        "CALL `set_employee_checklists` (?,?,?,?,?,?,?,?)",
        [
          JSON.stringify(req.body.cid),
          req.body.eid,
          req.body.did,
          req.body.cmmt,
          req.body.status,
          req.body.fstatus,
          req.body.category,
          req.body.actionBy,
        ],
        async function (err, result, fields) {
          if (err) {
            console.log("set_employee_checklists-err-", err);
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setEmployeeChecklists");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result[0][0].successstate == 0) {
              res.send({ status: true });
              if (req.body.fstatus == "Completed") {
                if (mailData.emp_email != "" || mailData.emp_email != null) {
                  checklistCompleteEmailToEmployee(mailData);
                }
              }
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setEmployeeChecklists");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getEmpOffboardTerminationChecklists(req, res) {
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
        "CALL `get_emp_offboard_termination_checklists` (?,?,?,?)",
        [req.body.name, req.body.date, req.body.eid, req.body.did],
        async function (err, result, fields) {
          if (err) {
            console.log("get_emp_offboard_termination_checklists-err", err);
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getEmpOffboardTerminationChecklists");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getEmpOffboardTerminationChecklists");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/** send email to employee about reject document */
function sendEmailToEmployeeAboutDocumentReject(mailData) {
  try {
    let email = mailData;
    var transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com", // hostname
      secureConnection: false, // TLS requires secureConnection to be false
      port: 587, // port for secure SMTP
      tls: {
        ciphers: "SSLv3",
      },
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./config/secrets")("SMTP_PASSWORD"),
      },
    });
    var html = `<html>
        <head>
        <title>Documents approval</title></head>
        <body style="font-family:'Segoe UI',sans-serif; color:s #7A7A7A">
        <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
      
        <p style="color:black">Hi ${mailData[0].emp_name},</p>

        <p style="color:black">Please re-upload the documents that were rejected. We apologize for the inconvenience. </p>
        
         <p style="color:black">Thank you,<br>Human Resources Team.</p>
        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
        </div></body>
        </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      subject: "Re-upload document ",
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("sendEmailToEmployeeAboutDocumentReject :", e);
  }
}

async function getEmpResignationPendingChecklists(req, res) {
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
        "CALL `get_emp_offboard_resignation_checklists` (?,?,?,?)",
        [req.body.name, req.body.date, req.body.eid, req.body.did],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getEmpResignationPendingChecklists");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getEmpResignationPendingChecklists");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getEmployeesResignationForHr(req, res) {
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
        "CALL `get_resignation_data` (?,?,?)",
        [req.body.regId, req.body.empId, req.body.rmId],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getEmployeesResignationForHr");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getEmployeesResignationForHr");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
/** send email to employee about new role */
function sendEmailToEmployeeAboutNewRole(mailData) {
  try {
    let email = mailData;
    var transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com", // hostname
      secureConnection: false, // TLS requires secureConnection to be false
      port: 587, // port for secure SMTP
      tls: {
        ciphers: "SSLv3",
      },
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./config/secrets")("SMTP_PASSWORD"),
      },
    });
    var html = `<html>
        <head>
        <title>New role</title></head>
        <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
        <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
      
        <p style="color:black">Dear ${mailData[0].hr_name},</p>

        <p style="color:black">Congratulations on your new role as Tech Lead! We're confident that your experience and expertise will help us grow and succeed.</p>
        
         <p style="color:black">We're always available to help out with any questions.</p>
         <p style="color:black">Best,<br>Human Resources Team.</p>

        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
        </div></body>
        </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      subject: "Welcome to Tech Lead ",
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("sendEmailToEmployeeAboutNewRole :", e);
  }
}

/** send email to employee about remove role */
function sendEmailToEmployeeAboutRemoveRole(mailData) {
  // async function getHrDetails(req,res){
  try {
    // let companyName =req.params.companyName;
    // let  dbName = await getDatebaseName(companyName)
    // var listOfConnections = {};
    // if(dbName){
    //     listOfConnections= connection.checkExistingDBConnection('e65',companyName)
    //     if(!listOfConnections.succes) {
    //         listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
    let email = mailData;
    var transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com", // hostname
      secureConnection: false, // TLS requires secureConnection to be false
      port: 587, // port for secure SMTP
      tls: {
        ciphers: "SSLv3",
      },
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./config/secrets")("SMTP_PASSWORD"),
      },
    });
    var html = `<html>
        <head>
        <title>Role Change </title></head>
        <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
        <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
      
        <p style="color:black">Hi ${mailData[0].hr_name},</p>

        <p style="color:black">We would like to let you know that you have been removed from the ${req[0].role_name} role. This means that you will no longer be able to access the administrative interface, which manages campaign and customer data as well as internal company information. </p>
        
         <p style="color:black">However, we are happy to offer you with all your current access privileges on our module. Please do not hesitate to reach out if you have any questions or concerns.</p>
         <p style="color:black">Regards,<br>Human Resources Team.</p>

        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
        </div></body>
        </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      subject: "Role Change ",
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });

    //      // })
    // }
    // else{
    //
    //         }
  } catch (e) {
    console.log("sendEmailToEmployeeAboutRemoveRole :", e);
  }
}

async function getReportingManagerForEmp(req, res) {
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
        "CALL `get_reporting_manager_for_emp` (?)",
        [JSON.parse(req.params.id)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getReportingManagerForEmp");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getReportingManagerForEmp");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/** get employee personal detials(HR) */

async function getEmpPersonalInfo(req, res) {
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
        "CALL `get_emp_personal_info` (?)",
        [JSON.parse(req.params.id)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getTerminationCategory");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getTerminationCategory");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
/****
 *
 * To Get getEmpAnnouncements
 * ***/
async function getEmpAnnouncements(req, res) {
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
        "CALL `get_emp_announcements` ()",
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getEmpAnnouncements");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getEmpAnnouncements");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getDocumentsForEMS(req, res) {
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
        "CALL `get_files_master` (?,?,?,?,?,?)",
        [
          req.body.employeeId,
          req.body.candidateId,
          req.body.moduleId,
          req.body.filecategory ? req.body.filecategory : null,
          req.body.requestId,
          req.body.status,
        ],
        async function (err, result, fields) {
          if (err) {
            console.log("get_files_master-error--", err);
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getDocumentsForEMS");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getDocumentsForEMS");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getActiveEmployeeProgramSchedules(req, res) {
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
        "CALL `get_allemployees_program_schedules` (?)",
        [JSON.parse(req.params.sid)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getActiveEmployeeProgramSchedules");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getActiveEmployeeProgramSchedules");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

function getDatebaseName(companyName) {
  return new Promise(async (res, rej) => {
    try {
      let db_name = await connection.getDatebaseName(companyName);
      if (db_name) {
        res(db_name);
      } else {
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

/** send email to employee about checklist final update */
function checklistFinalUpdateEmailToEmployee(mailData) {
  try {
    let email = mailData;
    var transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com", // hostname
      secureConnection: false, // TLS requires secureConnection to be false
      port: 587, // port for secure SMTP
      tls: {
        ciphers: "SSLv3",
      },
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./config/secrets")("SMTP_PASSWORD"),
      },
    });
    var html = `<html>
        <head>
        <title>Employee Onboarding Checklist</title></head>
        <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
        <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
      
        <p style="color:black">Hi ${mailData[0].emp_name},</p>

        <p style="color:black">Hope you're doing well.</p>
        
        <p style="color:black">I wanted to give you an update about the checklist, we completed it! </p>

        <p style="color:black">If you have any questions, feel free to reach out anytime! <b></b></p>
                   
        <p style="color:black">Thanks,<br>Human Resources Team.</p>

        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
        </div></body>
        </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      subject: "Onboarding Checklist Final Update",
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("sendEmailToEmployeeAboutChecklistFinalUpdate :", e);
  }
}
/** send email to employee about checklist complete */
function checklistCompleteEmailToEmployee(mailData) {
  try {
    let email = mailData.emp_mail;
    var transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com", // hostname
      secureConnection: false, // TLS requires secureConnection to be false
      port: 587, // port for secure SMTP
      tls: {
        ciphers: "SSLv3",
      },
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./config/secrets")("SMTP_PASSWORD"),
      },
    });
    var html = `<html>
        <head>
        <title>Employee Onboarding Checklist</title></head>
        <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
        <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
      
        <p style="color:black">Hi ${mailData.emp_name},</p>

        <p style="color:black">We're delighted to have you on board. Please go through the following onboarding checklist quickly that we've completed for you. </p>
        
        <p style="color:black"> - You can set up a user account and can start working on the tasks assigned to you.</p>

        <p style="color:black"> - The HR team has welcomed you and given you all the benefits that come with your role. </p>
                   
        <p style="color:black">- You have been briefed about our company values and mission followed by company specific policies and procedures.  </p>
       
        <p style="color:black">- We've also sent you a welcome email.</p>
      
        <p style="color:black"> We hope this helps you onboarding.  Please let us know if anything is required in addition to the above.</p>
        <p style="color:black">Thanks<br>Human Resources Team.</p>
        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
        </div></body>
        </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      subject: "Welcome to" + " " + companyNameData.companyname,
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("checklistCompleteEmailToEmployee :", e);
  }
}

function roleRemoveInformationEmailToEmployee(mailData) {
  try {
    // let companyName =req.params.companyName;
    // let  dbName = await getDatebaseName(companyName)
    // var listOfConnections = {};
    // if(dbName){
    //     listOfConnections= connection.checkExistingDBConnection('e65',companyName)
    //     if(!listOfConnections.succes) {
    //         listOfConnections[companyName] =await connection.getNewDBConnection(companyName,dbName);
    let email = mailData;
    var transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com", // hostname
      secureConnection: false, // TLS requires secureConnection to be false
      port: 587, // port for secure SMTP
      tls: {
        ciphers: "SSLv3",
      },
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./config/secrets")("SMTP_PASSWORD"),
      },
    });
    var html = `<html>
    <head>
    <title>Role Change </title></head>
    <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
    <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
  
    <p style="color:black">Hi ${mailData[0].hr_name},</p>

    <p style="color:black">We would like to let you know that you have been removed from the ${req[0].role_name} role. This means that you will no longer be able to access the administrative interface, which manages campaign and customer data as well as internal company information. </p>
    
     <p style="color:black">However, we are happy to offer you with all your current access privileges on our module. Please do not hesitate to reach out if you have any questions or concerns.</p>
     <p style="color:black">Regards,<br>Human Resources Team.</p>
    <hr style="border: 0; border-top: 3px double #8c8c8c"/>
    </div></body>
    </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      subject: "Role Change ",
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });

    //      // })
    // }
    // else{
    //
    //         }
  } catch (e) {
    console.log("roleRemoveInformationEmailToEmployee :", e);
  }
}

/** send email to employee about new role */
function newRoleInformationEmailToEmployee(mailData) {
  try {
    let email = mailData;
    var transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com", // hostname
      secureConnection: false, // TLS requires secureConnection to be false
      port: 587, // port for secure SMTP
      tls: {
        ciphers: "SSLv3",
      },
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./config/secrets")("SMTP_PASSWORD"),
      },
    });
    var html = `<html>
     <head>
     <title>New role</title></head>
     <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
     <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
   
     <p style="color:black">Dear ${mailData[0].hr_name},</p>

     <p style="color:black">Congratulations on your new role as Tech Lead! We're confident that your experience and expertise will help us grow and succeed.</p>
     
      <p style="color:black">We're always available to help out with any questions.</p>
      <p style="color:black">Best,<br>Human Resources Team.</p>

     <hr style="border: 0; border-top: 3px double #8c8c8c"/>
     </div></body>
     </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      subject: "Welcome to Tech Lead ",
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("newRoleInformationEmailToEmployee :", e);
  }
}
/** send email to employee about reupload document */
function documentReuploadInformationEmailToHr(req, res) {
  try {
    let email = req;
    var transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com", // hostname
      secureConnection: false, // TLS requires secureConnection to be false
      port: 587, // port for secure SMTP
      tls: {
        ciphers: "SSLv3",
      },
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./config/secrets")("SMTP_PASSWORD"),
      },
    });
    var html = `<html>
        <head>
        <title>Documents Reupload</title></head>
        <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
        <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
      
        <p style="color:black">Dear ${req[0].hr_name},</p>

        <p style="color:black">Due to some changes in the documents, we need you to approve the documents uploaded by the ${req[0].emp_name}. Please find the attached document for your approval. </p>
        
         <p style="color:black">I hope it is not an inconvenience for you but this is a very important process that we need to complete urgently. Please let me know if you have any questions. </p>
         <p style="color:black">Thank you,<br> ${req[0].emp_name}.</p>

        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
        </div></body>
        </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      subject: "Documents Re uploaded ",
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        res.send({ status: false });
      } else {
        res.send({ status: true });
      }
    });
  } catch (e) {
    console.log("documentReuploadInformationEmailToHr :", e);
  }
}
/** send email to employee about reupload document */
function documentReuploadInformationEmailToHr(req, res) {
  try {
    let email = req;
    var transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com", // hostname
      secureConnection: false, // TLS requires secureConnection to be false
      port: 587, // port for secure SMTP
      tls: {
        ciphers: "SSLv3",
      },
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./config/secrets")("SMTP_PASSWORD"),
      },
    });
    var html = `<html>
        <head>
        <title>Documents Reupload</title></head>
        <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
        <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
      
        <p style="color:black">Dear ${req[0].hr_name},</p>

        <p style="color:black">Due to some changes in the documents, we need you to approve the documents uploaded by the ${req[0].emp_name}. Please find the attached document for your approval. </p>
        
         <p style="color:black">I hope it is not an inconvenience for you but this is a very important process that we need to complete urgently. Please let me know if you have any questions. </p>
         <p style="color:black">Thank you,<br>${req[0].emp_name}.</p>

       
        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
        </div></body>
        </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      subject: "Documents Re uploaded ",
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        res.send({ status: false });
      } else {
        res.send({ status: true });
      }
    });
  } catch (e) {
    console.log("documentReuploadInformationEmailToHr :", e);
  }
}
/** send email to employee about document approval */
function documentApprovalEmailToEmployee(mailData) {
  try {
    let toEmail = mailData.emp_email;
    var transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com", // hostname
      secureConnection: false, // TLS requires secureConnection to be false
      port: 587, // port for secure SMTP
      tls: {
        ciphers: "SSLv3",
      },
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./config/secrets")("SMTP_PASSWORD"),
      },
    });
    var html = `<html>
      <head>
      <title>Documents approval</title></head>
      <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
      <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
    
      <p style="color:black">Hi ${mailData.emp_name},</p>
  
  
      <p style="color:black">HR department has approved documents uploaded by you. Don’t hesitate to contact me if you have any queries.</p>
      
       <p style="color:black">Best,</p>
        <p style="color:black">Human Resources Team.</p>
      <p style="color:black">${mailData.companyname}.</p>
      <hr style="border: 0; border-top: 3px double #8c8c8c"/>
      </div></body>
      </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: toEmail,
      subject: "HR Approved Your Uploaded Document",
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("documentApprovalEmailToEmployee :", e);
  }
}

/** send email to employee about reject document */
function documentRejectEmailtoEmployee(mailData) {
  try {
    let toEmail = mailData.emp_email;
    var transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com", // hostname
      secureConnection: false, // TLS requires secureConnection to be false
      port: 587, // port for secure SMTP
      tls: {
        ciphers: "SSLv3",
      },
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./config/secrets")("SMTP_PASSWORD"),
      },
    });
    var html = `<html>
            <head>
            <title>Documents approval</title></head>
            <body style="font-family:'Segoe UI',sans-serif; color:s #7A7A7A">
            <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
          
            <p style="color:black">Hi ${mailData.emp_name},</p>
    
            <p style="color:black">I regret to inform you that some of the total documents uploaded by you were
             rejected. Do upload rejected documents again to complete the process. </p>
            
             <p style="color:black">Thank you,</p>
                <p style="color:black">Human Resources Team.</p>
            <p style="color:black">${mailData.companyname}</p>
            <hr style="border: 0; border-top: 3px double #8c8c8c"/>
            </div></body>
            </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: toEmail,
      subject: "Re-upload Document ",
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("documentRejectEmailtoEmployee :", e);
  }
}

/** send email to Hr about document approval */
function documentApprovalEmailToHR(mailData) {
  let emailData = mailData;
  try {
    let toEmail = mailData.rm_email;
    var transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com",
      secureConnection: false,
      port: 587,
      tls: {
        ciphers: "SSLv3",
      },
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./config/secrets")("SMTP_PASSWORD"),
      },
    });
    var html = `<html>
                <head>
                <title>Documents uploaded</title></head>
                <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
                <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
                <p style="color:black">Dear ${emailData.rm_name},</p>
                 <p style="color:black">I would like to inform you that I have uploaded the documents for your approval. Please find document.</p>
                 <p style="color:black">Sincerely,<br>${emailData.emp_name}.</p>
                
                <hr style="border: 0; border-top: 3px double #8c8c8c"/>
                </div></body>
                </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: toEmail,
      subject: "Documents Uploaded by" + " " + emailData.emp_name,
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("documentApprovalEmailToHR :", e);
  }
}
/** send email to employee about induction cancel */
function inductionProgramCancelEmailToEmployee(mailData) {
  try {
    let date =
      (new Date(mailData.scheduledate).getDate() < 10
        ? "0" + new Date(mailData.scheduledate).getDate()
        : new Date(mailData.scheduledate).getDate()) +
      "-" +
      (new Date(mailData.scheduledate).getMonth() + 1 < 10
        ? "0" + (new Date(mailData.scheduledate).getMonth() + 1)
        : new Date(mailData.scheduledate).getMonth() + 1) +
      "-" +
      new Date(mailData.scheduledate).getFullYear();
    let email = mailData.emails;
    var transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com", // hostname
      secureConnection: false, // TLS requires secureConnection to be false
      port: 587, // port for secure SMTP
      tls: {
        ciphers: "SSLv3",
      },
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./config/secrets")("SMTP_PASSWORD"),
      },
    });
    var html = `<html>
     <head>
     <title>Induction program cancel</title></head>
     <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
     <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
   
     <p style="color:black">Dear Employee,</p>

     <p style="color:black">I hope that you are doing well. </p>
     
     <p style="color:black">We regret to inform you that the Induction program which was scheduled on <b> ${date} </b>
     has been cancelled.  We will reschedule the Induction program and update you soon.</p>

     <p style="color:black">See you soon in the Induction Program on an updated scheduled date. </p>
                
     <p style="color:black">Sincerely<br>Human Resources Team.</p>
     
     <hr style="border: 0; border-top: 3px double #8c8c8c"/>
     </div></body>
     </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      subject: "Induction Program Cancelled",
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("inductionProgramCancelEmailToEmployee :", e);
  }
}

async function getEmployeeEmailData(req, res) {
  companyNameData = [];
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
        "CALL `get_emails_by_empid` (?)",
        [JSON.parse(req.params.eid)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getEmployeeEmailData");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              companyNameData = JSON.parse(result[0][0].jsonvalu)[0];
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getEmployeeEmailData");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

function rescheduledInductionProgramEmail(mailData) {
  try {
    let fdate =
      (new Date(mailData.programDate).getDate() < 10
        ? "0" + new Date(mailData.programDate).getDate()
        : new Date(mailData.programDate).getDate()) +
      "-" +
      (new Date(mailData.programDate).getMonth() + 1 < 10
        ? "0" + (new Date(mailData.programDate).getMonth() + 1)
        : new Date(mailData.programDate).getMonth() + 1) +
      "-" +
      new Date(mailData.programDate).getFullYear();
    let email = mailData.emails;
    var transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com", // hostname
      secureConnection: false, // TLS requires secureConnection to be false
      port: 587, // port for secure SMTP
      tls: {
        ciphers: "SSLv3",
      },
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./config/secrets")("SMTP_PASSWORD"),
      },
    });
    var html = `<html>
     <head>
     <title>Induction program rescheduled</title></head>
     <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
     <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
   
     <p style="color:black">Dear Employee,</p>

     <p style="color:black">I hope that you are doing well. </p>
     
     <p style="color:black">We regret to inform you that the planned date for our induction program has been rescheduled.New schedule details mentioned here</p>

     <p style="color:black">Name of the Induction Program: <b>${mailData.programName}</b></p>
     <p style="color:black">Your Meeting Scheduled On <b>${fdate}</b></p>
     <p style="color:black">from <b>${mailData.starttime}</b> to <b>${mailData.endtime}</b></p>           
    
     <p style="color:black">We hope to see you soon at our upcoming induction program! </p>
     
     <p style="color:black">Sincerely<br>Human Resources Team.</p>
       <p style="color:black"></p>
     <hr style="border: 0; border-top: 3px double #8c8c8c"/>
     </div></body>
     </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      subject: "Induction Program Rescheduled",
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("rescheduledInductionProgramEmail :", e);
  }
}

async function getInductionProgramAssignedEmployee(req, res) {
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
        "CALL `get_employees_emails_for_program_schedule` (?)",
        [JSON.parse(req.params.sid)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getInductionProgramAssignedEmployee");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getInductionProgramAssignedEmployee");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/** employee list by department id */
async function getEmployeesListByDeptId(req, res) {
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
        "CALL `get_employees_for_department` (?)",
        [JSON.parse(req.params.did)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getEmployeesListByDeptId");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs = errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getEmployeesListByDeptId");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}
/** set induction conducted by employees*/
async function setInductionConductedby(req, res) {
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
        "CALL `set_ems_induction_conductedby` (?)",
        [JSON.stringify(req.body)],
        async function (err, result, fields) {
          if (err) {
            console.log("setInductionConductedby-err", err);
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("setInductionConductedby");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result[0][0].statuscode == 0) {
              res.send({ status: true, data: result[0][0].statuscode });
            } else if (result && result[0][0].statuscode == 1) {
              res.send({ status: true, data: result[0][0].statuscode });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("setInductionConductedby");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/** get induction conducted employees */
async function getInductionConductedbyEmployees(req, res) {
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
        "CALL `get_ems_induction_conductedby` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getInductionConductedbyEmployees");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs = errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getInductionConductedbyEmployees");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/** get employees by program id and department id */
async function getCondcutedEmployeesByPrgIdAndDeptId(req, res) {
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
        "CALL `get_conducted_employees_for_department` (?,?)",
        [JSON.parse(req.params.pid), JSON.parse(req.params.did)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getCondcutedEmployeesByPrgIdAndDeptId");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs = errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getCondcutedEmployeesByPrgIdAndDeptId");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs = errorLogs(errorLogArray);
  }
}

/** get departments by program id */
async function getDepartmentsByProgramId(req, res) {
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
        "CALL `get_departmentss_for_program` (?)",
        [JSON.parse(req.params.pid)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getDepartmentsByProgramId");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs = errorLogs(errorLogArray);
            res.send({ status: false });
          } else if (result && result.length > 0) {
            res.send({ data: result[0], status: true });
          } else {
            res.send({ status: false });
          }
        }
      );
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getDepartmentsByProgramId");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/** set induction conducted by status*/
async function updateInductionConductedbyStatus(req, res) {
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
        "CALL `update_ems_induction_conductedby_status` (?,?)",
        [JSON.stringify(req.body.id), JSON.stringify(req.body.status)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("updateInductionConductedbyStatus");
            errorLogArray.push("PUT");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result[0][0].statuscode == 0) {
              res.send({ status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("updateInductionConductedbyStatus");
    errorLogArray.push("PUT");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/** get maindashborad employee count data */
async function getAttendanceCountsForDate(req, res) {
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
        "CALL `get_attendance_counts_for_date` (?,?,?)",
        [
          JSON.parse(req.params.mid),
          JSON.parse(req.params.empid),
          req.params.date,
        ],
        async function (err, result, fields) {
          if (err) {
            console.log("get_attendance_counts_for_date-error--", err);
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getAttendanceCountsForDate");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else if (result && result.length > 0) {
            res.send({ data: result[0][0], status: true });
          } else {
            res.send({ status: false });
          }
        }
      );
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getAttendanceCountsForDate");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/** get induction program alerts to employee in maindashboard */
async function getEmployeeProgramAlerts(req, res) {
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
        "CALL `get_employee_program_alerts` (?)",
        [JSON.parse(req.params.empid)],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getEmployeeProgramAlerts");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else if (result && result.length > 0) {
            res.send({ data: result[0], status: true });
          } else {
            res.send({ status: false });
          }
        }
      );
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getEmployeeProgramAlerts");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/** */
async function getDocumentsFiles(req, res) {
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
        "CALL `get_documents_files` (?,?,?,?,?,?)",
        [
          req.body.employeeId,
          // req.body.candidateId,
          req.body.candidateId === 0 ? null : req.body.candidateId,
          req.body.moduleId,
          req.body.filecategory ? req.body.filecategory : null,
          req.body.requestId,
          req.body.status,
        ],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getDocumentsFiles");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs = errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ status: true, data: result[0] });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getDocumentsFiles");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/** error logs */
function errorLogs(errorLogArray) {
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

/** */
async function validateReportingManager(req, res) {
  companyNameData = [];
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
        "CALL `validate_reporting_manager` (?)",
        [JSON.parse(req.params.eid)],
        async function (err, result, fields) {
          if (err) {
            console.log("validate_reporting_manager-err--", err);
            setErrorLogs(apiType, "validate_reporting_manager", "GET", req.params, err.sqlMessage, null, companyName);
            res.send({ status: 500, data: 'Internal server error' });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0][0].validity, status: true });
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
    setErrorLogs(apiType, "validate_reporting_manager", "GET", req.params, e.message, null, companyName);
  }
}

/** separation mail to manager */

function separationRequestEmail(mailData) {
  let releavedate =
    (new Date(mailData.original_relieving_date).getDate() < 10
      ? "0" + new Date(mailData.original_relieving_date).getDate()
      : new Date(mailData.original_relieving_date).getDate()) +
    "-" +
    (new Date(mailData.original_relieving_date).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.original_relieving_date).getMonth() + 1)
      : new Date(mailData.original_relieving_date).getMonth() + 1) +
    "-" +
    new Date(mailData.original_relieving_date).getFullYear();
  let resigndate =
    (new Date(mailData.applied_date).getDate() < 10
      ? "0" + new Date(mailData.applied_date).getDate()
      : new Date(mailData.applied_date).getDate()) +
    "-" +
    (new Date(mailData.applied_date).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.applied_date).getMonth() + 1)
      : new Date(mailData.applied_date).getMonth() + 1) +
    "-" +
    new Date(mailData.applied_date).getFullYear();
  let exitdate =
    (new Date(mailData.requested_relieving_date).getDate() < 10
      ? "0" + new Date(mailData.requested_relieving_date).getDate()
      : new Date(mailData.requested_relieving_date).getDate()) +
    "-" +
    (new Date(mailData.requested_relieving_date).getMonth() + 1 < 10
      ? "0" + (new Date(mailData.requested_relieving_date).getMonth() + 1)
      : new Date(mailData.requested_relieving_date).getMonth() + 1) +
    "-" +
    new Date(mailData.requested_relieving_date).getFullYear();
  try {
    let email = mailData.emailData.rm_email;
    var transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com", // hostname
      secureConnection: false, // TLS requires secureConnection to be false
      port: 587, // port for secure SMTP
      tls: {
        ciphers: "SSLv3",
      },
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./config/secrets")("SMTP_PASSWORD"),
      },
    });
    var html = `<html>
       <head>
       <title>Separation Request</title></head>
       <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
       <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
     
       <p style="color:black">Dear ${mailData.emailData.rm_name},</p>
   
       <p style="color:black">I am writing to inform you that I have submitted my separation through the HR system. Please find the details corresponding to my resignation below: </p>
       <p style="color:black"><b>Emp ID: </b>${mailData.emailData.employee_id}</p>
       <p style="color:black"><b>Emp Name: </b>${mailData.emailData.emp_name}</p>
       <p style="color:black"><b>Date of Request Resignation: </b>${resigndate}</p>
       <p style="color:black"><b>Notice Period: </b>${mailData.notice_period}</p>
       <p style="color:black"><b>Relieving Date: </b>${releavedate}</p>
       <p style="color:black"><b>Request Exit Date: </b>${exitdate}</p>
       <p style="color:black"><b>Reason: </b>${mailData.reasonName}</p>
       <p style="color:black"><b>Notes: </b>${mailData.resg_comment}</p>

       <p style="color:black">I would like to take this opportunity to express my gratitude for the opportunity and experience that I have had while working with ${mailData.emailData.companyname}. I have learned a lot during my tenure here and I am thankful for the support and guidance provided by my colleagues and management. </p>
       <p style="color:black">I will ensure that I complete all formalities as per guidelines on or before my last day of work. Please let me know If anything is required in addition to this.</p>
       <p style="color:black">I solicit your cooperation and thank you for understanding. </p>

        <p style="color:black">Sincerely,<br>${mailData.emailData.emp_name}</p>
        
       <hr style="border: 0; border-top: 3px double #8c8c8c"/>
       </div>
       </body>
       </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      subject:
        "Separation request raised by" + " " + mailData.emailData.emp_name,
      html: html,
    };
    transporter.sendMail(mailOptions, async function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("attendanceRequestEmail :", e);
  }
}

/** separation request approved mail */

function separationRequestApprovedEmail(value) {
  let releavedate =
    (new Date(value.original_relieving_date).getDate() < 10
      ? "0" + new Date(value.original_relieving_date).getDate()
      : new Date(value.original_relieving_date).getDate()) +
    "-" +
    (new Date(value.original_relieving_date).getMonth() + 1 < 10
      ? "0" + (new Date(value.original_relieving_date).getMonth() + 1)
      : new Date(value.original_relieving_date).getMonth() + 1) +
    "-" +
    new Date(value.original_relieving_date).getFullYear();
  let resigndate =
    (new Date(value.applied_date).getDate() < 10
      ? "0" + new Date(value.applied_date).getDate()
      : new Date(value.applied_date).getDate()) +
    "-" +
    (new Date(value.applied_date).getMonth() + 1 < 10
      ? "0" + (new Date(value.applied_date).getMonth() + 1)
      : new Date(value.applied_date).getMonth() + 1) +
    "-" +
    new Date(value.applied_date).getFullYear();
  let exitdate =
    (new Date(value.requested_relieving_date).getDate() < 10
      ? "0" + new Date(value.requested_relieving_date).getDate()
      : new Date(value.requested_relieving_date).getDate()) +
    "-" +
    (new Date(value.requested_relieving_date).getMonth() + 1 < 10
      ? "0" + (new Date(value.requested_relieving_date).getMonth() + 1)
      : new Date(value.requested_relieving_date).getMonth() + 1) +
    "-" +
    new Date(value.requested_relieving_date).getFullYear();
  try {
    let email = value.emailData.emp_email;
    var transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com", // hostname
      secureConnection: false, // TLS requires secureConnection to be false
      port: 587, // port for secure SMTP
      tls: {
        ciphers: "SSLv3",
      },
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./config/secrets")("SMTP_PASSWORD"),
      },
    });
    var html = `<html>
       <head>
       <title>Separation Request Approve</title></head>
       <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
       <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
     
       <p style="color:black">Dear ${value.emailData.emp_name},</p>
   
       <p style="color:black">Your resignation request has been approved. Please find the notice period and other details below:</p>
      
       <p style="color:black"><b>Emp ID: </b>${value.emailData.employee_id}</p>
       <p style="color:black"><b>Emp Name: </b>${value.emailData.emp_name}</p>
       <p style="color:black"><b>Date of Request Resignation: </b>${resigndate}</p>
       <p style="color:black"><b>Notice Period: </b>${value.notice_period}</p>
       <p style="color:black"><b>Relieving Date: </b>${releavedate}</p>
       <p style="color:black"><b>Request Exit Date: </b>${exitdate}</p>
       <p style="color:black"><b>Notes: </b>${value.approver_comment}</p>

       <p style="color:black">Thank you for your contributions to the company during your tenure. Your hard work and dedication have been greatly appreciated.</p>
       <p style="color:black">We wish you all the best for your future endeavors.</p>
         <p style="color:black">Sincerely,<br>${value.emailData.rm_name}</p>
       <hr style="border: 0; border-top: 3px double #8c8c8c"/>
       </div>
       </body>
       </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      subject:
        "Separation request approved  by" + " " + value.emailData.rm_name,
      html: html,
    };
    transporter.sendMail(mailOptions, async function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("separationRequestApprovedEmail :", e);
  }
}

/** separation request rejected mail */

function separationRequestRejectedEmail(value) {
  try {
    let email = value.emailData.emp_email;
    var transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com", // hostname
      secureConnection: false, // TLS requires secureConnection to be false
      port: 587, // port for secure SMTP
      tls: {
        ciphers: "SSLv3",
      },
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./config/secrets")("SMTP_PASSWORD"),
      },
    });
    var html = `<html>
       <head>
       <title>Separation Request reject</title></head>
       <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
       <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
     
       <p style="color:black">Dear ${value.emailData.emp_name},</p>
   
       <p style="color:black">We respect your decision, but I am unable to accept your resignation immediately.  I would like to discuss your concerns about leaving the organization. Based on mutual discussion we can come to the conclusion regarding your resignation. </p>

        <p style="color:black">Thank you for your cooperation.</p>

        <p style="color:black">Sincerely,<br>${value.emailData.rm_name}</p>
       
       <hr style="border: 0; border-top: 3px double #8c8c8c"/>
       </div>
       </body>
       </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      subject: "Separation request rejected by" + " " + value.emailData.rm_name,
      html: html,
    };
    transporter.sendMail(mailOptions, async function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("separationRequestRejectedEmail :", e);
  }
}
async function setEmployeeExcelData(req, res) {
  try {
    const companyName = req.body.companyName;
    const value = req.body;
    const parameters = [JSON.stringify(req.body)];

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'set_upload_employees(?)',
      parameters,
      procedureName: 'set_upload_employees',
      methodType: 'POST',
      apiType
    });

    if (success && result && result[0].length > 0) {
      res.send({ status: true, data: result[0] });
    } else if (success) {
      res.status(200).send({ status: false, message: no_response });
    }
  } catch (e) {
    setErrorLogs(apiType, "set_upload_employees", "POST", JSON.stringify(req.body), e.message, null, req.params.companyName);
    return res.status(500).send({ status: false, message: catch_error });
  }

}

//
async function preonboardingSetDocumentOrImageForEMS(req, res) {
  //** for local deployment */
  if (con_params.tag !== "production") {
    try {
      let emailData;
      file = req.files.file;
      var localPath = JSON.parse(req.body.info);
      var folderName = localPath.filepath;
      let dataa = JSON.parse(JSON.stringify(folderName));
      if (req.body.email != undefined) {
        emailData = JSON.parse(req.body.email);
      }
      try {
        if (!fs.existsSync(folderName)) {
          fs.mkdirSync(dataa, { recursive: true });
          file.mv(
            path.resolve(__dirname, dataa, localPath.filename),
            function (error) {
              if (error) {
                res.send({ status: false });
              } else {
                res.send({
                  status: true,
                  message: "Image Uploaded Succesfully",
                });
              }
            }
          );
        } else {
          try {
            file.mv(
              path.resolve(__dirname, folderName, localPath.filename),
              async function (error) {
                if (error) {
                  res.send({ status: false });
                  let errorLogArray = [];
                  let companyName = req.params.companyName;
                  let dbName = await getDatebaseName(companyName);
                  errorLogArray.push("EMSAPI");
                  errorLogArray.push("setDocumentOrImageForEMS");
                  errorLogArray.push("POST");
                  errorLogArray.push(JSON.stringify(req.body));
                  errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
                  errorLogArray.push(null);
                  errorLogArray.push(companyName);
                  errorLogArray.push(dbName);
                  errorLogs(errorLogArray);
                } else {
                  res.send({
                    status: true,
                    message: "Image Uploaded Succesfully",
                  });
                }
              }
            );
          } catch (err) {
            res.send({ status: false });
            let companyName = req.params.companyName;
            let dbName = await getDatebaseName(companyName);
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("preonboardingSetDocumentOrImageForEMS");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(e.message);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
          }
        }
      } catch (e) {
        res.send({ status: false });
        let companyName = req.body.companyName;
        let dbName = await getDatebaseName(companyName);
        let errorLogArray = [];
        errorLogArray.push("EMSAPI");
        errorLogArray.push("preonboardingSetDocumentOrImageForEMS");
        errorLogArray.push("POST");
        errorLogArray.push(JSON.stringify(req.body));
        errorLogArray.push(e.message);
        errorLogArray.push(null);
        errorLogArray.push(companyName);
        errorLogArray.push(dbName);
        errorLogs(errorLogArray);
      }
    } catch (e) {
      res.send({ status: false });
      let companyName = req.body.companyName;
      let dbName = await getDatebaseName(companyName);
      let errorLogArray = [];
      errorLogArray.push("EMSAPI");
      errorLogArray.push("preonboardingSetDocumentOrImageForEMS");
      errorLogArray.push("POST");
      errorLogArray.push(JSON.stringify(req.body));
      errorLogArray.push(e.message);
      errorLogArray.push(null);
      errorLogArray.push(companyName);
      errorLogArray.push(dbName);
      errorLogs(errorLogArray);
    }
  }
  /**For AWS Documents */
  if (con_params.tag === "production") {
    try {
      let emailData;
      file = req.files.file;
      var localPath = JSON.parse(req.body.info);
      var folderName = localPath.filepath;
      if (req.body.email != undefined) {
        emailData = JSON.parse(req.body.email);
      }
      try {
        const params = {
          Bucket: folderName, //format:spryple/core
          Key: localPath.filename, // file will be saved as testBucket/contacts.csv
          Body: file.data,
        };
        s3.upload(params, function (error, data) {
          if (error) {
            res.send({ status: false });
          } else {
            res.send({ status: true, message: "Image Uploaded Succesfully" });
            if (req.body.data != "Approved") {
              if (
                emailData &&(emailData.rm_email != "" || emailData.rm_name != null)
              ){
                documentApprovalEmailToHR(emailData);
              }
            }
          }
        });
      } catch (err) {
        console.error(err);
        res.send({ status: false });
      }
    } catch (e) {
      console.log("setDocumentOrImageForEMS:", e);
      res.send({ status: false });
    }
  }
}

/** terminated Employee status update */
async function updateEmployeeTerminationStatus(req, res) {
  companyNameData = [];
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
        "CALL `update_employee_termination_status` (?)",
        [req.body.empId],
        async function (err, result, fields) {
          if (err) {
            console.log("termination_cl_error--", err);
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("updateEmployeeTerminationStatus");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0][0].validity, status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("updateEmployeeTerminationStatus");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs = errorLogs(errorLogArray);
  }
}

/** separation pending checklist */
async function separtionSetEmployeeChecklists(req, res) {
  try {
    let mailData = req.body.emaildata;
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
        "CALL `set_employee_checklists` (?,?,?,?,?,?,?,?)",
        [
          JSON.stringify(req.body.cid),
          req.body.eid,
          req.body.did,
          req.body.cmmt,
          req.body.status,
          req.body.fstatus,
          req.body.category,
          req.body.actionBy,
        ],
        async function (err, result, fields) {
          if (err) {
            console.log("separtion Set Employee Checklists-err-", err);
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("separtionSetEmployeeChecklists");
            errorLogArray.push("POST");
            errorLogArray.push(JSON.stringify(req.body));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result[0][0].successstate == 0) {
              res.send({ status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.body.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("separtionSetEmployeeChecklists");
    errorLogArray.push("POST");
    errorLogArray.push(JSON.stringify(req.body));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/** getFinanceManagersList */
async function getFinanceManagersList(req, res) {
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
        "CALL `get_finance_managers` (?)",
        [req.body.isfinance],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getFinanceManagersList");
            errorLogArray.push("POST");
            errorLogArray.push(req.body);
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getFinanceManagersList");
    errorLogArray.push("POST");
    errorLogArray.push(req.body);
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

/** getHRManagersList */
async function getHRManagersList(req, res) {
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
        "CALL `get_hr_managers` (?)",
        [req.body.ishrmanager],
        async function (err, result, fields) {
          if (err) {
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getHRManagersList");
            errorLogArray.push("POST");
            errorLogArray.push(req.body);
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false, Message: "Database Name is missed" });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getHRManagersList");
    errorLogArray.push("POST");
    errorLogArray.push(req.body);
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getDepartmentsForReportingManagers(req, res) {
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
        "CALL `get_departments_for_reporting_managers` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            console.log("get_departments_for_reporting_managers--error-", err);
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getDepartmentsForReportingManagers");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getDepartmentsForReportingManagers");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}


async function sendEmailToEmployeeCandidateDetails(emailData, candidate_id, origin_url) {
  let mail_status = { status: false, message: 'error' };
  let nodemailer_options = await connection.getSpryple_mail_options();
  var transporter = nodemailer.createTransport(nodemailer_options);
  let cname = emailData.cname;
  let hrMailId = 'hr@spryple.com';  // TODO - Need to add in the mail
  var token = Buffer.from(
    JSON.stringify({
      companyName: emailData.companyName,
      candidateId: candidate_id,
      email: emailData.personal_email,
      date: new Date(),
      loginToken: emailData.loginToken,
    })
  ).toString("base64");

  var url = origin_url + "/#/" + "pre-onboarding/" + token;

  let mname = emailData.middlename != null ? emailData.middlename : " ";
  var name = emailData.firstname + " " + mname + " " + emailData.lastname;
  var html = `<html>
            <head>
            <title>Candidate Form</title></head>
            <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
            <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
            <p style="color:black">Dear ${name},</p>
            <p style="color:black"> We are excited to have you aboard and look forward to working with you. Click on the link below, fill your details, and submit the form ASAP.<b></b></p>
            <p style="color:black"> Please make it a note that, the below link can be deactivated in 24 Hours.</p>
            <p style="color:black"> <a href="${url}" >${url} </a></p>   
            <p style="color:black"> If you experience any issues when accessing the above link, please reach our HR team.  </p>  
            <p style="color:black">Thank you!</p>
            <p style="color:black">Human Resources Team.</p>
            <hr style="border: 0; border-top: 3px double #8c8c8c"/>
            </div></body>
            </html> `;
  var mailOptions = {
    from: nodemailer_options.auth.user,
    to: emailData.personal_email,
    subject: `Welcome to ${cname}`,
    html: html,
  };
  transporter.sendMail(mailOptions, function (error, info) {
    if (error) console.log(error);
    else mail_status.status = true;
    return mail_status;
  });
}

/** send email to employee about offer letter */
async function sendEmailToEmployeeAboutOfferLetter(edata, candidate_id) {
  let mail_status = { status: false, message: 'error', mail_results: null };
  try {
    let toEmail = edata.personal_email;
    let cname = edata.cname;
    let mname = edata.middlename != null ? edata.middlename : " ";
    var fullname = edata.firstname + " " + mname + " " + edata.lastname;
    let doj = new Date(edata.dateofjoin);
    let joiningDate = (doj.getDate() < 10 ? "0" + doj.getDate() : doj.getDate()) + "-" + (doj.getMonth() + 1 < 10 ? "0" + (doj.getMonth() + 1) : doj.getMonth() + 1) + "-" + doj.getFullYear();
    let nodemailer_options = await connection.getSpryple_mail_options();

    var transporter = nodemailer.createTransport(nodemailer_options);
    var html = `
                      <html>
                          <head>
                          <title> Offer Letter </title></head>
                          <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A;font-size: 14px;">
                          <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">

                          <p style="color:black"> Dear ${fullname}, </p>

                          <p style="color:black"> Congratulations!!! </p>

                          <p style="color:black"> We are delighted to extend an offer of employment to you on behalf of
                           <b>${cname}</b>. Following our recent discussions, we are pleased to welcome you to our esteemed 
                           organization. </p>
                          
                          <p style="color:black"> Your joining date is <strong> ${joiningDate}</strong>, subject to the successful 
                          completion of a pre-employment background check and the signing of our standard confidentiality agreements. 
                          Further details regarding onboarding procedures and relevant asset information will be provided to you 
                          after joining the organization. 
                          </p>

                          <p style="color:black"> This appointment marks the beginning of an exciting journey together, and we are confident that your 
                          expertise and contributions will greatly benefit our organization. 
                          </p>
                          
                          <p style="color:black"> Congratulations once again on your appointment! We are eagerly looking forward to the opportunity 
                          to work together with you. 
                          </p>
                          
                          <table style="font-family: Arial, sans-serif; font-size: 14px; color: #333;" width="400" cellpadding="0" cellspacing="0">
                             <tr>
                               <td>
                               <p style="margin: 0;">Warm regards,</p>
                             <p style="margin: 0;"><strong>HR Team</strong></p>
                             <p style="margin: 0;">${cname}</p>
                                 </td>
                             </tr>
                            </table>
                          
                      <hr style="border: 0; border-top: 3px double #8c8c8c"/>
                          </div>
                          </body>
                          </html> `;

    var mailOptions = {
      from: nodemailer_options.auth.user,
      to: toEmail,
      subject: "Employment Offer from" + " " + cname,
      html: html,
    };

    let mail_info = await transporter.sendMail(mailOptions);

    console.log("Mail response:", mail_info.response);
    if (mail_info.rejected && mail_info.rejected.length > 0) {
      console.log('Mail id rejected.')
    } else if (mail_info.accepted && mail_info.accepted.length > 0) {
      mail_status.status = true;
      let mail_results = await common.execProcedureOnDb('set_new_hire_offer_letter_status', { candidate_id: candidate_id }, edata.companyName);
      mail_status.mail_results = mail_results;
      return mail_status;
    }
  } catch (e) {
    common.setErrorLogs(apiType, 'sendEmailToEmployeeAboutOfferLetter', 'POST', edata, e.message, null, edata.companyName, null);
    console.log("sendEmailToEmployeeAboutOfferLetter :", e, edata.companyName);
    return mail_status;
  }
}

/** send email to employee about offer letter - old*/
function sendEmailToEmployeeAboutOfferLetter_old(edata) {
  try {
    let toEmail = edata.personal_email;
    let companyName = edata.cname;
    let mname = edata.middlename != null ? edata.middlename : " ";
    var fullname = edata.firstname + " " + mname + " " + edata.lastname;
    let joiningDate =
      (new Date(edata.dateofjoin).getDate() < 10
        ? "0" + new Date(edata.dateofjoin).getDate()
        : new Date(edata.dateofjoin).getDate()) +
      "-" +
      (new Date(edata.dateofjoin).getMonth() + 1 < 10
        ? "0" + (new Date(edata.dateofjoin).getMonth() + 1)
        : new Date(edata.dateofjoin).getMonth() + 1) +
      "-" +
      new Date(edata.dateofjoin).getFullYear();
    var transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com", // hostname
      secureConnection: false, // TLS requires secureConnection to be false
      port: 587, // port for secure SMTP
      tls: {
        ciphers: "SSLv3",
      },
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./config/secrets")("SMTP_PASSWORD"),
      },
    });
    var html = `
                      <html>
                          <head>
                          <title> Offer Letter </title></head>
                          <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A;font-size: 14px;">
                          <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">

                          <p style="color:black"> Dear ${fullname}, </p>

                          <p style="color:black"> Congratulations!!! </p>

                          <p style="color:black"> We are delighted to extend an offer of employment to you on behalf of
                           <b>${companyName}</b>. Following our recent discussions, we are pleased to welcome you to our esteemed 
                           organization. </p>
                          
                          <p style="color:black"> Your joining date is <strong> ${joiningDate}</strong>, subject to the successful 
                          completion of a pre-employment background check and the signing of our standard confidentiality agreements. 
                          Further details regarding onboarding procedures and relevant asset information will be provided to you 
                          after joining the organization. 
                          </p>

                          <p style="color:black"> This appointment marks the beginning of an exciting journey together, and we are confident that your 
                          expertise and contributions will greatly benefit our organization. 
                          </p>
                          
                          <p style="color:black"> Congratulations once again on your appointment! We are eagerly looking forward to the opportunity 
                          to work together with you. 
                          </p>
                          
                          <table style="font-family: Arial, sans-serif; font-size: 14px; color: #333;" width="400" cellpadding="0" cellspacing="0">
                             <tr>
                               <td>
                               <p style="margin: 0;">Warm regards,</p>
                             <p style="margin: 0;"><strong>HR Team</strong></p>
                             <p style="margin: 0;">${companyName}</p>
                                 </td>
                             </tr>
                            </table>
                          
                      <hr style="border: 0; border-top: 3px double #8c8c8c"/>
                          </div>
                          </body>
                          </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: toEmail,
      subject: "Employment Offer from" + " " + companyName,
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("sendEmailToEmployeeAboutOfferLetter :", e);
  }
}

function reportingManagerUpdateMail(mailData) {
  let empName =
    mailData.firstname + " " + mailData.middlename + " " + mailData.lastname;
  let empMail = mailData.officeemail;
  let rmName = mailData.reportingManagerName;
  let cdate = mailData.currentDate;

  try {
    let email = empMail;
    var transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com", // hostname
      secureConnection: false, // TLS requires secureConnection to be false
      port: 587, // port for secure SMTP
      tls: {
        ciphers: "SSLv3",
      },
      auth: {
        user: "no-reply@spryple.com",
        pass: require("./config/secrets")("SMTP_PASSWORD"),
      },
    });

    var url = global_url + "Login";
    var html = `<html>
      <head>
      <title>New Reporting Manager</title></head>
      <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
      <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">
    
      <p style="color:black">Hi ${empName},</p>
  
      <p style="color:black">We would like to inform you about an important update regarding your reporting structure within our organization.</p>
     
            <p style="color:black">
            Effective from  ${cdate},  ${rmName} will be your new reporting manager.  ${rmName}
            brings a wealth of experience and a fresh perspective that we are confident will benefit your professional growth and 
            our team’s success.
            </p>
     
                        <p style="color:black">
           Starting from ${cdate}, please direct your reports, questions, and project updates to ${rmName}.
            </p>

           <p style="color:black">
          Thank you for your attention to this matter. If you have any questions or need further clarification, please feel free to contact
           </p>

       <p style="color:black">Best regards,</p>
       <p style="color:black"><b>HR Department</b></p>
      </div>
    </body>
  </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      // cc: reportingemail != null ? reportingemail : "",
      subject: "New Reporting Manager",
      html: html,
    };
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Failed To Sent  Mail", error);
      } else {
        console.log("Mail Sent Successfully");
      }
    });
  } catch (e) {
    console.log("reportingManagerUpdateMail :", e);
  }
}

async function getDesignationDepartmentMappingEnabledFlag(req, res) {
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
        "CALL `get_designation_department_mapping_enabled_flag` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            console.log(
              "get_designation_department_mapping_enabled_flag--error-",
              err
            );
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getDesignationDepartmentMappingEnabledFlag");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getDesignationDepartmentMappingEnabledFlag");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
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

async function getTerminationBackdatedDatesValues(req, res) {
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
        "CALL `get_termination_backdated_dates_values` ()",
        [],
        async function (err, result, fields) {
          if (err) {
            console.log("get_termination_backdated_dates_values-err--", err);
            setErrorLogs(apiType, "get_termination_backdated_dates_values", "GET", req.body, err.sqlMessage, null, companyName);
            res.send({ status: 500, data: 'Internal server error' });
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
    setErrorLogs(apiType, "get_termination_backdated_dates_values", "POST", req.body, e.message, null, companyName);
  }

  //  try {
  //   let companyName = req.body.companyName;
  //   let dbName = await getDatebaseName(companyName);
  //   var listOfConnections = {};
  //   if (dbName) {
  //     listOfConnections = connection.checkExistingDBConnection(companyName);
  //     if (!listOfConnections.succes) {
  //       listOfConnections[companyName] = await connection.getNewDBConnection(
  //         companyName,
  //         dbName
  //       );
  //     }
  //     listOfConnections[companyName].query(
  //       "CALL `get_termination_backdated_dates_values` ()",
  //       [req.body.ishrmanager],
  //       async function (err, result, fields) {
  //         if (err) {
  //           let errorLogArray = [];
  //           errorLogArray.push("EMSAPI");
  //           errorLogArray.push("getHRManagersList");
  //           errorLogArray.push("POST");
  //           errorLogArray.push(req.body);
  //           errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
  //           errorLogArray.push(null);
  //           errorLogArray.push(companyName);
  //           errorLogArray.push(dbName);
  //           errorLogs(errorLogArray);
  //           res.send({ status: false });
  //         } else {
  //           if (result && result.length > 0) {
  //             res.send({ data: result[0], status: true });
  //           } else {
  //             res.send({ status: false });
  //           }
  //         }
  //       }
  //     );
  //   } else {
  //     res.send({ status: false, Message: "Database Name is missed" });
  //   }
  // } catch (e) {
  //   let companyName = req.params.companyName;
  //   let dbName = await getDatebaseName(companyName);
  //   let errorLogArray = [];
  //   errorLogArray.push("EMSAPI");
  //   errorLogArray.push("getHRManagersList");
  //   errorLogArray.push("POST");
  //   errorLogArray.push(req.body);
  //   errorLogArray.push(e.message);
  //   errorLogArray.push(null);
  //   errorLogArray.push(companyName);
  //   errorLogArray.push(dbName);
  //   errorLogs(errorLogArray);
  // } 
}


// Resigned Employees report
async function getResignedEmployees(req, res) {
  try {
    let companyName = req.body.companyName;
    //  console.log('companyName:', companyName, req.body);

    // Get Database Name
    let dbName = await getDatebaseName(companyName);
    if (!dbName) {
      return res.send({ status: false, message: "Database Name is missing" });
    }

    // Check and Establish DB Connection
    var listOfConnections = connection.checkExistingDBConnection(companyName);
    if (!listOfConnections.succes) {
      listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
    }

    // Call Stored Procedure
    listOfConnections[companyName].query(
      "CALL `get_resignation_report`(?, ?, ?)",
      [req.body.location_id, req.body.manager_employee_id, req.body.calendar_date],
      async function (err, result, fields) {
        if (err) {
          console.log("data", [req.body.branch_city, req.body.manager_id, req.body.resignation_date]);

          console.error("get_resignation_report - error:", err);
          setErrorLogs(
            apiType, "get_resignation_report", "POST",
            req.body, err.sqlMessage, null, companyName
          );
          return res.send({ status: 500, data: 'Internal server error' });
        }

        if (result && result.length > 0) {
          res.send({ data: result[0], status: true });
        } else {
          res.send({ status: false, data: 'No data found' });
        }
      }
    );
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(
      apiType, "get_resignation_report", "POST",
      req.body, e.message, null, companyName
    );
    res.send({ status: false, message: "An error occurred" });
  }
}


// Termination employees report
async function getTerminationReport(req, res) {
  try {
    let companyName = req.body.companyName;
    //  console.log('companyName:', companyName, req.body);

    let dbName = await getDatebaseName(companyName);
    if (!dbName) {
      return res.send({ status: false, message: "Database Name is missing" });
    }

    var listOfConnections = connection.checkExistingDBConnection(companyName);
    if (!listOfConnections.succes) {
      listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
    }


    listOfConnections[companyName].query(
      "CALL `get_termination_report`(?, ?, ?)",
      [req.body.location_id, req.body.manager_employee_id, req.body.calendar_date],
      // [req.body.branch_city, req.body.manager_id, req.body.termination_date],
      async function (err, result, fields) {
        if (err) {
          console.log("data", [req.body.branch_city, req.body.manager_id, req.body.termination_date]);

          console.error("get_termination_report - error:", err);
          setErrorLogs(
            apiType, "get_termination_report", "POST",
            req.body, err.sqlMessage, null, companyName
          );
          return res.send({ status: 500, data: 'Internal server error' });
        }

        if (result && result.length > 0) {
          res.send({ data: result[0], status: true });
        } else {
          res.send({ status: false, data: 'No data found' });
        }
      }
    );
  } catch (e) {
    let companyName = req.body.companyName;
    setErrorLogs(
      apiType, "get_termination_report", "POST",
      req.body, e.message, null, companyName
    );
    res.send({ status: false, message: "An error occurred" });
  }
}

/**deleteFaceFromCollection */
async function deleteFaceFromCollection(imagedata) {
  try {

    let collectionId = imagedata.companyName;
    let faceId = imagedata.empid.toString();
    const params = {
      CollectionId: collectionId, // The ID of the face collection
      FaceIds: [faceId], // The FaceId(s) to delete from the collection
    };
    const credentials = new AWS.SharedIniFileCredentials({ profile: 'sprypleadmin-general' });
    AWS.config.credentials = credentials;
    AWS.config.update({ region: 'ap-south-1' });
    // const client = new AWS.Rekognition();
    const rekognition = new AWS.Rekognition();

    rekognition.listFaces({
      CollectionId: collectionId,
      MaxResults: 4000  // Adjust if you have more faces
    }, async (err, data) => {
      if (err) {
        console.error('Error listing faces:', err);
      } else {
        // Find the face associated with the external ID
        const face = data.Faces.find(face => face.ExternalImageId === faceId);

        if (face) {
          //  console.log('Found face to delete:', face.FaceId);

          // Now delete the face using the FaceId
          // await deleteFace(face.FaceId);
          const params = {
            CollectionId: collectionId, // The ID of the face collection
            FaceIds: [face.FaceId], // The FaceId(s) to delete from the collection
          };
          const data = await rekognition.deleteFaces(params).promise();
          let bucketName = "spryplelite" + imagedata.companyName.toLowerCase();
          let employeeId = imagedata.empid.toString();



          const deleteParams = {
            Bucket: bucketName,
            Key: employeeId,
          };

          // Delete the object
          s3.deleteObject(deleteParams, async (deleteErr, deleteData) => {
            if (deleteErr) {
              console.log("not deteted")
              //  console.error('Error deleting object from S3:', deleteErr);
            }
            else {
              console.log("not deteted")
            }
          });
        } else {
          console.log('No face found with the external ID:', faceId);
        }
      }
    });
  } catch (error) {
    console.error('Error deleting faces:', error);
  }
}

async function getEmployeeDetails(req, res) {
  try {
    let companyName = req.params.companyName;
    let empId = req.params.empId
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
        "CALL `get_employee_details` (?)",
        [empId],
        async function (err, result, fields) {
          if (err) {
            console.log("get_employee_details--error-", err);
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("get_employee_details");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("get_employee_details");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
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
          console.error(`[executeProcedure] CALL ${procedure} => errno:${err.errno} sqlMessage:${err.sqlMessage}`);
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
    if (methodType == 'POST') {
      setErrorLogs(apiType, procedureName, methodType, req.body, error.message, null, companyName);
    } else {
      setErrorLogs(apiType, procedureName, methodType, req.params, error.message, null, companyName);
    }
    res.status(500).send({ status: false, message: catch_error });
    return { success: false };
  }
}

async function getFilesMasterData(info, dbName, companyName) {
  try {
    let listOfConnections = connection.checkExistingDBConnection(companyName);
    if (!listOfConnections.succes) {
      listOfConnections[companyName] = await connection.getNewDBConnection(
        companyName,
        dbName
      );
    }
    const result = await queryPromise(
      listOfConnections[companyName],
      "CALL `get_files_master` (?,?,?,?,?,?)",
      [
        info.employeeId,
        info.candidateId,
        info.moduleId,
        info.filecategory,
        info.requestId,
        info.status,
      ]
    );

    if (result && result.length > 0 && result[0] && result[0].length > 0) {
      return result[0][0]; // Return the first metadata object
    }
    return null;
  } catch (err) {
    // Log the error but don't crash or stop the whole process
    console.error("getFilesMasterData error:", err);
    return null;
  }
}

async function getProfileImageData(imageInfo) {
  return new Promise(async (resolve) => {
    try {
      if (con_params.tag === "production") {
        // AWS S3 Logic
        const params = {
          Bucket: imageInfo.filepath,
          Key: imageInfo.filename,
        };
        s3.getObject(params, function (err, data) {
          if (err) {
            resolve(null); // Return null on S3 error
          } else {
            // Convert Buffer to Base64 String
            const base64String = data.Body.toString('base64');
            resolve('data:image/png;base64,' + base64String);
          }
        });
      } else {
        // Local File System Logic
        const folderName = imageInfo.filepath;
        fs.readFile(folderName + imageInfo.filename, function (err, result) {
          if (err) {
            resolve(null); // Return null on file read error
          } else {
            // Convert Buffer to Base64 String
            const base64String = result.toString('base64');
            resolve('data:image/png;base64,' + base64String);
          }
        });
      }
    } catch (e) {
      console.error("getProfileImageData error:", e);
      resolve(null);
    }
  });
}

async function getSectionsForDepartment(req, res) {
  try {
    let companyName = req.params.companyName;
    let deptId = req.params.deptId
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
        "CALL `get_sections_for_department` (?)",
        [deptId],
        async function (err, result, fields) {
          if (err) {
            console.log("get_sections_for_department--error-", err);
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("get_employee_details");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("get_sections_for_department");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getEmployeesDetailsBySearch(req, res) {
  try {
    const { companyName, search, search_by } = req.body;
    //  console.log("Search Request:", req.body);

    if (!companyName) {
      return res.send({ status: false, message: "Company name is missing" });
    }

    if (!search || search.length < 3) {
      return res.send({
        status: false,
        message: "Minimum 3 characters required for search"
      });
    }

    const dbName = await getDatebaseName(companyName);
    if (!dbName) {
      return res.send({ status: false, message: "Database Name is missing" });
    }

    let listOfConnections = connection.checkExistingDBConnection(companyName);
    if (!listOfConnections.succes) {
      listOfConnections[companyName] =
        await connection.getNewDBConnection(companyName, dbName);
    }

    listOfConnections[companyName].query(
      "CALL `get_employees_details_by_search`(?, ?)",
      [search, search_by],
      async (err, result) => {
        if (err) {
          console.error("get employees details by search error:", err);

          setErrorLogs(
            apiType,
            "get_employees_details_by_search",
            "POST",
            req.body,
            err.sqlMessage,
            null,
            companyName
          );

          return res.send({ status: 500, message: "Internal server error" });
        }

        if (result && result.length > 0 && result[0].length > 0) {
          return res.send({ status: true, data: result[0] });
        } else {
          return res.send({ status: false, data: [] });
        }
      }
    );
  } catch (e) {
    setErrorLogs(
      apiType,
      "get_employees_details_by_search",
      "POST",
      req.body,
      e.message,
      null,
      req.body.companyName
    );

    return res.send({ status: false, message: "An error occurred" });
  }
}
async function getAllEmployeeTerminations(req, res) {
  try {
    let companyName = req.params.companyName;

    if (!companyName) {
      return res.send({ status: false, message: "Company name is missing" });
    }

    const dbName = await getDatebaseName(companyName);
    if (!dbName) {
      return res.send({ status: false, message: "Database Name is missing" });
    }

    let listOfConnections = connection.checkExistingDBConnection(companyName);
    if (!listOfConnections.succes) {
      listOfConnections[companyName] =
        await connection.getNewDBConnection(companyName, dbName);
    }

    listOfConnections[companyName].query(
      "CALL `get_all_employees_terminations`();",
      (err, result) => {
        if (err) {
          console.error(err);
          return res.send({ status: false, message: "Internal server error" });
        }

        return res.send({
          status: true,
          data: result?.[0] || []
        });
      }
    );
  } catch (e) {
    return res.send({ status: false, message: e.message });
  }
}
async function getAllEmployeeSResignation(req, res) {
  try {
    let companyName = req.params.companyName;

    if (!companyName) {
      return res.send({ status: false, message: "Company name is missing" });
    }

    const dbName = await getDatebaseName(companyName);
    if (!dbName) {
      return res.send({ status: false, message: "Database Name is missing" });
    }

    let listOfConnections = connection.checkExistingDBConnection(companyName);
    if (!listOfConnections.succes) {
      listOfConnections[companyName] =
        await connection.getNewDBConnection(companyName, dbName);
    }

    listOfConnections[companyName].query(
      "call `get_all_employee_resignation_list`()",
      (err, result) => {
        if (err) {
          console.error(err);
          return res.send({ status: false, message: "Internal server error" });
        }

        return res.send({
          status: true,
          data: result?.[0] || []
        });
      }
    );
  } catch (e) {
    return res.send({ status: false, message: e.message });
  }
}

async function getEmployeesForAdvanceSalary(req, res) {
  let companyName = req.params.companyName;
  try {
    let results = await common.execProcedureOnDb('get_employees_for_advance_salary', { location_id_value: req.params.location_id_value }, companyName);
    if (results.err)
      res.send({ status: false, message: results.err });
    else if (results.result)
      res.send({ data: results.result, status: true });
  }
  catch (e) {
    await common.setErrorLogs(apiType, 'getEmployeesForAdvanceSalary', 'get', req.body, e.message, null, companyName, null);
    res.send({ status: false, Message: e.message });
  }
}
async function validateAletterDownload(req, res) {
  try {
    let companyName = req.params.companyName;
    let empId = req.params.empId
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
        "CALL `validate_aletter_download` (?)",
        [empId],
        async function (err, result, fields) {
          if (err) {
            console.log("validate_aletter_download--error-", err);
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("validate_aletter_download");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result[0], status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("validate_aletter_download");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}


async function getAppointmentLetterData(req, res) {
  try {
    let companyName = req.params.companyName;
    let empId = req.params.empId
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
        "CALL `get_appointment_letter_data` (?)",
        [empId],
        async function (err, result, fields) {
          if (err) {
            console.log("get_appointment_letter_data--error-", err);
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("get_appointment_letter_data");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result, status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("get_appointment_letter_data");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
  }
}

async function getContractLetterData(req, res) {
  try {
    let companyName = req.params.companyName;
    let empId = req.params.empId;
    let dbName = await getDatebaseName(companyName);
    var listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
      }
      listOfConnections[companyName].query(
        "CALL `get_contract_appointment_letter_data` (?)",
        [empId],
        async function (err, result, fields) {
          if (err) {
            console.log("get_contract_appointment_letter_data--error-", err);
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("get_contract_appointment_letter_data");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result, status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    console.error("getContractLetterData error:", e);
    res.send({ status: false });
  }
}

async function getInternLetterData(req, res) {
  try {
    let companyName = req.params.companyName;
    let empId = req.params.empId;
    let dbName = await getDatebaseName(companyName);
    var listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
      }
      listOfConnections[companyName].query(
        "CALL `get_intern_appointment_letter_data` (?)",
        [empId],
        async function (err, result, fields) {
          if (err) {
            console.log("get_intern_appointment_letter_data--error-", err);
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("get_intern_appointment_letter_data");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result, status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    console.error("getInternLetterData error:", e);
    res.send({ status: false });
  }
}

async function setEmployeeterminationExcelData(req, res) {
  try {
    //  console.log("req.body", req.body);
    const companyName = req.params.companyName;
    const actionby = req.body.actionby;
    if (!actionby) {
      return res.status(400).send({
        status: false,
        message: "Employee ID (empid) missing in token"
      });
    }
    const terminationData = JSON.stringify({ termlist: req.body.termlist });
    const parameters = [
      actionby,
      terminationData
    ];
    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: 'set_upload_employee_termination_Resignation(?, ?)',
      parameters,
      procedureName: 'set_upload_employee_termination_Resignation',
      methodType: 'POST',
      apiType
    });

    if (success && result && result[0].length > 0) {
      return res.send({ status: true, data: result[0] });
    }

    return res.status(200).send({
      status: false,
      message: "No response from procedure"
    });

  } catch (e) {

    console.error("UPLOAD ERROR =>", e);

    return res.status(500).send({
      status: false,
      message: "Server error"
    });
  }
}

async function setTemplateChanges(req, res) {
  try {
    const companyName = req.params.companyName;
    const { p_id, termlist } = req.body;
    if (!p_id) {
      return res.status(400).json({
        status: false,
        message: "p_id is required"
      });
    }

    if (!termlist) {
      return res.status(400).json({
        status: false,
        message: "termlist is required"
      });
    }


    const content = termlist.html || termlist.content || termlist;

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: "set_hr_template_content(?, ?)",
      parameters: [p_id, content]
    });

    if (success) {
      return res.json({
        status: true,
        message: "Template updated successfully"
      });
    }

    return res.json({
      status: false,
      message: "Update failed"
    });

  } catch (err) {
    console.error("ERROR:", err);
    return res.status(500).json({
      status: false,
      message: "Server error"
    });
  }
}
async function getTemplateChanges(req, res) {
  try {
    let companyName = req.params.companyName;
    let letterType = req.params.letterType;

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
        "CALL get_hr_letter_templates (?, ?)",
        [letterType, 1],
        async function (err, result, fields) {
          if (err) {
            console.log("get_hr_letter_templates--error-", err);

            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("get_hr_letter_templates");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);

            errorLogs(errorLogArray);

            return res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              return res.send({
                status: true,
                data: result[0]
              });
            } else {
              return res.send({ status: false, data: [] });
            }
          }
        }
      );
    } else {
      return res.send({ status: false });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);

    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("get_hr_letter_templates");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);

    errorLogs(errorLogArray);

    return res.status(500).send({
      status: false,
      message: "Server error"
    });
  }
}

async function upsertHrTemplate(req, res) {
  try {
    const companyName = req.params.companyName;
    const { p_id, p_name, p_type, p_format, p_content, p_desc, p_change, p_user_id } = req.body;

    if (!p_name || !p_type || !p_format || !p_content) {
      return res.status(400).json({ status: false, message: "p_name, p_type, p_format and p_content are required" });
    }

    const { success, result } = await executeProcedure({
      req, res, companyName,
      procedure: "upsert_hr_template(?, ?, ?, ?, ?, ?, ?, ?)",
      parameters: [p_id || null, p_name, p_type, p_format, p_content, p_desc || null, p_change || null, p_user_id || null],
      procedureName: "upsert_hr_template",
      methodType: "POST",
      apiType: "EMSAPI"
    });

    if (success) {
      return res.json({ status: true, data: result[0][0] });
    }
  } catch (err) {
    console.error("upsertHrTemplate error:", err);
    return res.status(500).json({ status: false, message: "Server error" });
  }
}

async function getTemplateWithVariables(req, res) {
  try {
    const companyName = req.params.companyName;
    const templateId = req.params.templateId;

    const { success, result } = await executeProcedure({
      req, res, companyName,
      procedure: "get_template_with_variables(?)",
      parameters: [templateId],
      procedureName: "get_template_with_variables",
      methodType: "GET",
      apiType: "EMSAPI"
    });

    if (success) {
      const template = result[0] && result[0][0] ? result[0][0] : null;
      const variables = result[1] || [];
      if (!template) return res.json({ status: false, data: null });
      return res.json({ status: true, data: { ...template, variables } });
    }
  } catch (err) {
    console.error("getTemplateWithVariables error:", err);
    return res.status(500).json({ status: false, message: "Server error" });
  }
}

async function generateHrLetter(req, res) {
  try {
    const companyName = req.params.companyName;
    const { template_id, employee_id, variable_values, requested_by } = req.body;

    if (!template_id || !employee_id || !requested_by) {
      return res.status(400).json({ status: false, message: "template_id, employee_id and requested_by are required" });
    }

    const variableJson = variable_values ? JSON.stringify(variable_values) : null;

    const { success, result } = await executeProcedure({
      req, res, companyName,
      procedure: "generate_hr_letter(?, ?, ?, ?)",
      parameters: [template_id, employee_id, variableJson, requested_by],
      procedureName: "generate_hr_letter",
      methodType: "POST",
      apiType: "EMSAPI"
    });

    if (success) {
      return res.json({ status: true, data: result[0][0] });
    }
  } catch (err) {
    console.error("generateHrLetter error:", err);
    return res.status(500).json({ status: false, message: "Server error" });
  }
}

async function issueHrLetter(req, res) {
  try {
    const companyName = req.params.companyName;

    const {
      request_id,
      final_content,
      file_path,
      approved_by,
      delivery_mode,
      employee_email,
      pdf_base64,
      pdf_filename,
      candidate_id
    } = req.body;

    // =========================
    // GET LETTER TYPE
    // =========================
    // Example:
    // "Offer Letter — Permanent" => "offer"
    // "Warning Letter — Attendance" => "warning"

    const letter_type = pdf_filename
      ?.trim()
      ?.split("_")[0]
      ?.toLowerCase();

    console.log(`pdf_filename=${pdf_filename} letter_type=${letter_type}`);

    if (!request_id || !final_content || !approved_by) {
      return res.status(400).json({
        status: false,
        message: "request_id, final_content and approved_by are required"
      });
    }

    const { success, result } = await executeProcedure({
      req,
      res,
      companyName,
      procedure: "issue_hr_letter(?, ?, ?, ?, ?)",
      parameters: [
        request_id,
        final_content,
        file_path || null,
        approved_by,
        delivery_mode || 'email'
      ],
      procedureName: "issue_hr_letter",
      methodType: "POST",
      apiType: "EMSAPI"
    });

    if (success) {

      console.log(
        `issueHrLetter: email=${employee_email} pdf_base64_len=${pdf_base64 ? pdf_base64.length : 0
        } filename=${pdf_filename}`
      );

      if (employee_email) {

        switch (letter_type) {

          case "offer":
            sendOfferLetterEmail(
              employee_email,
              pdf_base64,
              pdf_filename
            ).catch(e =>
              console.error("sendOfferLetterEmail error:", e)
            );
            break;

          case "appointment":
            sendAppointmentLetterEmail(
              employee_email,
              pdf_base64,
              pdf_filename
            ).catch(e =>
              console.error("sendAppointmentLetterEmail error:", e)
            );
            break;

          case "relieving":
            sendRelievingLetterEmail(
              employee_email,
              pdf_base64,
              pdf_filename
            ).catch(e =>
              console.error("sendRelievingLetterEmail error:", e)
            );
            break;

          case "termination":
            sendTerminationLetterEmail(
              employee_email,
              pdf_base64,
              pdf_filename
            ).catch(e =>
              console.error("sendTerminationLetterEmail error:", e)
            );
            break;

          case "warning":
            sendWarningLetterEmail(
              employee_email,
              pdf_base64,
              pdf_filename
            ).catch(e =>
              console.error("sendWarningLetterEmail error:", e)
            );
            break;

          default:
            // fallback
            sendHrLetterByEmail(
              employee_email,
              pdf_base64,
              pdf_filename
            ).catch(e =>
              console.error("sendHrLetterByEmail error:", e)
            );
        }
      }

      if (letter_type === 'offer') {
        if (!candidate_id) {
          console.warn("issueHrLetter: offer letter issued but candidate_id missing — offer_letter_sent_on not updated");
        } else {
          common.execProcedureOnDb(
            'set_new_hire_offer_letter_status',
            { candidate_id },
            companyName
          ).catch(e => console.error("set_new_hire_offer_letter_status error:", e));
        }
      }

      return res.json({
        status: true,
        data: result[0][0]
      });
    }

  } catch (err) {
    console.error("issueHrLetter error:", err);

    return res.status(500).json({
      status: false,
      message: "Server error"
    });
  }
}

async function sendHrLetterByEmail(toEmail, pdfBase64, pdfFilename, letter_type, company_name) {
  try {
    if (!toEmail) return;

    const nodemailer_options = await connection.getSpryple_mail_options();
    const transporter = nodemailer.createTransport(nodemailer_options);

    const html = `<html>
      <head><title>${letter_type}</title></head>
      <body style="font-family:'Segoe UI',sans-serif;color:#333;margin:0;padding:0;">
        <div style="max-width:700px;margin:30px auto;border:1px solid #ddd;padding:40px;border-radius:4px;">
          <p>Please find your appointment letter attached to this email.</p>
          <p style="color:#888;font-size:13px;">This is an auto-generated email. Please do not reply.</p>
          <p>Regards,<br/><strong>HR Team</strong></p>
        </div>
      </body>
    </html>`;

    const mailOptions = {
      from: nodemailer_options.auth.user,
      to: toEmail,
      subject: `${letter_type} from ${company_name}`,
      html,
      attachments: []
    };

    if (pdfBase64) {
      mailOptions.attachments.push({
        filename: pdfFilename || `${letter_type}.pdf`,
        content: pdfBase64,
        encoding: 'base64',
        contentType: 'application/pdf'
      });
    }

    const info = await transporter.sendMail(mailOptions);
    console.log(`sendHrLetterByEmail: sent to ${toEmail} — ${info.response}`);
  } catch (e) {
    console.error("sendHrLetterByEmail:", e);
  }
}

async function markLetterSent(req, res) {
  try {
    const companyName = req.params.companyName;
    const { request_id } = req.body;

    console.log(`markLetterSent: request_id=${request_id} companyName=${companyName}`);

    if (!request_id) {
      return res.status(400).json({ status: false, message: "request_id is required" });
    }

    const { success, result } = await executeProcedure({
      req, res, companyName,
      procedure: "mark_letter_sent(?)",
      parameters: [request_id],
      procedureName: "mark_letter_sent",
      methodType: "POST",
      apiType: "EMSAPI"
    });

    if (success) {
      return res.json({ status: true, message: result[0][0].result });
    }
  } catch (err) {
    console.error("markLetterSent error:", err);
    return res.status(500).json({ status: false, message: "Server error" });
  }
}

async function cancelLetterRequest(req, res) {
  try {
    const companyName = req.params.companyName;
    const { request_id, remarks } = req.body;

    if (!request_id) {
      return res.status(400).json({ status: false, message: "request_id is required" });
    }

    const { success, result } = await executeProcedure({
      req, res, companyName,
      procedure: "cancel_letter_request(?, ?)",
      parameters: [request_id, remarks || null],
      procedureName: "cancel_letter_request",
      methodType: "POST",
      apiType: "EMSAPI"
    });

    if (success) {
      return res.json({ status: true, message: result[0][0].result });
    }
  } catch (err) {
    console.error("cancelLetterRequest error:", err);
    return res.status(500).json({ status: false, message: "Server error" });
  }
}

async function getEmployeeLetters(req, res) {
  try {
    const companyName = req.params.companyName;
    const employeeId = req.params.employeeId;

    const { success, result } = await executeProcedure({
      req, res, companyName,
      procedure: "get_employee_letters(?)",
      parameters: [employeeId],
      procedureName: "get_employee_letters",
      methodType: "GET",
      apiType: "EMSAPI"
    });

    if (success) {
      return res.json({ status: true, data: result[0] || [] });
    }
  } catch (err) {
    console.error("getEmployeeLetters error:", err);
    return res.status(500).json({ status: false, message: "Server error" });
  }
}

/**
 * GET /emsApi/getHrLetterHistory/:companyName
 * Query params: employee_id, template_id
 * Returns send_count, last_sent_at, previously_sent for the given employee + template.
 */
async function getHrLetterHistory(req, res) {
  try {
    const companyName = req.params.companyName;
    const { employee_id, template_id } = req.query;

    if (!employee_id || !template_id) {
      return res.status(400).json({ status: false, message: 'employee_id and template_id are required' });
    }

    const dbName = await getDatebaseName(companyName);
    if (!dbName) {
      return res.status(400).json({ status: false, message: 'Database not found' });
    }

    let listOfConnections = connection.checkExistingDBConnection(companyName);
    if (!listOfConnections.succes) {
      listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
    }
    const dbConn = listOfConnections[companyName];

    console.log(`[getHrLetterHistory] employee_id=${employee_id} template_id=${template_id} company=${companyName}`);

    // Primary: count rows in hr_issued_letters (proof the letter was dispatched)
    const primarySql = `
      SELECT
        COUNT(il.id)                               AS send_count,
        MAX(il.sent_at)                            AS last_sent_at
      FROM hr_issued_letters il
      INNER JOIN hr_letter_requests lr ON lr.id = il.request_id
      WHERE lr.employee_id = ?
        AND lr.template_id = ?`;

    // Fallback: check hr_letter_requests.status for records where
    // hr_issued_letters may not exist (old data before table was created)
    const fallbackSql = `
      SELECT
        COUNT(*) AS send_count,
        MAX(updated_at) AS last_sent_at
      FROM hr_letter_requests
      WHERE employee_id = ?
        AND template_id = ?
        AND status IN ('approved', 'sent')`;

    return new Promise((resolve) => {
      dbConn.query(primarySql, [employee_id, template_id], (err, result) => {
        if (err) {
          console.error('[getHrLetterHistory] primary query error:', err);
          return resolve(res.status(500).json({ status: false, message: 'Server error' }));
        }

        const primaryCount = parseInt(result[0]?.send_count) || 0;
        const primaryDate = result[0]?.last_sent_at || null;
        console.log(`[getHrLetterHistory] issued_letters count=${primaryCount} last_sent_at=${primaryDate}`);

        if (primaryCount > 0) {
          return resolve(res.json({
            status: true,
            data: {
              send_count: primaryCount,
              last_sent_at: primaryDate,
              previously_sent: true
            }
          }));
        }

        // Fallback: nothing in hr_issued_letters — check status column
        dbConn.query(fallbackSql, [employee_id, template_id], (err2, result2) => {
          if (err2) {
            console.error('[getHrLetterHistory] fallback query error:', err2);
            // Return false rather than error — fail open (HR can still send)
            return resolve(res.json({ status: true, data: { send_count: 0, last_sent_at: null, previously_sent: false } }));
          }

          const fallbackCount = parseInt(result2[0]?.send_count) || 0;
          const fallbackDate = result2[0]?.last_sent_at || null;
          console.log(`[getHrLetterHistory] letter_requests status count=${fallbackCount} last_date=${fallbackDate}`);

          return resolve(res.json({
            status: true,
            data: {
              send_count: fallbackCount,
              last_sent_at: fallbackDate,
              previously_sent: fallbackCount > 0
            }
          }));
        });
      });
    });
  } catch (err) {
    console.error('getHrLetterHistory error:', err);
    return res.status(500).json({ status: false, message: 'Server error' });
  }
}

async function setDefaultTemplate(req, res) {
  try {
    const companyName = req.params.companyName;
    const { template_id, letter_type } = req.body;

    if (!template_id || !letter_type) {
      return res.status(400).json({ status: false, message: "template_id and letter_type are required" });
    }

    const { success, result } = await executeProcedure({
      req, res, companyName,
      procedure: "set_default_hr_template(?, ?)",
      parameters: [template_id, letter_type],
      procedureName: "set_default_hr_template",
      methodType: "POST",
      apiType: "EMSAPI"
    });

    if (success) {
      return res.json({ status: true, data: result[0][0] });
    }
  } catch (err) {
    console.error("setDefaultTemplate error:", err);
    return res.status(500).json({ status: false, message: "Server error" });
  }
}

// getWarningLetterPrefillData
async function getWarningLetterPrefillData(req, res) {
  try {
    let companyName = req.params.companyName;
    let empId = req.params.empId;
    let userId = req.params.userId;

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
        "CALL get_Warning_Letter_Prefilled_Data (?, ?)",
        [userId, empId],
        async function (err, result, fields) {
          if (err) {
            console.log("get_Warning_Letter_Prefilled_Data--error-", err);

            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("get_Warning_Letter_Prefilled_Data");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);

            errorLogs(errorLogArray);

            return res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              return res.send({
                status: true,
                data: result[0]
              });
            } else {
              return res.send({ status: false, data: [] });
            }
          }
        }
      );
    } else {
      return res.send({ status: false });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);

    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("get_Warning_Letter_Prefilled_Data");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);

    errorLogs(errorLogArray);

    return res.status(500).send({
      status: false,
      message: "Server error"
    });
  }
}

async function getOfferLetterData(req, res) {
  let companyName = req.params.companyName;
  try {
    let params = { emp_id_value: req.params.empId, selectedTemplateId: req.params.selectedTemplateId, user_id_value: req.params.userId };
    let results = await common.execProcedureOnDb('get_offer_letter_data', params, companyName);

    if (results.err) {
      res.send({ status: false, message: results.err });
    } else if (results.result) {
      res.send({ status: true, data: results.result });
    }
  } catch (e) {
    await common.setErrorLogs(apiType, 'getOfferLetterData', 'get', req.params, e.message, null, companyName, null);
    res.send({ status: false, message: e.message });
  }
}


async function validateOfferletterDownload(req, res) {
  let companyName = req.params.companyName;
  let empId = req.params.empId
  try {
    let params = { empId: empId };
    let results = await common.execProcedureOnDb('validate_offerletter_download', params, companyName);
    if (results.err) {
      res.send({ status: false, message: results.err });
    } else if (results.result) {
      res.send({ status: true, data: results.result });
    }
  } catch (e) {
    await common.setErrorLogs(apiType, 'validateOfferletterDownload', 'get', req.params, e.message, null, companyName, null);
    res.send({ status: false, message: e.message });
  }
}
async function getContractOfferLetterData(req, res) {
  let companyName = req.params.companyName;
  try {
    let params = { emp_id_value: req.params.empId, selectedTemplateId: req.params.selectedTemplateId, user_id_value: req.params.userId };
    let results = await common.execProcedureOnDb('get_contract_offer_letter_data', params, companyName);
    if (results.err) {
      res.send({ status: false, message: results.err });
    } else if (results.result) {
      res.send({ status: true, data: results.result });
    }
  } catch (e) {
    await common.setErrorLogs(apiType, 'getContractOfferLetterData', 'get', req.params, e.message, null, companyName, null);
    res.send({ status: false, message: e.message });
  }
}

async function getInternOfferLetterData(req, res) {
  let companyName = req.params.companyName;
  try {
    let params = { emp_id_value: req.params.empId, selectedTemplateId: req.params.selectedTemplateId, user_id_value: req.params.userId };
    let results = await common.execProcedureOnDb('get_intern_offer_letter_data', params, companyName);
    if (results.err) {
      res.send({ status: false, message: results.err });
    } else if (results.result) {
      res.send({ status: true, data: results.result });
    }
  } catch (e) {
    await common.setErrorLogs(apiType, 'getInternOfferLetterData', 'get', req.params, e.message, null, companyName, null);
    res.send({ status: false, message: e.message });
  }
}

// getTerminationLetterData
async function getTerminationLetterData(req, res) {
  try {
    let companyName = req.params.companyName;
    let userID = req.params.userId;
    let empId = req.params.empId;
    console.log(`getTerminationLetterData: companyName=${companyName} empId=${empId} userID=${userID}`);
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
        "CALL `get_termination_letter_data` (?, ?)",
        [userID, empId],
        async function (err, result, fields) {
          if (err) {
            console.log("get_termination_letter_data--error-", err);
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("get_termination_letter_data");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result, status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("get_termination_letter_data");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
    res.send({ status: false });
  }
}

// getRelievingLetterData — uses dedicated get_relieving_letter_data SP
async function getRelievingLetterData(req, res) {
  try {
    let companyName = req.params.companyName;
    let userID = req.params.userId;
    let empId = req.params.empId;
    console.log(`getRelievingLetterData: companyName=${companyName} empId=${empId} userID=${userID}`);
    let dbName = await getDatebaseName(companyName);
    var listOfConnections = {};
    if (dbName) {
      listOfConnections = connection.checkExistingDBConnection(companyName);
      if (!listOfConnections.succes) {
        listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
      }
      listOfConnections[companyName].query(
        "CALL `get_relieving_letter_data` (?, ?)",
        [userID, empId],
        async function (err, result, fields) {
          if (err) {
            console.log("getRelievingLetterData--error-", err);
            let errorLogArray = [];
            errorLogArray.push("EMSAPI");
            errorLogArray.push("getRelievingLetterData");
            errorLogArray.push("GET");
            errorLogArray.push(JSON.stringify(req.params));
            errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
            errorLogArray.push(null);
            errorLogArray.push(companyName);
            errorLogArray.push(dbName);
            errorLogs(errorLogArray);
            res.send({ status: false });
          } else {
            if (result && result.length > 0) {
              res.send({ data: result, status: true });
            } else {
              res.send({ status: false });
            }
          }
        }
      );
    } else {
      res.send({ status: false });
    }
  } catch (e) {
    let companyName = req.params.companyName;
    let dbName = await getDatebaseName(companyName);
    let errorLogArray = [];
    errorLogArray.push("EMSAPI");
    errorLogArray.push("getRelievingLetterData");
    errorLogArray.push("GET");
    errorLogArray.push(JSON.stringify(req.params));
    errorLogArray.push(e.message);
    errorLogArray.push(null);
    errorLogArray.push(companyName);
    errorLogArray.push(dbName);
    errorLogs(errorLogArray);
    res.send({ status: false });
  }
}

async function sendOfferLetterEmail(toEmail, pdfBase64, pdfFilename) {
  try {
    if (!toEmail) return;

    const nodemailer_options = await connection.getSpryple_mail_options();

    const transporter = nodemailer.createTransport(nodemailer_options);

    const html = `
      <html>
        <head><title>Offer Letter</title></head>
        <body style="font-family:'Segoe UI',sans-serif;color:#333;margin:0;padding:0;">
          <div style="max-width:700px;margin:30px auto;border:1px solid #ddd;padding:40px;border-radius:4px;">
            <p>Please find your offer letter attached to this email.</p>

            <p style="color:#888;font-size:13px;">
              This is an auto-generated email. Please do not reply.
            </p>

            <p>
              Regards,<br/>
              <strong>HR Team</strong>
            </p>
          </div>
        </body>
      </html>
    `;

    const mailOptions = {
      from: nodemailer_options.auth.user,
      to: toEmail,
      subject: "Your Offer Letter",
      html,
      attachments: []
    };

    if (pdfBase64) {
      mailOptions.attachments.push({
        filename: pdfFilename || "Offer_Letter.pdf",
        content: pdfBase64,
        encoding: "base64",
        contentType: "application/pdf"
      });
    }

    const info = await transporter.sendMail(mailOptions);

    console.log(`sendOfferLetterEmail: sent to ${toEmail} — ${info.response}`);

  } catch (e) {
    console.error("sendOfferLetterEmail:", e);
  }
}



async function sendAppointmentLetterEmail(toEmail, pdfBase64, pdfFilename) {
  try {
    if (!toEmail) return;

    const nodemailer_options = await connection.getSpryple_mail_options();

    const transporter = nodemailer.createTransport(nodemailer_options);

    const html = `
      <html>
        <head><title>Appointment Letter</title></head>
        <body style="font-family:'Segoe UI',sans-serif;color:#333;margin:0;padding:0;">
          <div style="max-width:700px;margin:30px auto;border:1px solid #ddd;padding:40px;border-radius:4px;">
            <p>Please find your appointment letter attached to this email.</p>

            <p style="color:#888;font-size:13px;">
              This is an auto-generated email. Please do not reply.
            </p>

            <p>
              Regards,<br/>
              <strong>HR Team</strong>
            </p>
          </div>
        </body>
      </html>
    `;

    const mailOptions = {
      from: nodemailer_options.auth.user,
      to: toEmail,
      subject: "Your Appointment Letter",
      html,
      attachments: []
    };

    if (pdfBase64) {
      mailOptions.attachments.push({
        filename: pdfFilename || "Appointment_Letter.pdf",
        content: pdfBase64,
        encoding: "base64",
        contentType: "application/pdf"
      });
    }

    const info = await transporter.sendMail(mailOptions);

    console.log(`sendAppointmentLetterEmail: sent to ${toEmail} — ${info.response}`);

  } catch (e) {
    console.error("sendAppointmentLetterEmail:", e);
  }
}



async function sendRelievingLetterEmail(toEmail, pdfBase64, pdfFilename) {
  try {
    if (!toEmail) return;

    const nodemailer_options = await connection.getSpryple_mail_options();

    const transporter = nodemailer.createTransport(nodemailer_options);

    const html = `
      <html>
        <head><title>Relieving Letter</title></head>
        <body style="font-family:'Segoe UI',sans-serif;color:#333;margin:0;padding:0;">
          <div style="max-width:700px;margin:30px auto;border:1px solid #ddd;padding:40px;border-radius:4px;">
            <p>Please find your relieving letter attached to this email.</p>

            <p style="color:#888;font-size:13px;">
              This is an auto-generated email. Please do not reply.
            </p>

            <p>
              Regards,<br/>
              <strong>HR Team</strong>
            </p>
          </div>
        </body>
      </html>
    `;

    const mailOptions = {
      from: nodemailer_options.auth.user,
      to: toEmail,
      subject: "Your Relieving Letter",
      html,
      attachments: []
    };

    if (pdfBase64) {
      mailOptions.attachments.push({
        filename: pdfFilename || "Relieving_Letter.pdf",
        content: pdfBase64,
        encoding: "base64",
        contentType: "application/pdf"
      });
    }

    const info = await transporter.sendMail(mailOptions);

    console.log(`sendRelievingLetterEmail: sent to ${toEmail} — ${info.response}`);

  } catch (e) {
    console.error("sendRelievingLetterEmail:", e);
  }
}



async function sendTerminationLetterEmail(toEmail, pdfBase64, pdfFilename) {
  try {
    if (!toEmail) return;

    const nodemailer_options = await connection.getSpryple_mail_options();

    const transporter = nodemailer.createTransport(nodemailer_options);

    const html = `
      <html>
        <head><title>Termination Letter</title></head>
        <body style="font-family:'Segoe UI',sans-serif;color:#333;margin:0;padding:0;">
          <div style="max-width:700px;margin:30px auto;border:1px solid #ddd;padding:40px;border-radius:4px;">
            <p>Please find your termination letter attached to this email.</p>

            <p style="color:#888;font-size:13px;">
              This is an auto-generated email. Please do not reply.
            </p>

            <p>
              Regards,<br/>
              <strong>HR Team</strong>
            </p>
          </div>
        </body>
      </html>
    `;

    const mailOptions = {
      from: nodemailer_options.auth.user,
      to: toEmail,
      subject: "Your Termination Letter",
      html,
      attachments: []
    };

    if (pdfBase64) {
      mailOptions.attachments.push({
        filename: pdfFilename || "Termination_Letter.pdf",
        content: pdfBase64,
        encoding: "base64",
        contentType: "application/pdf"
      });
    }

    const info = await transporter.sendMail(mailOptions);

    console.log(`sendTerminationLetterEmail: sent to ${toEmail} — ${info.response}`);

  } catch (e) {
    console.error("sendTerminationLetterEmail:", e);
  }
}



async function sendWarningLetterEmail(toEmail, pdfBase64, pdfFilename) {
  try {
    if (!toEmail) return;

    const nodemailer_options = await connection.getSpryple_mail_options();

    const transporter = nodemailer.createTransport(nodemailer_options);

    const html = `
      <html>
        <head><title>Warning Letter</title></head>
        <body style="font-family:'Segoe UI',sans-serif;color:#333;margin:0;padding:0;">
          <div style="max-width:700px;margin:30px auto;border:1px solid #ddd;padding:40px;border-radius:4px;">
            <p>Please find your warning letter attached to this email.</p>

            <p style="color:#888;font-size:13px;">
              This is an auto-generated email. Please do not reply.
            </p>

            <p>
              Regards,<br/>
              <strong>HR Team</strong>
            </p>
          </div>
        </body>
      </html>
    `;

    const mailOptions = {
      from: nodemailer_options.auth.user,
      to: toEmail,
      subject: "Your Warning Letter",
      html,
      attachments: []
    };

    if (pdfBase64) {
      mailOptions.attachments.push({
        filename: pdfFilename || "Warning_Letter.pdf",
        content: pdfBase64,
        encoding: "base64",
        contentType: "application/pdf"
      });
    }

    const info = await transporter.sendMail(mailOptions);

    console.log(`sendWarningLetterEmail: sent to ${toEmail} — ${info.response}`);

  } catch (e) {
    console.error("sendWarningLetterEmail:", e);
  }
}
async function getEmployeePaymentDetails(req, res) {

  try {

    let dbName = await getDatebaseName(req.params.companyName);
    let companyName = req.params.companyName;

    var listOfConnections = {};

    if (dbName) {

      listOfConnections =
        connection.checkExistingDBConnection(companyName);

      if (!listOfConnections.succes) {

        listOfConnections[companyName] =
          await connection.getNewDBConnection(
            companyName,
            dbName
          );
      }

      listOfConnections[companyName].query(

        "CALL `get_employee_payment_details` (?)",

        [
          req.params.employee_id_value
        ],

        async function (err, result, fields) {

          if (err && err.errno === 1064 && /near 'NULL' at line 1$/.test(err.sqlMessage)) {
            // the procedure has no columns to select: the employee has no pay group
            res.send({ status: false, data: [] });
          } else if (err) {

            res.send({
              code: 500,
              status: false,
              data: 'Internal server error'
            });

            setErrorLogs(
              apiType,
              "get_employee_payment_details",
              "GET",
              req.params,
              err.sqlMessage,
              null,
              companyName
            );

          } else {

            if (result && result.length > 0) {

              // MySQL procedures return result in result[0]
              res.send({
                status: true,
                data: result[0]
              });

            } else {

              res.send({
                status: false,
                data: []
              });
            }
          }
        }
      );

    } else {

      res.send({
        status: false,
        Message: "Database Name is missed"
      });
    }

  } catch (e) {

    let companyName = req.params.companyName;

    setErrorLogs(
      apiType,
      "get_employee_payment_details",
      "GET",
      JSON.stringify(req.params),
      e.message,
      null,
      companyName
    );

    return res.status(500).send({
      status: false,
      message: 'Internal server catch error'
    });
  }
}