const bodyParser = require('body-parser');
const express = require('express');
const fs = require('fs');
const path = require('path');
const axios = require('axios');
const fileUpload = require('express-fileupload');
const nodemailer = require('nodemailer');
const app = new express();
const crmApiType = 'CRMAPI';
const apiType = 'CRMAPI';
app.use(bodyParser.json());
const fcm_service = require('./firebaseService');

app.use(bodyParser.urlencoded({
    limit: '5mb',
    extended: true
}));
var connection = require('./config/databaseConnection');
var con = connection.switchDatabase();
async function getmainconnection(){
    con = await connection.switchDatabase();
  }
getmainconnection();
const environment = connection.get_environment();
var con_params = connection.get_selected_con();
const AWS = require('aws-sdk');
const aws_keys = connection.get_aws_keys();
const s3 = new AWS.S3(aws_keys);
const routeOptions = { travelMode:'driving',units:'metric',region:'IN',language : 'en',avoid:'ferries|highways|tolls' };  /** for telugu - te,hindi - hi,  //https://developers.google.com/maps/faq#languagesupport */ 
const crm_module_id = 12;     
app.use(bodyParser.json({ limit: '5mb' }));
app.use(fileUpload())
app.all("*", function (req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "*");
    res.header("Access-Control-Allow-Methods", "*");
    return next();
  });
  
var common = require('./common-server');
const { result, assign } = require('underscore');
const { promiseHooks } = require('v8');
var global_url = connection.get_global_url();
 
module.exports={
    getCrmActivityStatusValues:getCrmActivityStatusValues,
    getCrmClientStatusValues:getCrmClientStatusValues,
    setCrmEmployeeAttendanceRegularization:setCrmEmployeeAttendanceRegularization,
    setCrmEmployeeAttendance:setCrmEmployeeAttendance,
    setCapturedImageForTracking:setCapturedImageForTracking,
    setCrmClientInformation:setCrmClientInformation,
    getCrmAttendanceTrackingDetails:getCrmAttendanceTrackingDetails,
    getCrmClientFilteredList:getCrmClientFilteredList,
    setCrmActivityDataWithTracking: setCrmActivityDataWithTracking,  
    getCrmClientDataBySelection:getCrmClientDataBySelection,
    getCrmActivityTypeValues:getCrmActivityTypeValues,
    getCrmClientListTypes:getCrmClientListTypes,
    getCrmActivitiesWithTrackingDetails:getCrmActivitiesWithTrackingDetails,
    getClientFilteredListLatest:getClientFilteredListLatest,
    setcrmactivitystatusvalues:setcrmactivitystatusvalues,
    getCrmFollowUps:getCrmFollowUps,
    getCrmEmployeesForManagers:getCrmEmployeesForManagers,
    getCrmAllEmployeesCurrentLocations:getCrmAllEmployeesCurrentLocations,
    getCrmSelectedEmployeeTrackLocations:getCrmSelectedEmployeeTrackLocations,
    deleteCrmActivityStatusValue:deleteCrmActivityStatusValue,
    deleteCrmClientStatusValues:deleteCrmClientStatusValues,
    setCrmClientStatusValues:setCrmClientStatusValues,
    setCrmClientReportColumnConfiguration:setCrmClientReportColumnConfiguration,
    getCrmClientReportColumnConfigures:getCrmClientReportColumnConfigures,
    getCrmClientSelectedColumnsReport:getCrmClientSelectedColumnsReport,
    setCrmFilesMaster:setCrmFilesMaster,
    getCrmFilesMaster:getCrmFilesMaster,
    getCrmActivityStatusValuesMaster:getCrmActivityStatusValuesMaster,
    getCrmClientStatusValuesMaster:getCrmClientStatusValuesMaster,
    setEmployeeCurrentTracking:setEmployeeCurrentTracking,
     
    getCrmImageCaptured:getCrmImageCaptured,
    setCrmDeviceApprovalStatusForEmployee:setCrmDeviceApprovalStatusForEmployee,
    getCrmEmployeeTracesSummery:getCrmEmployeeTracesSummery,
    getCrmDeviceApprovals:getCrmDeviceApprovals,
    setCrmEmployeeLocationRoutes:setCrmEmployeeLocationRoutes,
    fetchUrlData:fetchUrlData,
    getCrmSelectedEmployeeRoutes:getCrmSelectedEmployeeRoutes,
    getCrmEmployeeTracesSummeryForSupeerAdmin:getCrmEmployeeTracesSummeryForSupeerAdmin,
    getCrmDeviceApprovalsForSelectedManagers:getCrmDeviceApprovalsForSelectedManagers,

    getCrmClientAssociateTypes:getCrmClientAssociateTypes,
    getCrmClientAssociateQualificationTypes:getCrmClientAssociateQualificationTypes,
    getCrmClientAssociateSpecializationTypes:getCrmClientAssociateSpecializationTypes,
   
    getCrmClientAssociateTypesMaster:getCrmClientAssociateTypesMaster,
    getCrmClientAssociateQualificationTypesMaster:getCrmClientAssociateQualificationTypesMaster,
    getCrmClientAssociateSpecializationTypesMaster:getCrmClientAssociateSpecializationTypesMaster,

    setCrmClientAssociateType:setCrmClientAssociateType,
    setCrmClientAssociateQualificationType:setCrmClientAssociateQualificationType,
    setCrmClientAssociateSpecializationType:setCrmClientAssociateSpecializationType,
    getCrmClientAssociatesReport:getCrmClientAssociatesReport,
    getCrmClientDashboardNames:getCrmClientDashboardNames,
    getCrmClientDashboardTypes:getCrmClientDashboardTypes,
    getCrmClientsDashboardSelected:getCrmClientsDashboardSelected,
    getCrmPaymentModes:getCrmPaymentModes,
    getCrmClientsPaymentsData:getCrmClientsPaymentsData,
    setCrmClientTransaction:setCrmClientTransaction,
    getCrmEmpLiveStatus:getCrmEmpLiveStatus,
    getSprypleData:getSprypleData,
    updateSprypleData:updateSprypleData,
    setCrmSelectedEmployeeLocationRoutes:setCrmSelectedEmployeeLocationRoutes,
    getCrmSelectedEmployeeTrackLocations_live:getCrmSelectedEmployeeTrackLocations_live,
    setCrmKilometerApprovals:setCrmKilometerApprovals,
    setCrmKilometerClaimsFinance:setCrmKilometerClaimsFinance,
    getCrmImageCapturedAsync:getCrmImageCapturedAsync,
    getCrmActivitiesForSelectedClient:getCrmActivitiesForSelectedClient,
    setCrmActivityAssignment:setCrmActivityAssignment,
    getCrmSelectedEmployeeRoutesOnDates:getCrmSelectedEmployeeRoutesOnDates,
    setCrmDynamicColumns:setCrmDynamicColumns,
    getSprypleFunctionData:getSprypleFunctionData,
    setCrmReference:setCrmReference,
    deleteCrmReference:deleteCrmReference,
    validateCrmClientsDataFromExcel:validateCrmClientsDataFromExcel,
    addMasterData:addMasterData,
    setCrmClientsDataFromExcel:setCrmClientsDataFromExcel,
    getCrmPoliciesList:getCrmPoliciesList,
    setCrmPolicyValue:setCrmPolicyValue,
    getCrmClientsDashboardEnhanced:getCrmClientsDashboardEnhanced,
    getCrmClientsWithEmpStatusAsOnDate:getCrmClientsWithEmpStatusAsOnDate,
    setCrmBulkAssignmentAsOnDate:setCrmBulkAssignmentAsOnDate,
    getCrmManagersForBranches:getCrmManagersForBranches,
    getCrmEmployeeKmPrices:getCrmEmployeeKmPrices,
    setCrmEmployeeKmPrice:setCrmEmployeeKmPrice,
    setCrmAllEmployeeKmPrice:setCrmAllEmployeeKmPrice
   
}

async function getCrmClientFilteredList(req,res){
    let jsn = JSON.parse(req.params.data);
    let companyName = jsn.companyName||'';
    try {
        let params = {
            empid:jsn.empid,
            typeid:jsn.typeid,
            selected_date:jsn.selectedDate
        }
        let results = await common.execProcedureOnDb('get_crm_client_filtered_list',params,companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
                res.send({ data: results.result,status: true });
        }
    }
    catch(e){
        await common.setErrorLogs(apiType,'getCrmClientFilteredList','get',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
    }
}

async function getCrmClientDataBySelection(req,res){
    let jsn = JSON.parse(req.params.data);
    let companyName = jsn.companyName||'';
    let imageDataResult = null;
    try {
        let params = {
            client_id:jsn.clientId,
            emp_id:jsn.empId
        }
        let results = await common.execProcedureOnDb('get_crm_client_data_by_selection',params,companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            if(results.result[0] && results.result[0].filename){
                try{
                    imageDataResult = await getCrmImageCapturedAsync({filepath:results.result[0].filepath,filename:results.result[0].filename},companyName);
                }
                catch(err) {
                    imageDataResult = ({image:null,error : err.message,success : false}); 
                }
                if(imageDataResult && imageDataResult.success){
                    results.result[0].imageData = imageDataResult.image;
                }
            }
                res.send({ data: results.result,status: true });
        }
    }
    catch(e){
        await common.setErrorLogs(apiType,'getCrmClientDataBySelection','get',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
    }
}

async function getCrmAttendanceTrackingDetails(req,res){
    let jsn = JSON.parse(req.params.data);
    
    let companyName = jsn.companyName||'';
    try {
        let params = {
            rmid:(jsn.rmid && isNaN(jsn.rmid))?jsn.rmid:0,
            empid:jsn.empid,
            tracking_type:jsn.tracking_type,
            date_selected:jsn.date_selected
        }
        let results = await common.execProcedureOnDb('get_crm_attendance_tracking_details',params,companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
                 res.send({ data: results.result,status: true });
        }
    }
    catch(e){
        await common.setErrorLogs(apiType,'getCrmAttendanceTrackingDetails','get',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
    }
}
async function getCrmActivitiesWithTrackingDetails(req,res){
        let jsn = JSON.parse(req.params.data);
        let act_types = [];
    let companyName = jsn.companyName||'';
    try {
        let params = {
            manager_id:jsn.manager_id??null,
            empid:jsn.empid??null,
            client_id:jsn.client_id??null,
            date_selected:jsn.date_selected??null,
        }
         
        let results = await common.execProcedureOnDb('get_crm_activities_with_tracking_details',params,companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
                for(var i=0;i<results.result.length;i++){
                    if(results.result[i].activity_type){
                        let act_type_found = false;
                        act_types.forEach(a=>{
                            if(a.type == results.result[i].activity_type){
                                act_type_found = true;
                                a.count = a.count + 1;
                            }
                        });
                        if(!act_type_found){
                            act_types.push({type:results.result[i].activity_type,count:1});
                        }
                    }
                    if(results.result[i].filepath){
                        if(results.result[i].filename && results.result[i].filename.toString().length){
                            try{
                                results.result[i].imageData = await getCrmImageCapturedAsync({
                                filepath:results.result[i].filepath,filename:results.result[i].filename},companyName);
                            }
                            catch(err) {
                                results.result[i].imageData = ({image:null,error : err.message,success : false}); 
                                    }
                        }
                    }
                }
            res.send({ data: results.result,activity_counts:act_types,status: true });
        }
    }
    catch(e){
        common.setErrorLogs(apiType,'getCrmActivitiesWithTrackingDetails','get',req.params, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
    }
}

async function getCrmEmployeeTracesSummery(req,res){
    let jsn = JSON.parse(req.params.data);
 
    let companyName = jsn.companyName||'';
try {
    let params = {
        empid:jsn.empid??null,
        manager_id:jsn.manager_id??null,
        from_date:jsn.from_date??null,
        to_date :jsn.to_date??null,
    }
     
    let results = await common.execProcedureOnDb('get_crm_employee_traces_summery',params,companyName);
    if(results.err)
            res.send({ status: false, message: results.err });    
    else if(results.result ){
             res.send({ data: results.result,status: true });
    }
}
catch(e){
    await common.setErrorLogs(apiType,'getCrmEmployeeTracesSummery','get',req.params, e.message,null,companyName,null);
    res.send({status: false,Message:e.message});
    }
}

async function getCrmDeviceApprovals(req,res){
    let jsn = JSON.parse(req.params.data);
 
    let companyName = jsn.companyName||'';
try {
    let params = {
        manager_id:jsn.manager_id??null,
        selected_date:jsn.selected_date??null,
        selected_type:jsn.selected_type??'Pending'
    }
     
    let results = await common.execProcedureOnDb('get_crm_device_approvals',params,companyName);
    if(results.err)
            res.send({ status: false, message: results.err });    
    else if(results.result ){
             res.send({ data: results.result,status: true });
    }
}
catch(e){
    await common.setErrorLogs(apiType,'getCrmDeviceApprovals','get',req.body, e.message,null,companyName,null);
    res.send({status: false,Message:e.message});
    }
}



async function setCrmEmployeeAttendance(req, res) {
    let companyName = req.body.companyName||'';
    try {
            // let validate=true;
            // if(req.body.facelensenable==true){
            //     validate=await getEmployeeProfileFDValidate(req.body.companyName, req.body.branch,req.body.base64,req.body.empid);
            //     if(!validate){
            //         res.send({ status: false, message: "Image is not matched" }); 
            //     }
            // }

            let params = {
                rmid:req.body.rmid,
                empid:req.body.empid,
                attendancetype:req.body.attendancetype,
                attendancedate:req.body.attendancedate,
                punchtime:req.body.punchtime??(await getFormattedDate()),
                punchcategory:	req.body.punchcategory,
                shift:req.body.shift,
                lat:req.body.lat,
                lng:req.body.lng,
                notes :req.body.notes,
                battery_percent:req.body.battery_percent,
                address:req.body.address?JSON.stringify(req.body.address[0]):'',
                device:req.body.device,
                device_type:req.body.device_type,
            }
            
        let results = await common.execProcedureOnDb('set_crm_employee_attendance',params,companyName,'POST');
            
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            let res_status = true;
            if(results.result[0]){         
                res_status = !results.result[0].successstate; 
                if(results.result && results.result[0] && results.result[0].addressNotFound && results.result[0].latlngid  && results.result[0].geocodeApiKey){
                    let fetchParams={
                        latlngid:results.result[0].latlngid,
                        lat:req.body.lat,
                        lng:req.body.lng,
                        geocodeApiKey:results.result[0].geocodeApiKey
                     }
                    fetchGeoCodeLocationDetails(fetchParams,companyName,req.body.empid);
                }
                if(results.result[0].trace_status && results.result[0].trace_status == 1)
                    setCrmMapDistancesForEmployee(params.empid,params.punchtime,companyName);
            }
            res.send({ data: results.result,status: res_status});
        }
    } 
    catch(e){
        await common.setErrorLogs(apiType,'setCrmEmployeeAttendance','post',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
    }
}

async function setCrmEmployeeAttendanceRegularization(req,res){
    let companyName = req.body.companyName||'';
     
    try{
    let results = await common.execProcedureOnDb('set_employee_attendance_regularization',
    {
        id:req.body.id, 
        empid:req.body.empid, 
        shiftid:parseInt(req.body.shiftid), 
        fromdate:req.body.fromdate,
        todate: req.body.todate,
        logintime: req.body.logintime, 
        logouttime:req.body.logouttime, 
        worktype:req.body.worktype,
        reason: req.body.reason, 
        raisedby:parseInt(req.body.raisedby),
        approvercomments:req.body.approvercomments, 
        actionby:req.body.actionby, 
        status:req.body.status}   ,companyName,'POST');

        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    }
    catch(e){
        await setErrorLogs(apiType,'setCrmEmployeeAttendanceRegularization','post',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
    }
}
async function getCrmActivityStatusValues(req, res) {
    let companyName = req.params.companyName||'';
    try {
         
        let results = await common.execProcedureOnDb('get_crm_activity_status_values',{},companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'getCrmActivityStatusValues','GET',req.params, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}


async function getCrmActivityStatusValuesMaster(req, res) {
    let companyName = req.params.companyName||'';
    try {
        let params ={
            pagenumber:req.params.pagenumber??0,
            pagesize:req.params.pagesize??5
        }
        let results = await common.execProcedureOnDb('get_crm_activity_status_values_master',params,companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'getCrmActivityStatusValuesMaster','GET',req.params, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}

async function getCrmClientStatusValues(req, res) {

    let companyName = req.params.companyName||'';
    
    try {
        let results = await common.execProcedureOnDb('get_crm_client_status_values',{},companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'getCrmClientStatusValues','GET',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}


async function getCrmClientStatusValuesMaster(req, res) {
    let companyName = req.params.companyName||'';
    try {
        let params ={
            pagenumber:req.params.pagenumber??0,
            pagesize:req.params.pagesize??5
        }
        let results = await common.execProcedureOnDb('get_crm_client_status_values_master',params,companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'getCrmClientStatusValuesMaster','GET',req.params, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}



async function setCrmClientInformation(req, res) {
    let companyName = req.body.companyName||'';
    try {
        let params ={
         client_id :req.body.client_id,
		 companyname:req.body.companyname,
         contact_person_name :req.body.contact_person_name,
	     email :req.body.email,
         contact:req.body.contact,
         address1:req.body.address1,
		 address2:req.body.address2,
		 city :req.body.city,
         state :req.body.state,
         country :req.body.country,
         pincode :req.body.pincode,
	     latitude:req.body.latitude?req.body.latitude:null,
         longitude :req.body.longitude?req.body.longitude:null,
	     radius :req.body.radius??0,	 
         notes:req.body.notes,     
	     createdby :req.body.createdby,
         created_date:req.body.created_date,
         is_captured:req.body.is_captured,
         target_price:req.body.targetPrice,
         dynamic_json:JSON.stringify(req.body.dynamic_json)||'',
         reference_id:req.body.reference_id
        }
        let results = await common.execProcedureOnDb('set_crm_client_details',params,companyName,'POST');
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'setCrmClientInformation','POST',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}

async function setcrmactivitystatusvalues(req, res) {
    let companyName = req.body.companyName||'';
    try {
        let params ={
            activity_status_id:req.body.activity_status_id,
            activity_status_name:req.body.activity_status_name,
            display_color:req.body.display_color,
            is_active:req.body.is_active,
            empid:req.body.empid,     
        } 
         
        let results = await common.execProcedureOnDb('set_crm_activity_status_values',params,companyName,'POST');
        
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'setcrmactivitystatusvalues','POST',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }      
    
}

async function setCrmClientStatusValues(req, res) {
    let companyName = req.body.companyName||'';
    try {
        let params ={
            client_status_id:req.body.client_status_id,
            client_status_name:req.body.client_status_name,
            display_color:req.body.display_color,
            is_active:req.body.is_active,
            empid:req.body.empid     
        } 
         
        let results = await common.execProcedureOnDb('set_crm_client_status_values',params,companyName,'POST');
        
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'setCrmClientStatusValues','POST',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }      
    
}

async function deleteCrmActivityStatusValue(req, res) {
    let companyName = req.params.companyName;
    try {
        let results = await common.execProcedureOnDb('delete_crm_activity_status_value',{activity_status_id:req.params.demoStatusId,empid:req.params.empid},companyName,'DELETE');
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'deleteCrmActivityStatusValue','DELETE',req.params, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }      
}

async function deleteCrmClientStatusValues(req, res) {
    let companyName = req.params.companyName;
    try {
        let results = await common.execProcedureOnDb('delete_crm_client_status_value',{client_status_id:req.params.statusId,empid:req.params.empid},companyName,'DELETE');
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'deleteCrmClientStatusValues','DELETE',req.params, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }      
}

async function setCrmActivityDataWithTracking(req, res) {
    let companyName = req.body.companyName||'';
    try { 
            let params ={
                client_id:req.body.clientId,
                product_id:req.body.productId,
                activity_type_id:req.body.activityTypeId,
                activity_status_id:req.body.activityStatusId,
                activity_notes:req.body.activityNotes,
                next_follow_up_date:req.body.nextFollowUpDate,
                client_status_id:req.body.clientStatusId,
                created_by:req.body.createdBy,
                lat:req.body.lat,
                lng:req.body.lng,
                created_on: req.body.createdOn??(await getFormattedDate()),
                device:req.body.device??null,
                device_type:req.body.device_type??null,
                final_price: req.body.finalPrice??null,               
                assigned_to: req.body.assigned_to
                }
            let activity =await common.execProcedureOnDb('set_crm_activity_tracking',params,companyName,'POST');
            if(activity.err)
                res.send({ status: false, message: activity.err });    
            else if(activity.result ){
                let res_status = true;
                if(activity.result[0]){                     
                    res_status = !activity.result[0].successstate; 
                    if(activity.result && activity.result[0] && activity.result[0].addressNotFound && activity.result[0].latlngid && activity.result[0].geocodeApiKey){
                        let fetchParams={
                            latlngid:activity.result[0].latlngid,
                            lat:req.body.lat,
                            lng:req.body.lng,
                            geocodeApiKey: activity.result[0].geocodeApiKey
                         }
                        fetchGeoCodeLocationDetails(fetchParams,companyName,req.body.createdBy);
                    }
                    if(activity.result[0].trace_status && activity.result[0].trace_status == 1)
                        setCrmMapDistancesForEmployee(params.created_by,params.created_on,companyName);
                }
                res.send({ data: activity.result,status: res_status });
            }
        }
    catch (e) {
        await common.setErrorLogs(apiType,'setCrmActivityDataWithTracking','POST',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}
 
async function setCapturedImageForTracking(req, res) {
    //** for local deployment */ 
    let companyName =req.body.companyName;
    if(con_params.tag !== 'production'){
    try {
        
         file = req.files.file;
         var localPath = JSON.parse(req.body.info);
         var folderName = localPath.filepath;
         let dataa = JSON.parse(JSON.stringify(folderName));
         try {
             if (!fs.existsSync(folderName)) {
                 fs.mkdirSync(dataa, { recursive: true })
                 file.mv(path.resolve(__dirname,dataa,localPath.filename),function(error,result){
                     if(error){
                        common.setErrorLogs(apiType,'setCapturedImageForTracking','POST',req.body, error,null,companyName,null);
                        res.send({status:false})
                     } 
                     else res.send({status:true,message:'Image Uploaded Succesfully'})
                 })
             } else {
                 try {
                     file.mv(
                         path.resolve(__dirname, folderName, localPath.filename), async function (error) {
                             if (error) {
                                common.setErrorLogs(apiType,'setCapturedImageForTracking','POST',req.body, error,null,companyName,null);
                                 res.send({ status: false });
                             } 
                             else res.send({ status: true,   message: "Image Uploaded Succesfully"    });
                         });
                 } catch (err) {
                    common.setErrorLogs(apiType,'setCapturedImageForTracking','POST',req.body, err,null,companyName,null);
                 }
             }
         } catch (e) {
            common.setErrorLogs(apiType,'setCapturedImageForTracking','POST',req.body, e ,null,companyName,null);
         }
     } catch (e) {
        common.setErrorLogs(apiType,'setCapturedImageForTracking','POST',req.body, e ,null,companyName,null);
     }
    }
    
    /**For AWS Documents */
    if(con_params.tag === 'production'){
     try {
        
         var file = req.files.file;
         var localPath = JSON.parse(req.body.info);
         var folderName = localPath.filepath;
         try {
           const params = {
             Bucket: folderName, //format:spryple/crm
             Key: localPath.filename, // file will be saved as testBucket/picture.jpeg
             Body: file.data
           };
           s3.upload(params, function(error, data) {
             if(error){
                 common.setErrorLogs(apiType,'setCapturedImageForTracking','POST',req.body, error ,null,companyName,null);
                 res.send({status:false})
             }
             else{
                 res.send({status:true,message:'Image Uploaded Succesfully'})
             }
           });
         } 
         catch (err) {
           common.setErrorLogs(apiType,'setCapturedImageForTracking','POST',req.body, err ,null,companyName,null);
           res.send({ status: false });
         }
       } 
       catch (e) {
           common.setErrorLogs(apiType,'setCapturedImageForTracking','POST',req.body, e ,null,companyName,null);
           res.send({ status: false });
         }
    }
}

async function getCrmActivityTypeValues(req, res) {
    let companyName = req.params.companyName||'';
    try {
        let results = await common.execProcedureOnDb('get_crm_activity_type_values',{},companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'getCrmActivityTypeValues','GET',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}

async function getCrmClientListTypes(req, res) {
    let companyName = req.params.companyName||'';
    try {
        let results = await common.execProcedureOnDb('get_crm_client_list_types',{empid: req.params.empid},companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'getCrmClientListTypes','GET',req.params, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}

async function getCrmClientDashboardTypes(req, res) {
    let companyName = req.params.companyName||'';
    try {
        let results = await common.execProcedureOnDb('get_crm_client_dashboard_types',{empid: req.params.empid,dashboard_id:req.params.dashboard_id},companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'getCrmClientDashboardTypes','GET',req.params, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}
 
async function getClientFilteredListLatest(req,res){
    let jsn = JSON.parse(req.params.data);
    let companyName = jsn.companyName||'';
    try {
        let params = {
            manager_id:jsn.manager_id,
            empid:jsn.empid,
            typeid:jsn.typeid,
            selected_date:jsn.selected_date?jsn.selected_date:null
        }
      
        let results = await common.execProcedureOnDb('get_crm_clients_dashboard',params,companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
                if(results.result[0] && results.result[0].resultmsg)
                    res.send({ status: false,message:results.result.resultmsg });
                else  res.send({ data: results.result,status: true });
        }
        
    }
    catch(e){
        await common.setErrorLogs(apiType,'getClientFilteredListLatest','get',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
    }
}

async function getCrmClientsDashboardSelected(req,res){
    let jsn = JSON.parse(req.params.data);
    let companyName = jsn.companyName||'';
    try {
        let params = {
            manager_id:jsn.manager_id,
            empid:jsn.empid,
            typeid:jsn.typeid,
           // selected_date:jsn.selected_date?jsn.selected_date:null,
           from_date:jsn.from_date?jsn.from_date:null,
           to_date:jsn.to_date?jsn.to_date:null,
            dashboard_id:jsn.dashboard_id
        }
      
        let results = await common.execProcedureOnDb('get_crm_clients_dashboard_selected',params,companyName);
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
        await common.setErrorLogs(apiType,'getCrmClientsDashboardSelected','get',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
    }
}

async function getCrmFollowUps(req,res){
    let jsn = JSON.parse(req.params.data);
    let companyName = jsn.companyName||'';
    try {
        // let params = {
        //     empid:jsn.empid,
        //     selected_date:jsn.selected_date
        // }
         let params =  {
                manager_id:0,
                empid:jsn.empid,
                from_date:jsn.selected_date,
                to_date:jsn.selected_date,
                client_status_id:null
            }
        let results = await common.execProcedureOnDb('get_crm_follow_ups_filtered',params,companyName);
        
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
                res.send({ data: results.result,status: true });
        }
    }
    catch(e){
        await common.setErrorLogs(apiType,'getCrmFollowUps','get',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
    }
}

async function getCrmEmployeesForManagers(req,res){
    let jsn = JSON.parse(req.params.data);
    let companyName = jsn.companyName||'';
    try {
        let params = {
            rm_id:jsn.rm_id,
            selected_date:jsn.selected_date
        }
        
        let results = await common.execProcedureOnDb('get_crm_employees_for_managers',params,companyName);
        
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
                res.send({ data: results.result,status: true });
        }
    }
    catch(e){
        await common.setErrorLogs(apiType,'getCrmEmployeesForManagers','get',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
    }
}


async function getCrmAllEmployeesCurrentLocations(req,res){
    let jsn = JSON.parse(req.params.data);
    let companyName = jsn.companyName||'';
    try {
        let params = {
            manager_id:jsn.manager_id,             
            date_selected:jsn.date_selected            
        }
        
      //  let results = await common.execProcedureOnDb('get_crm_all_employees_current_locations',params,companyName);
      let results = await common.execProcedureOnDb('get_crm_all_employees_current_traces',params,companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
                res.send({ data: results.result,status: true });
        }
    }
    catch(e){
        await common.setErrorLogs(apiType,'getCrmAllEmployeesCurrentLocations','get',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
    }
}


async function getCrmImageCapturedAsync(fileParams,companyName) {
    return new Promise(function(resolve, reject) {
        try {     
          //  console.log('con_params.tag',con_params.tag);
            var folderName = fileParams.filepath;
            var filename = fileParams.filename ; 
            /**  ------- For AWS Document Upload -----*/         
            if(con_params.tag === 'production'){ 
                let folder = JSON.parse(JSON.stringify(folderName)); 
                    s3.getObject({ Bucket: folder, Key:filename}, function (err, data) {
                        
                        if (err) {
                            common.setErrorLogs(apiType,'getCrmImageCapturedAsync','get',fileParams, err,null,companyName,null);
                            resolve({image:null,error:err.message,success : false});  
                        }
                        else  {
                            resolve({image:'data:image/png;base64,'+data.Body.toString('base64'),success : true});
                        }   
                    });
                
            }
            /**For Local Document Upload */
            else {
                    fs.readFile(folderName + filename,  {encoding: 'base64'}, function (err, result) {
                        if(err)  {
                          common.setErrorLogs(apiType,'getCrmImageCapturedAsync','get',fileParams, err,null,companyName,null);
                          resolve({image:null,error:err.message,success : false});  
                        }
                        else  {
                            //var base64data = new Buffer(data).toString('base64');
                            resolve({image:'data:image/png;base64,'+result,success : true});
                        }  
                    });
                  
            }
        }
        catch(e){
            common.setErrorLogs(apiType,'getCrmImageCapturedAsync','get',fileParams, e.message,null,companyName,null);
            resolve({image:null,error : e.message,success : false});  
        }
    });
}

async function getCrmSelectedEmployeeTrackLocations(req,res){
    let jsn = JSON.parse(req.params.data);
    let companyName = jsn.companyName||'';
     
    try {
        let params = {
            empid:jsn.empid,   
            manager_id:jsn.manager_id,                  
            date_selected:jsn.date_selected,
            is_employee_selected :jsn.is_employee_selected,
            map_distance:jsn.map_distance??0
        }
       let results = await common.execProcedureOnDb('get_crm_selected_employee_traces',params,companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            if(!params.map_distance){
                for(var i=0;i<results.result.length;i++){
                    if(results.result[i].activities && results.result[i].activities.toString().length){
                        results.result[i].activities = await connection.JsonStringToObject(results.result[i].activities);
                    }
                        
                    if(results.result[i].attendance && results.result[i].attendance.toString().length){
                        results.result[i].attendance = await connection.JsonStringToObject(results.result[i].attendance);
                    }
                    
                    if(results.result[i].filepath){
                        if(results.result[i].activities && results.result[i].activities.length){
                            for(let act=0;act < results.result[i].activities.length;act++){
                                if(results.result[i].activities[act].filename){
                                    try{
                                        results.result[i].activities[act].imageData = await getCrmImageCapturedAsync({
                                        filepath:results.result[i].filepath,filename:results.result[i].activities[act].filename},companyName);
                                    }
                                    catch(err) {
                                        results.result[i].activities[act].imageData = ({image:null,error : err.message,success : false}); 
                                            }
                                    } 
                                }
                            }
                            if(results.result[i].attendance  && results.result[i].attendance.length){
                                for(let at=0;at < results.result[i].attendance.length;at++){
                                    if(results.result[i].attendance[at].filename){
                                        try{
                                            results.result[i].attendance[at].imageData = await getCrmImageCapturedAsync({
                                            filepath:results.result[i].filepath,filename:results.result[i].attendance[at].filename},companyName);
                                        }
                                        catch(err) {
                                            results.result[i].attendance[at].imageData = ({image:null,error : err.message,success : false}); 
                                                }
                                        } 
                                    }
                                }
                    }
                }
            }
            res.send({ data: results.result,status: true });
        }
    }
    catch(e){
         common.setErrorLogs(apiType,'getCrmSelectedEmployeeTrackLocations','get',req.params, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
    }
}

async function getCrmSelectedEmployeeTrackLocations_live(req,res){
    let jsn = JSON.parse(req.params.data);
    let companyName = jsn.companyName||'';
     
    try {
        let params = {
            empid:jsn.empid,   
            manager_id:jsn.manager_id,                  
            date_selected:jsn.date_selected,
            is_employee_selected :jsn.is_employee_selected,
            map_distance:jsn.map_distance??0,
            trace_status:jsn.trace_status??0
        }
       let results = await common.execProcedureOnDb('get_crm_selected_employee_traces_live',params,companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            if(!params.map_distance){
                for(var i=0;i<results.result.length;i++){
                    if(results.result[i].activities && results.result[i].activities.toString().length){
                        results.result[i].activities = await connection.JsonStringToObject(results.result[i].activities);
                    }
                        
                    if(results.result[i].attendance && results.result[i].attendance.toString().length){
                        results.result[i].attendance = await connection.JsonStringToObject(results.result[i].attendance);
                    }
                    
                    if(results.result[i].filepath){
                        if(results.result[i].activities && results.result[i].activities.length){
                            for(let act=0;act < results.result[i].activities.length;act++){
                                if(results.result[i].activities[act].filename){
                                    try{
                                        results.result[i].activities[act].imageData = await getCrmImageCapturedAsync({
                                        filepath:results.result[i].filepath,filename:results.result[i].activities[act].filename},companyName);
                                    }
                                    catch(err) {
                                        results.result[i].activities[act].imageData = ({image:null,error : err.message,success : false}); 
                                            }
                                    } 
                                }
                            }
                            if(results.result[i].attendance  && results.result[i].attendance.length){
                                for(let at=0;at < results.result[i].attendance.length;at++){
                                    if(results.result[i].attendance[at].filename){
                                        try{
                                            results.result[i].attendance[at].imageData = await getCrmImageCapturedAsync({
                                            filepath:results.result[i].filepath,filename:results.result[i].attendance[at].filename},companyName);
                                        }
                                        catch(err) {
                                            results.result[i].attendance[at].imageData = ({image:null,error : err.message,success : false}); 
                                                }
                                        } 
                                    }
                                }
                    }
                }
            }
            res.send({ data: results.result,status: true });
        }
    }
    catch(e){
         common.setErrorLogs(apiType,'getCrmSelectedEmployeeTrackLocations_live','get',req.params, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
    }
}

async function setCrmClientReportColumnConfiguration(req, res) { 
  
    let companyName = req.body.companyName||'';
    try {   
            let params ={
                employee_id:req.body.empid,
                created_by_val:req.body.created_by,
                contact_person_val:req.body.contact_person,
                mobile_number_val:req.body.mobile_number,
                address_val:req.body.address,
                country_val:req.body.country,
                state_val:req.body.state,
                city_val:req.body.city,
                created_on_val:req.body.created_on,
                updated_on_val:req.body.updated_on,
                target_price:req.body.target_price,
                final_price:req.body.final_price,
                notes:req.body.notes,
                collected_amount:req.body.collected_amount,
                }
                  
            let results = await common.execProcedureOnDb('set_crm_client_report_column_configuration',params,companyName,'POST');
            if(results.err)
                res.send({ status: false, message: results.err });    
            else if(results.status ){
            res.send({ data: results.result,status: true });
            }
        }
    catch (e) {
        await common.setErrorLogs(apiType,'setCrmClientReportColumnConfiguration','POST',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}

async function getCrmClientReportColumnConfigures(req,res){
    let jsn = JSON.parse(req.params.data);
    let companyName = jsn.companyName||'';
    try {
        let params = {
            empid:jsn.empid,
        }
      
        let results = await common.execProcedureOnDb('get_crm_client_report_column_configures',params,companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result )
                res.send({ data: results.result,status: true });
    }
    catch(e){
        await common.setErrorLogs(apiType,'getCrmClientReportColumnConfigures','get',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
    }
}

async function getCrmClientSelectedColumnsReport(req,res){
     
    let companyName = req.body.companyName||'';
    try {
        let params = {
            employee_id:req.body.employee_id,
            created_by_val:(req.body.created_by_val.length>0?(req.body.created_by_val).toString():''),
            search_string:req.body.search_string
        }
      
        let results = await common.execProcedureOnDb('get_crm_client_selected_columns_report',params,companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result )
                res.send({ data: results.result,status: true });
        else{
            res.send({ data: null,status: true });
        }
    }
    catch(e){
        await common.setErrorLogs(apiType,'getCrmClientSelectedColumnsReport','get',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
    }
}



async function setCrmFilesMaster(req, res) {
    let companyName = (req.body && req.body.companyName)? req.body.companyName:'';
    try {
        let params = {
            fid:req.body.id, 
            employee_id:req.body.employeeId, 
            candidateid:null, 
            filecategory:req.body.filecategory,
            moduleid: req.body.moduleId, 
            documentnumber:req.body.documentnumber,
            file_name: req.body.fileName, 
            modulecode: req.body.modulecode, 
            request_id: req.body.requestId, 
            status: req.body.status
        }
      
        let results = await common.execProcedureOnDb('set_crm_files_master',params,companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result )
                res.send({ data: results.result,status: true });
    }
    catch(e){
        await common.setErrorLogs(apiType,'setCrmFilesMaster','get',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
    }
}



async function getCrmFilesMaster(req, res) {
    let companyName = (req.body && req.body.companyName)? req.body.companyName:'';
    try {
        let params = {
            employee_id:req.body.employeeId,
            candidate_id: req.body.candidateId, 
            moduleid:req.body.moduleId, 
            filecategory:req.body.filecategory,
            requestid: req.body.requestId, 
            status: req.body.status
        }
      
        let results = await common.execProcedureOnDb('get_crm_files_master',params,companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result )
                res.send({ data: results.result,status: true });
    }
    catch(e){
        await common.setErrorLogs(apiType,'getCrmFilesMaster','get',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
    }
}



async function setEmployeeCurrentTracking(req, res) {
    let companyName = req.body.companyName||'';
    try {
        let params = {
            created_by: req.body.created_by,  
            lat: req.body.lat,
            lng: req.body.lng,
            battery_percent: req.body.battery_percent??0,
            device: req.body.device??null,
            created_on: req.body.created_on??(await getFormattedDate()),
            type:'',
            distance_km: req.body.distance_km??null,
            speed: req.body.speed ?? null,
            device_type: req.body.device_type ?? null
        }
        
        let results = await common.execProcedureOnDb('set_crm_employee_live_trace',params,companyName);
        
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            let res_status = true;
            if(results.result[0]){
                res_status = !results.result[0].successstate; 
                if(results.result && results.result[0].addressNotFound && results.result[0].latlngid && results.result[0].geocodeApiKey){
                    let fetchParams={
                        latlngid:results.result[0].latlngid,
                        lat:req.body.lat,
                        lng:req.body.lng,
                        geocodeApiKey:results.result[0].geocodeApiKey
                    }
                        fetchGeoCodeLocationDetails(fetchParams,companyName,req.body.created_by);
                }
                if(results.result[0].trace_status && results.result[0].trace_status == 1)
                    setCrmMapDistancesForEmployee(params.created_by,params.created_on,companyName);
                if(results.result[0].radius_exceeded && results.result[0].radius_exceeded > 0)
                    sendFcmNotitications(params,companyName);
            }     
            res.send({ data: results.result,status: res_status });
        }
    } 
    catch (e) {
        common.setErrorLogs(apiType,'setEmployeeCurrentTracking','GET',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}
 
async function fetchLocationDetails(data,body){
  
    let companyName = body.companyName||'';
    let params = {data:data,body:body};         
    let address = null;
    let trace_distance = null;
    if(data && data.successstate == 1)
        return;
 
    if(data && data.address_not_found){
        if(data.geocodeApiKey && data.geocodeApiKey.toString().length && body.lat && body.lng ){
            try{
                 address = await fetchUrlData(`https://geocode.maps.co/reverse?lat=${body.lat}&lon=${body.lng}&api_key=${data.geocodeApiKey}`);
                }
            catch(e){                     
                common.setErrorLogs(apiType,'fetchLocationDetails','GET',params, e.message,null,companyName,null);
            }
        }
        if(address && address.result && address.result.boundingbox && address.result.boundingbox.length){
            let lat_start = Number(address.result.boundingbox[0]);
            let lat_end = Number(address.result.boundingbox[1]); 
            let lng_start = Number(address.result.boundingbox[2]); 
            let lng_end = Number(address.result.boundingbox[3]); 
            if(lat_start && lng_start && lat_end && lng_end && data.mapApiKey){
                let url = `https://maps.googleapis.com/maps/api/directions/json?origin=${lat_start},${lng_start}&destination=${lat_end},${lng_end}&mode=${routeOptions.travelMode}&units=${routeOptions.units}&language=${routeOptions.language}&region=${routeOptions.region}&key=${data.mapApiKey}&avoid=${routeOptions.avoid}`;
                let response = await fetchUrlData(url);
                    if(response && response.result && response.result.status == 'OK' && response.result.routes && response.result.routes[0] && response.result.routes[0].legs && response.result.routes[0].legs.length){
                        address.result.trace_range = (await computeTotals(response.result.routes[0].legs,'distance'));
                      
                    }
              }
        }
    }

    if(data && data.check_distance && data.mapApiKey ){
        if(data.last_lat && data.last_lng && body.lat && body.lng){
            if( Number(data.last_lat).toFixed(7) == Number(body.lat).toFixed(7) && Number(data.last_lng).toFixed(7) == Number(body.lng).toFixed(7)){
                trace_distance = 0;
                 
            }
            else{
                let url = `https://maps.googleapis.com/maps/api/directions/json?origin=${Number(data.last_lat)},${Number(data.last_lng)}&destination=${Number(body.lat)},${Number(body.lng)}&mode=${routeOptions.travelMode}&units=${routeOptions.units}&language=${routeOptions.language}&region=${routeOptions.region}&key=${data.mapApiKey}&avoid=${routeOptions.avoid}`;
                let response = await fetchUrlData(url);
                    if(response && response.result && response.result.status == 'OK' && response.result.routes && response.result.routes[0] && response.result.routes[0].legs && response.result.routes[0].legs.length){
                        trace_distance = (await computeTotals(response.result.routes[0].legs,'distance'));
                         
                    }
            }
        }
    }
     
    
        //return address.result;
        try{
            let fetchparams = {
                log_id:data.log_id,
                address:address && address.result ? JSON.stringify(address.result):'',
                trace_distance:trace_distance ,
                latlngid:data.latlngid              
            }
            let res  = await common.execProcedureOnDb('set_crm_trace',fetchparams,companyName);
        }
        catch(e){     
            common.setErrorLogs(apiType,'fetchLocationDetails','GET',params, e.message,null,companyName,null);
        }
    
}

async function calculateLatLngRange(address){
    let distance = 0;
    if(address && address.boundingbox && address.boundingbox.length){
        let lat_start = Number(address.boundingbox[0]);
        let lat_end = Number(address.boundingbox[1]); 
        let lng_start = Number(address.boundingbox[2]); 
        let lng_end = Number(address.boundingbox[3]); 
        if(lat_start && lng_start && lat_end && lng_end){
            let url = `https://maps.googleapis.com/maps/api/directions/json?origin=${lat_start},${lng_start}&destination=${lat_end},${lng_end}&mode=${routeOptions.travelMode}&units=${routeOptions.units}&language=${routeOptions.language}&region=${routeOptions.region}&key=${mapApiKey}&avoid=${routeOptions.avoid}`;
            let response = await fetchUrlData(url);
                if(response && response.result && response.result.status == 'OK' && response.result.routes && response.result.routes[0] ){
                   // let legsCount =  response.result.routes[0].legs? response.result.routes[0].legs.length:0;
                    let distance = (response.result.routes && response.result.routes[0] && response.result.routes[0].legs) ? (await computeTotals(response.result.routes[0].legs,'distance')):0;
            }
          }
    }
      return distance;
}

async function setCrmDeviceApprovalStatusForEmployee(req, res) {
    let companyName = req.body.companyName||'';
    try {
        let params = {
           request_id: req.body.requestId,
           manager_id:req.body.managerId,
           approval_status: req.body.approvalStatus, 
           approved_on:req.body.approvedOn??(await getFormattedDate()),
           reason_details:req.body.reason_details??'' 
        }
        
        let results = await common.execProcedureOnDb('set_crm_device_approval_status',params,companyName);
         
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        common.setErrorLogs(apiType,'setCrmDeviceApprovalStatusForEmployee','GET',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}
 

async function fetchUrlData(url) {
    return new Promise(function(resolve, reject) {
    axios.get(url).then((response) => { 
        resolve({result:response.data});
    }).catch((error) => {  
        console.log(error);    
        reject({error:error.message});  
          });
    });
}

async function fetchGeoCodeLocationDetails(data,companyName,empid){
        let address = null;
       
        if(data.geocodeApiKey && data.geocodeApiKey.toString().length){
            try{
                 address = await fetchUrlData(`https://geocode.maps.co/reverse?lat=${data.lat}&lon=${data.lng}&api_key=${data.geocodeApiKey}`);
                }
            catch(e){                
                common.setErrorLogs(apiType,'fetchGeoCodeLocationDetails','GET',data, e.message,null,companyName,null);
            }
          
            if(address && address.result){
                //return address.result;
                try{
                    let loc_params = {
                        latlngid:data.latlngid,
                        lat:data.lat,
                        lng:data.lng,
                        address:JSON.stringify(address.result),
                        created_on:(await getFormattedDate()), 
                        service:data.geocodeApiKey,                        
                    }
                    let res  = await common.execProcedureOnDb('set_crm_latlng_location',loc_params,companyName);
                }
                catch(e){                     
                    common.setErrorLogs(apiType,'fetchGeoCodeLocationDetails','GET',data, e.message,null,companyName,null);
                }
            
            }
            else {
                common.setErrorLogs(apiType,'fetchGeoCodeLocationDetails','GET',data, (address && address.error)?address.error:'' ,null,companyName,null);
            }
        }
  }
 

async function getCrmImageCaptured(req, res) {
    let companyName = (req.body && req.body.companyName)? req.body.companyName:'';
    var imageData={image:null,success : false};
        try {     
            imageData = await getCrmImageCapturedAsync(req.body,companyName); 
            if(imageData)
                res.send(imageData);
        }
        catch(e){
            common.setErrorLogs(apiType,'getCrmImageCaptured','get',req.body, e.message,null,companyName,null);
            //res.send({status: false,Message:e.message});
            res.send(imageData)
        }
}

async function crmHaversineDistanceCalculation(lat1, lon1, lat2, lon2) {
        // distance between latitudes
        // and longitudes
        let dLat = (lat2 - lat1) * Math.PI / 180.0;
        let dLon = (lon2 - lon1) * Math.PI / 180.0;           
        // convert to radiansa
        lat1 = (lat1) * Math.PI / 180.0;
        lat2 = (lat2) * Math.PI / 180.0;         
        // apply formulae
        let a = Math.pow(Math.sin(dLat / 2), 2) + Math.pow(Math.sin(dLon / 2), 2) * Math.cos(lat1) * Math.cos(lat2);
        let rad = 6371;
        let c = 2 * Math.asin(Math.sqrt(a));
        return rad * c;         
    } 

    
async function crmCalcualateDistance(empid,date_selected,last_trace_id) {
    // fetch last but one trace id with lat and lng for last and last but one.
    // validate trace type - if type is punch out, we need not calculate distance
    // for every punch in and punch out traces distance is calculated and updated in last location trace id
    // trigger calculations for every trace on time basis - cron job 
    // need to discuss about consideration of activity  
}

/** triggered when sales manager is login in mobile or web. */
async function setCrmEmployeeLocationRoutes(req, res){
    try{
        
      if(req.body.companyName){
          let today = new Date();
          let previousday = new Date();
          let beforepreviousday = new Date();
          previousday.setDate(previousday.getDate() - 1);
          beforepreviousday.setDate(beforepreviousday.getDate() - 2);
          let dates = [beforepreviousday,previousday,today]; 
          dates.forEach((date)=>{
              setCrmMapDistances(req.body.rm_id||0,date,req.body.companyName);
                });
                res.send({status: true,Message:'Distance mapping started.'});
      }
      else res.send({status: false,Message:'companyName not found.'});
      
    }
    catch(e){
      common.setErrorLogs(apiType,'setCrmEmployeeLocationRoutes','GET',req.body, e.message,null,companyName,null);
      res.send({status: false,Message:e.message});
    }
  }
  
  async function setCrmMapDistances(rm_id,selected_date,companyName) {
      try {
        
           let mapApiKey = null;
           let date = selected_date?new Date(selected_date):new Date();
           date = formatDate(date);

           if(!rm_id){
              return({ status: false, message: 'Manager Id is not valid.' });    
          }
          else{
              let params = {
                  rm_id: rm_id,
                  selected_date: date
              }
              
              let employeelist = await common.execProcedureOnDb('get_crm_employees_for_managers',params,companyName);
              if(employeelist.result && employeelist.result[0] ){
                 
                   employeelist.result.forEach(async(e)=>{
                    
                      if(e.attendance_id){
                              let params = {
                                  empid:e.empid,   
                                  manager_id:rm_id,               
                                  date_selected:date,
                                  is_employee_selected :1,
                                  map_distance:1
                              }
                               
                              let trackdataresult = await common.execProcedureOnDb('get_crm_selected_employee_traces',params,companyName);
                               
                              if(trackdataresult && trackdataresult.result && trackdataresult.result[0]){
                                await trackdataresult.result.sort((a, b) => a.id - b.id);
                                  if(!mapApiKey) 
                                      mapApiKey = trackdataresult.result[0].mapApiKey;
                                  if(mapApiKey)
                                      await getCrmSelectedEmployeeMapDistances(e,date,trackdataresult.result,mapApiKey,companyName);
                              }
                          }
                      });
              }
          }
          return({status:true});    
      } 
      catch (e) {
          common.setErrorLogs(apiType,'setCrmMapDistances','GET',{companyName:companyName,rm_id:rm_id,selected_date:selected_date}, e.message,null,companyName,null);
          return({status: false,Message:e.message});
          }
  }

  async function setCrmMapDistancesForEmployee(emp_id,selected_date,companyName) {
    let mapApiKey = null;
    let date = selected_date?new Date(selected_date):new Date();
    date = formatDate(date);
    let params = {
        empid:emp_id,   
        manager_id:0,               
        date_selected:date,
        is_employee_selected :1,
        map_distance:1
    }
    
    let trackdataresult = await common.execProcedureOnDb('get_crm_selected_employee_traces',params,companyName);
    if(trackdataresult && trackdataresult.result && trackdataresult.result[0]){
        await trackdataresult.result.sort((a, b) => a.id - b.id);
          if(!mapApiKey) 
              mapApiKey = trackdataresult.result[0].mapApiKey;
          if(mapApiKey)
              await getCrmSelectedEmployeeMapDistances({empid:emp_id},date,trackdataresult.result,mapApiKey,companyName);
      }
  }
  
  async function getCrmSelectedEmployeeMapDistances(employee,date_selected,trackdata,mapApiKey,companyName){
      let routeDistance = [];
      let routeOptions = { travelMode:'driving',units:'metric',region:'IN',language : 'en',avoid:'ferries|highways|tolls' };  /** for telugu - te,hindi - hi,  //https://developers.google.com/maps/faq#languagesupport */ 
        let attendance_type = null;
      try{
              for(var i=0;i<trackdata.length;i++){
                attendance_type = null;
                routeOptions.travelMode = 'driving';
                if(trackdata[i] && trackdata[i].attendance && trackdata[i].attendance.length){
                    trackdata[i].attendance = await connection.JsonStringToObject(trackdata[i].attendance);
                    trackdata[i].attendance.forEach(a=>{
                        if(a.attendance_type == 'out')
                            attendance_type = a.attendance_type;
                    });
                }
                if(trackdata[i] && trackdata[i].trace_type != 'out' && !(trackdata[i+1] && trackdata[i+1].route_id)){
                //if(trackdata[i] && attendance_type != 'out' && trackdata[i+1] && trackdata[i+1].direction_status != 'OK'){
                    if(trackdata[i] && Number(trackdata[i].lat) && Number(trackdata[i].lng) && trackdata[i+1] &&  Number(trackdata[i+1].lat) && Number(trackdata[i+1].lng)){ 
                        let haversinDistance = await crmHaversineDistanceCalculation(Number(trackdata[i].lat) , Number(trackdata[i].lng) , Number(trackdata[i+1].lat) , Number(trackdata[i+1].lng) );
                        if(haversinDistance && haversinDistance > 0.075){
                         let url = `https://maps.googleapis.com/maps/api/directions/json?origin=${Number(trackdata[i].lat)},${Number(trackdata[i].lng)}&destination=${Number(trackdata[i+1].lat)},${Number(trackdata[i+1].lng)}&mode=${routeOptions.travelMode}&units=${routeOptions.units}&language=${routeOptions.language}&region=${routeOptions.region}&key=${mapApiKey}&avoid=${routeOptions.avoid}`;
                         let response = await fetchUrlData(url);
                        
                          // https://maps.googleapis.com/maps/api/directions/json?origin=17.448907,78.404720&destination=17.451366,78.381203&key=<removed>
                          if(response && response.result && response.result.status == 'OK' && response.result.routes && response.result.routes[0] ){
                            
                                let travelhrs = trackdata[i].travel_time/60/60;
                                let travelkms =  (response.result.routes && response.result.routes[0] && response.result.routes[0].legs) ? (await computeTotals(response.result.routes[0].legs,'distance')):0;
                                // if((travelkms/1000)/travelhrs < 10 || (travelkms/1000)/travelhrs >95){
                                //     routeOptions.travelMode = 'walking';
                                //     url = `https://maps.googleapis.com/maps/api/directions/json?origin=${Number(trackdata[i].lat)},${Number(trackdata[i].lng)}&destination=${Number(trackdata[i+1].lat)},${Number(trackdata[i+1].lng)}&mode=${routeOptions.travelMode}&units=${routeOptions.units}&language=${routeOptions.language}&region=${routeOptions.region}&key=${mapApiKey}&avoid=${routeOptions.avoid}`;
                                //      response = await fetchUrlData(url);
                                // }
                            
                            if(response && response.result && response.result.status == 'OK' && response.result.routes && response.result.routes[0] ){
                                let legsCount =  response.result.routes[0].legs? response.result.routes[0].legs.length:0;
                                let routeDetails ={
                                    routeOptions:routeOptions,
                                    start_place_id: response.result.geocoded_waypoints[0].place_id,
                                    end_place_id: response.result.geocoded_waypoints[1].place_id,
                                    summary: response.result.routes[0].summary,
                                    warnings:response.result.routes[0].warnings,
                                    //response:JSON.stringify(response),
                                    route_type:trackdata[i].route_type?trackdata[i].route_type:''
                                }
    
                                routeDistance.push({
                                      trace_begin_id : trackdata[i].id,
                                      trace_end_id : trackdata[i+1].id,
                                      start_address: response.result.routes[0].legs[0].start_address,
                                      end_address: response.result.routes[0].legs[legsCount - 1].end_address,
                                      distance : (response.result.routes && response.result.routes[0] && response.result.routes[0].legs) ? (await computeTotals(response.result.routes[0].legs,'distance')):0,  
                                      avg_time : (response.result.routes && response.result.routes[0] && response.result.routes[0].legs) ? (await computeTotals(response.result.routes[0].legs,'duration')):0,     
                                      details: routeDetails,        
                                      travelMode :routeOptions.travelMode,
                                      created_on: formatDate(new Date()),
                                      direction_status : response.result.status?response.result.status:''
                                  });
                            // }
                                }
                          }
                        }
                     }
                  }  
                   
              }
              let params= {
                  empid:employee.empid,
                  date_selected:date_selected,
                  routeDistances:JSON.stringify(routeDistance)
              }
              
              let results =  await common.execProcedureOnDb('set_crm_employee_location_routes',params,companyName);
            //  console.log(results);
              if(results.result){
                return {status:true};
              }
              else return {status:false};
          }
      catch(e){
          common.setErrorLogs(apiType,'getCrmSelectedEmployeeMapDistances','GET',{empid:employee.empid, date_selected:date_selected}, e.message,null,companyName,null);
          return {status:false};
      }
  }
  async function computeTotals(legs,type) {
    let total = 0;
    for (let i = 0; i < legs.length; i++) {
        if(legs[i] && legs[i][type] && legs[i][type].value){
            total += legs[i][type].value;
        }
    }
    return total;
    }
  function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Adding 1 because months are zero-based
    const day = String(date.getDate()).padStart(2, '0');
 
    return `${year}-${month}-${day}`;
}


async function getCrmSelectedEmployeeRoutes(req,res){
    let jsn = JSON.parse(req.params.data);
    let companyName = jsn.companyName||'';
    try {
        let params = {
            empid:jsn.empid,
            date_selected:formatDate(new Date(jsn.date_selected))
        }
      
        let results = await common.execProcedureOnDb('get_crm_selected_employee_routes',params,companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
                for(var i=0;i<results.result.length;i++){
                    results.result[i].details = [];
                    if(results.result[i].activities && results.result[i].activities.toString().length){
                        results.result[i].activities = await connection.JsonStringToObject(results.result[i].activities);
                        results.result[i].activities.forEach(a=>{ results.result[i].details.push(a);   });
                    }
                        
                    if(results.result[i].attendance && results.result[i].attendance.toString().length){
                        results.result[i].attendance = await connection.JsonStringToObject(results.result[i].attendance);
                        results.result[i].attendance.forEach(a=>{ results.result[i].details.push(a);   });
                    }
                    if(results.result[i].filepath && results.result[i].details && results.result[i].details.length){
                    for(let d=0;d < results.result[i].details.length;d++){
                        results.result[i].details[d].display = (d===0)?true:false;
                        if(results.result[i].details[d].filename){
                            try{
                                results.result[i].details[d].imageData = await getCrmImageCapturedAsync({
                                filepath:results.result[i].filepath,filename:results.result[i].details[d].filename},companyName);
                            }
                            catch(err) {
                                results.result[i].details[d].imageData = ({image:null,error : err.message,success : false}); 
                                    }
                            }
                        }
                    }
                }
                res.send({ data: results.result,status: true });
            }
        }
    catch(e){
        await common.setErrorLogs(apiType,'getCrmSelectedEmployeeRoutes','get',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
    }
}

async function getFormattedDate(date = null){
    let currentDate = date ? (new Date(date)):(new Date());
    // Extract date and time components
    let year = currentDate.getFullYear();
    let month = String(currentDate.getMonth() + 1).padStart(2, '0'); // Months are zero-based
    let day = String(currentDate.getDate()).padStart(2, '0');
    let hours = String(currentDate.getHours()).padStart(2, '0');
    let minutes = String(currentDate.getMinutes()).padStart(2, '0');
    let seconds = String(currentDate.getSeconds()).padStart(2, '0');
    // Create a formatted string without timezone information
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

async function getCrmEmployeeTracesSummeryForSupeerAdmin(req,res){
    let jsn = JSON.parse(req.params.data);
 
    let companyName = jsn.companyName||'';
try {
    let params = {
        empid:jsn.empid??null,
        manager_id:jsn.manager_id??null,
        from_date:jsn.from_date??null,
        to_date :jsn.to_date??null,
    }
     
    let results = await common.execProcedureOnDb('get_crm_employee_traces_summery_for_super_admin',params,companyName);
    if(results.err)
            res.send({ status: false, message: results.err });    
    else if(results.result ){
             res.send({ data: results.result,status: true });
    }
}
catch(e){
    await common.setErrorLogs(apiType,'getCrmEmployeeTracesSummeryForSupeerAdmin','get',req.body, e.message,null,companyName,null);
    res.send({status: false,Message:e.message});
    }


}

async function getCrmDeviceApprovalsForSelectedManagers(req,res){
    let jsn = JSON.parse(req.params.data); 
    let companyName = jsn.companyName||'';
try {
    let params = {
        location_ids:jsn.location_ids??[],
        manager_ids:jsn.manager_ids??[],
        selected_date:jsn.selected_date??null,
        selected_type:jsn.selected_type??'Pending'
    }
     
    let results = await common.execProcedureOnDb('get_crm_device_approvals_for_selected_managers',params,companyName);
    if(results.err)
            res.send({ status: false, message: results.err});    
    else if(results.result ){
             res.send({ data: results.result,status: true});
    }
}
catch(e){
    await common.setErrorLogs(apiType,'getCrmDeviceApprovalsForSelectedManagers','get',req.body, e.message,null,companyName,null);
    res.send({status: false,Message:e.message});
    }
}

async function getCrmClientAssociateTypesMaster(req,res){
    let jsn = JSON.parse(req.params.data);
 
    let companyName = jsn.companyName||'';
try {
    let params = {
        pagenumber:jsn.pagenumber??1,
        pagesize:jsn.pagesize??5
    }
     
    let results = await common.execProcedureOnDb('get_crm_client_employee_types_master',params,companyName);
    if(results.err)
            res.send({ status: false, message: results.err });    
    else if(results.result ){
             res.send({ data: results.result,status: true });
    }
}
catch(e){
    await common.setErrorLogs(apiType,'getCrmClientAssociateTypesMaster','get',req.body, e.message,null,companyName,null);
    res.send({status: false,Message:e.message});
    }
}


async function getCrmClientAssociateTypes(req,res){
    let jsn = JSON.parse(req.params.data);
 
    let companyName = jsn.companyName||'';
try {
    let params = {
        employee_status:jsn.employee_status??1,
    }
     
    let results = await common.execProcedureOnDb('get_crm_client_employee_types',params,companyName);
    if(results.err)
            res.send({ status: false, message: results.err });    
    else if(results.result ){
             res.send({ data: results.result,status: true });
    }
}
catch(e){
    await common.setErrorLogs(apiType,'getCrmClientAssociateTypes','get',req.body, e.message,null,companyName,null);
    res.send({status: false,Message:e.message});
    }
}

async function getCrmClientAssociateQualificationTypesMaster(req,res){
    let jsn = JSON.parse(req.params.data);
 
    let companyName = jsn.companyName||'';
try {
    let params = {
        pagenumber:jsn.pagenumber??1,
        pagesize:jsn.pagesize??5
    }
     
    let results = await common.execProcedureOnDb('get_crm_client_employee_qualification_types_master',params,companyName);
    if(results.err)
            res.send({ status: false, message: results.err });    
    else if(results.result ){
             res.send({ data: results.result,status: true });
    }
}
catch(e){
    await common.setErrorLogs(apiType,'getCrmClientAssociateQualificationTypesMaster','get',req.body, e.message,null,companyName,null);
    res.send({status: false,Message:e.message});
    }
}

async function getCrmClientAssociateQualificationTypes(req,res){
    let jsn = JSON.parse(req.params.data);
 
    let companyName = jsn.companyName||'';
try {
    let params = {
        qualification_status:jsn.qualification_status??1
    }
     
    let results = await common.execProcedureOnDb('get_crm_client_employee_qualification_types',params,companyName);
    if(results.err)
            res.send({ status: false, message: results.err });    
    else if(results.result ){
             res.send({ data: results.result,status: true });
    }
}
catch(e){
    await common.setErrorLogs(apiType,'getCrmClientAssociateQualificationTypes','get',req.body, e.message,null,companyName,null);
    res.send({status: false,Message:e.message});
    }
}

async function getCrmClientAssociateSpecializationTypesMaster(req,res){
    let jsn = JSON.parse(req.params.data);
 
    let companyName = jsn.companyName||'';
try {
    let params = {
        pagenumber:jsn.pagenumber??1,
        pagesize:jsn.pagesize??5
    }
     
    let results = await common.execProcedureOnDb('get_crm_client_employee_specialization_types_master',params,companyName);
    if(results.err)
            res.send({ status: false, message: results.err });    
    else if(results.result ){
             res.send({ data: results.result,status: true });
    }
}
catch(e){
    await common.setErrorLogs(apiType,'getCrmClientAssociateSpecializationTypesMaster','get',req.body, e.message,null,companyName,null);
    res.send({status: false,Message:e.message});
    }
}

async function getCrmClientAssociateSpecializationTypes(req,res){
    let jsn = JSON.parse(req.params.data);
 
    let companyName = jsn.companyName||'';
try {
    let params = {
        specialization_status:jsn.specialization_status??1,
        qualification_type_id:jsn.qualification_type_id??null
    }
     
    let results = await common.execProcedureOnDb('get_crm_client_employee_specialization_types',params,companyName);
    if(results.err)
            res.send({ status: false, message: results.err });    
    else if(results.result ){
             res.send({ data: results.result,status: true });
    }
}
catch(e){
    await common.setErrorLogs(apiType,'getCrmClientAssociateSpecializationTypes','get',req.body, e.message,null,companyName,null);
    res.send({status: false,Message:e.message});
    }
}

 async function setCrmClientAssociateType(req, res) {
    let companyName = req.body.companyName||'';
    try {
        let params = {
            employee_type_id:req.body.type_id,
            employee_type:req.body.type,
            et_status: req.body.status,
            created_on: await getFormattedDate(),
            created_by:req.body.created_by
        }
        
        let results = await common.execProcedureOnDb('set_crm_client_employee_type',params,companyName);
        
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        common.setErrorLogs(apiType,'setCrmClientAssociateType','GET',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}


async function setCrmClientAssociateQualificationType(req, res) {
    let companyName = req.body.companyName||'';
    try {
        let params = {
            qualification_type_id :req.body.type_id,
            qualification_type :req.body.type,
            qt_status: req.body.status,
            created_on: await getFormattedDate(),
            created_by:req.body.created_by
        }
        
        let results = await common.execProcedureOnDb('set_crm_client_employee_qualification_type',params,companyName);
        
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        common.setErrorLogs(apiType,'setCrmClientAssociateQualificationType','GET',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}


async function setCrmClientAssociateSpecializationType(req, res) {
    let companyName = req.body.companyName||'';
    try {
        let params = {
            specialization_type_id :req.body.type_id,
            specialization_type:req.body.type,
            qualification_type_id :null,
            st_status: req.body.status,
            created_on: await getFormattedDate(),
            created_by:req.body.created_by
        }
        
        let results = await common.execProcedureOnDb('set_crm_client_employee_specialization_type',params,companyName);
        
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        common.setErrorLogs(apiType,'setCrmClientAssociateSpecializationType','GET',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}

 
async function getCrmClientAssociatesReport(req, res) {
    let jsn = JSON.parse(req.params.data);
    let companyName =jsn.companyName||'';
    try {
        let params = {
            associate_type_ids:jsn.associate_type_ids??[0],
            qualification_ids :jsn.qualification_ids??[0],
            specification_ids :jsn.specification_ids??[0],
            search_param:jsn.search_param??null,
            from_date: jsn.from_date ?? null,
            to_date: jsn.to_date ?? null
        }
        let results = await common.execProcedureOnDb('get_crm_client_associates_report',params,companyName);
        
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        common.setErrorLogs(apiType,'getCrmClientAssociatesReport','GET',req.params, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}

async function getCrmClientDashboardNames(req, res) {
    let companyName = req.params.companyName||'';
    try {
        let results = await common.execProcedureOnDb('get_crm_client_dashboard_Names',{empid: req.params.empId},companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){

            results.result?.forEach(d =>{
                if(d && d.back_color_json && typeof d.back_color_json == 'string' )
                d.back_color_json = JSON.parse(d.back_color_json );
                d.back_color_json?.forEach((c) =>{  c.isSelected = true;   });
            });
            
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'getCrmClientDashboardNames','GET',req.params, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}

async function getCrmPaymentModes(req, res) {
    let companyName = req.params.companyName||'';
    try {
        let results = await common.execProcedureOnDb('get_crm_payment_modes',{},companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'getCrmPaymentModes','GET',req.params, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}

async function getCrmClientsPaymentsData(req, res) {
    let jsn = JSON.parse(req.params.data);
    let companyName =jsn.companyName||'';
    try {
        let params ={
            'trans_id':jsn.trans_id||0,
            'client_id': jsn.client_id,
            'product_id': jsn.product_id,
            'mode_id': jsn.mode_id,
            'from_date': jsn.from_date||null,
            'to_date': jsn.to_date||null,
            'created_by': jsn.created_by||0
          }
        let results = await common.execProcedureOnDb('get_crm_client_transactions_detailed',params,companyName);
        
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        common.setErrorLogs(apiType,'getCrmClientsPaymentsData','GET',req.params, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}

async function setCrmClientTransaction(req, res) {
    let companyName = req.body.companyName||'';
    try {
        let params = {
            'trans_id': req.body.trans_id||0,
            'client_id': req.body.client_id||0,
            'product_id':req.body.product_id||0,
            'amount':req.body.amount||0,
            'mode_id': req.body.mode_id||0,
            'description' : req.body.description||'',
            'created_on':req.body.created_on||await getFormattedDate(),
            'created_by':req.body.created_by||0
        }
        
        let results = await common.execProcedureOnDb('set_crm_client_transactions',params,companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        common.setErrorLogs(apiType,'setCrmClientTransaction','GET',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}

async function getEmployeeProfileFDValidate(companyName, branch,base64,empid) {
    try{         
        const credentials = new AWS.SharedIniFileCredentials({profile: 'sprypleadmin-general'});
        AWS.config.credentials = credentials;
        AWS.config.update({region:'ap-south-1'});
        const client = new AWS.Rekognition();
        const bucketname =  companyName.toLowerCase()+branch.toLowerCase();
         
        /**Here converting uploaded base64 format to buffer */
            const imageBlob = Buffer.from(base64,'base64');
    //    const queryFaceParams = {
    //      Image: {
    //        Bytes: imageBlob,
    //      },
    //    };
     
    //    const queryFaceResponse = await client.detectFaces(queryFaceParams).promise();
    //    if (!queryFaceResponse.FaceDetails || queryFaceResponse.FaceDetails.length === 0) {
    //      console.log('No face found in the query image');
    //      return 0;
    //    }
     
       // Compare the query face with reference faces in the S3 bucket
     
         const referenceFaceParams = {
           SimilarityThreshold: 70, // Adjust the similarity threshold as needed
           SourceImage: {
             S3Object: {
               Bucket: bucketname,
               Name: empid ,
             },
           },
           TargetImage: {
             Bytes: imageBlob,
           },
         };
        try{
           const comparisonResponse = await client.compareFaces(referenceFaceParams).promise();
        
           if (comparisonResponse.FaceMatches && comparisonResponse.FaceMatches.length > 0) {
            //    console.log(`Match found in ${referenceImages}`);
            //    console.log(`Match found in ${referenceImage.key}`);
               return true;
             // res.send({status:true,message:'Image already Existed'})
               // console.log(`Similarity: ${comparisonResponse.FaceMatches[0].Similarity}`);
             }
             else { 
                //res.send({status:false,message:'Image Not Existed'});
                
                return false;
             }
           
        }
        catch(e){
            
          return false;
        //  res.send({status:false,message:e})
        }

    }
    catch(e){
        
        return false;
      //  res.send({status:false,message:e})
    } 
}

async function getCrmEmpLiveStatus(req,res){
    let empid = req.params.empid;    
    let companyName = req.params.companyName||'';
    if(empid && companyName){
        try {            
            let params = {
                empid:empid,
                date_selected:(await getFormattedDate())
            }
            let results = await common.execProcedureOnDb('get_crm_emp_live_tracking_status',params,companyName);
            if(results.err)
                    res.send({ status: false, message: results.err });    
            else if(results.result ){
                     res.send({ data: results.result,status: true });
            }
        }
        catch(e){
            await common.setErrorLogs(apiType,'getCrmEmpLiveStatus','get',req.params, e.message,null,companyName,null);
            res.send({status: false,Message:e.message});
        }
    }
    else res.send({status: false,Message:'Please provide employee information'});
    
}

async function getSprypleData(req,res){
    let jsonData = req.params.data?JSON.parse(req.params.data):{};    
    let companyName = req.params.companyName||'';
    let procedure = req.params.procedure||'';
        
    if(procedure && companyName){
        try {                  
            let results = await common.execProcedureOnDb(procedure,jsonData,companyName);        
            if(results.err)
                    res.send({ status: false, message: results.err });    
            else if(results.result ){
                     res.send({ data: results.result,status: true });
            }
        }
        catch(e){
            await common.setErrorLogs(apiType,'getSprypleData'+procedure,'get',jsonData, e.message,null,companyName,null);
            res.send({status: false,Message:e.message});
        }
    }
    else res.send({status: false,Message:'Please provide required information'});
}

async function updateSprypleData(req, res) {
    let data = (req.body && req.body.data)?req.body.data : null;
    let mainParams = (req.body && req.body.mainParams)?req.body.mainParams : null;
    let companyName = (mainParams && mainParams.companyName)? mainParams.companyName:'';
    let procedure = (mainParams && mainParams.procedure)? mainParams.procedure:'';
    if(procedure && companyName && data){
        try {            
            let results = await common.execProcedureOnDb(procedure,data,companyName);        
            if(results.err)
                    res.send({ status: false, message: results.err });    
            else if(results.result ){
                     res.send({ data: results.result,status: true });
            }
        }
        catch(e){
            await common.setErrorLogs(apiType,'updateSprypleData'+procedure,'get',data, e.message,null,companyName,null);
            res.send({status: false,Message:e.message});
        }
    }
    else res.send({status: false,Message:'Please provide information'});
}

async function setCrmSelectedEmployeeLocationRoutes(req, res){
    let companyName = req.body.companyName||'';
    let re_calculate = 1; //  req.body.re_calculate?req.body.re_calculate:0;
    try{        
      
        if(companyName){
            if(re_calculate){            
                let params = {
                    empid:req.body.empid,
                    date_selected:req.body.date_selected,
                    route_type:''
                }
                let update_previous = await common.execProcedureOnDb('update_crm_selected_employee_routes',params,companyName);  
              
                if(update_previous.err)
                    res.send({ status: false, message: update_previous.err });    
                else if(update_previous.result && update_previous.result[0] && update_previous.result[0].successstate == 0 ){
                    await setCrmMapDistancesForEmployee(req.body.empid,req.body.date_selected,companyName);
                    res.send({status: true,Message:'Distance calculation completed'});
                } else res.send({status: false,Message:'Distance calculation not completed'});
            }else{
                await setCrmMapDistancesForEmployee(req.body.empid,req.body.date_selected,companyName);
                res.send({status: true,Message:'Distance calculation completed'});
            }
        }  else res.send({status: false,Message:'companyName not found.'});
      }
      catch(e){
        common.setErrorLogs(apiType,'setCrmEmployeeLocationRoutes','GET',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
      }
}



async function setCrmKilometerApprovals(req, res) {
    let companyName = req.body.companyName||'';
    try {
        let params = {
            action_by:req.body.action_by||0,
            action_on:req.body.action_on||(await getFormattedDate()),
            action_status:req.body.action_status,
            user_role:req.body.user_role,
            km_json: JSON.stringify(req.body.km_json),  //
        }
        
        let results = await common.execProcedureOnDb('set_crm_emp_km_approvals',params,companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        common.setErrorLogs(apiType,'setCrmKilometerApprovals','GET',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}


async function setCrmKilometerClaimsFinance(req, res) {
    let companyName = req.body.companyName||'';
    try {
        let params = {
            action_by:req.body.action_by||0,
            action_on:req.body.action_on||(await getFormattedDate()),
            bill_date:req.body.bill_date,
            action_status:req.body.action_status,
            km_json: JSON.stringify(req.body.km_json),
            km_totals: JSON.stringify(req.body.km_totals)
        }
        
        let results = await common.execProcedureOnDb('set_crm_emp_km_claims_finance',params,companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        common.setErrorLogs(apiType,'setCrmKilometerClaimsFinance','GET',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}

async function getCrmActivitiesForSelectedClient(req,res){ 
    let act_types = [];
    let companyName = req.params.companyName||'';
    try {
        let params = {
            manager_id:req.params.manager_id??0,
            empid:req.params.emp_id??0,
            client_id:req.params.client_id??0             
        }
        
        let results = await common.execProcedureOnDb('get_crm_activities_for_selected_client',params,companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
                for(var i=0;i<results.result.length;i++){
                    if(results.result[i].activity_type){
                        let act_type_found = false;
                        act_types.forEach(a=>{
                            if(a.type == results.result[i].activity_type){
                                act_type_found = true;
                                a.count = a.count + 1;
                            }
                        });
                        if(!act_type_found){
                            act_types.push({type:results.result[i].activity_type,count:1});
                        }
                    }
                    if(results.result[i].filepath){
                        if(results.result[i].filename && results.result[i].filename.toString().length){
                            try{
                                results.result[i].imageData = await getCrmImageCapturedAsync({
                                filepath:results.result[i].filepath,filename:results.result[i].filename},companyName);
                            }
                            catch(err) {
                                results.result[i].imageData = ({image:null,error : err.message,success : false}); 
                                    }
                        }
                    }
                }
            res.send({ data: results.result,activity_counts:act_types,status: true });
        }
    }
    catch(e){
        common.setErrorLogs(apiType,'getCrmActivitiesForSelectedClient','get',req.params, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
    }
}


async function setCrmActivityAssignment(req, res) {
    let companyName = req.body.companyName||'';
    try {
        let params = {
                activity_id:req.body.activity_id,
                assigned_to: req.body.assigned_to,
                assigned_by: req.body.assigned_by,
                assigned_on: req.body.assigned_on?req.body.assigned_on:(await getFormattedDate())
            }
        
        let results = await common.execProcedureOnDb('set_crm_activity_assignment',params,companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        common.setErrorLogs(apiType,'setCrmActivityAssignment','GET',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}

// async function addWatermarkToBase64(base64Str) {
//     try {      
//       let base64Data = base64Str.replace(/^data:image\/\w+;base64,/, "");   // Strip off the data:image/jpeg;base64, part        
//       let imageBuffer = Buffer.from(base64Data, 'base64');                  // Convert base64 string to buffer     
//       let image = await Jimp.read(imageBuffer);                              // Read the image with Jimp     
//       let watermarkText = new Date().toLocaleString();                      // Create watermark text (e.g., timestamp)      
//       let font = await Jimp.loadFont(Jimp.FONT_SANS_32_WHITE);              // Load the font     
//       image.print(font, 10, 10, watermarkText);                             // Add the watermark text to the image (top-left corner)      
//       let watermarkedBase64 = await image.getBase64Async(Jimp.MIME_JPEG);   // Convert the modified image back to Base64  
//       return {status:true,result:watermarkedBase64};                       // This is your watermarked Base64 image  
//     } catch (error) {
//       console.error("Error adding watermark:", error);
//       return {status:false, result:base64Str, error:error};                  
//     }
//   }


async function getCrmSelectedEmployeeRoutesOnDates(req,res){
    let jsn = JSON.parse(req.params.data);
    let companyName = jsn.companyName||'';
    try {
        let params = {
            empid:jsn.empid??null,
            manager_id:jsn.manager_id??null,
            from_date:jsn.from_date??null,
            to_date :jsn.to_date??null,
        }
      
        let results = await common.execProcedureOnDb('get_crm_selected_employee_routes_on_dates',params,companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
                for(var i=0;i<results.result.length;i++){
                    results.result[i].details = [];
                    if(results.result[i].activities && results.result[i].activities.toString().length){
                        results.result[i].activities = await connection.JsonStringToObject(results.result[i].activities);
                        results.result[i].activities.forEach(a=>{ results.result[i].details.push(a);   });
                    }
                        
                    if(results.result[i].attendance && results.result[i].attendance.toString().length){
                        results.result[i].attendance = await connection.JsonStringToObject(results.result[i].attendance);
                        results.result[i].attendance.forEach(a=>{ results.result[i].details.push(a);   });
                    }
                    if(results.result[i].filepath && results.result[i].details && results.result[i].details.length){
                    for(let d=0;d < results.result[i].details.length;d++){
                        results.result[i].details[d].display = (d===0)?true:false;
                        if(results.result[i].details[d].filename){
                            try{
                                results.result[i].details[d].imageData = await getCrmImageCapturedAsync({
                                filepath:results.result[i].filepath,filename:results.result[i].details[d].filename},companyName);
                            }
                            catch(err) {
                                results.result[i].details[d].imageData = ({image:null,error : err.message,success : false}); 
                                    }
                            }
                        }
                    }
                }
                res.send({ data: results.result,status: true });
            }
        }
    catch(e){
        await common.setErrorLogs(apiType,'getCrmSelectedEmployeeRoutes','get',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
    }
}


async function setCrmDynamicColumns(req, res) { 
  
    let companyName = req.body.companyName||'';
    try {   
            let params ={
               report_id:req.body.report_id,
               report_columns:JSON.stringify(req.body.report_columns)
                }
                  
            let results = await common.execProcedureOnDb('set_crm_dynamic_columns',params,companyName,'POST');
            if(results.err)
                res.send({ status: false, message: results.err });    
            else if(results.status ){
            res.send({ data: results.result,status: true });
            }
        }
    catch (e) {
        await common.setErrorLogs(apiType,'setCrmDynamicColumns','POST',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}

async function getSprypleFunctionData(req,res){
    let jsonData = req.params.data?JSON.parse(req.params.data):{};    
    let companyName = req.params.companyName||'';
    let f_name = req.params.function_name||'';
   
    if(f_name && companyName){
        try {            
            let results = await common.execFunctionOnDb(f_name,jsonData,companyName);
          
            if(results.err)
                    res.send({ status: false, message: results.err });    
            else if(results.result && results.result.result ){
                     res.send({ data: results.result.result,status: true });
            }
        }
        catch(e){
            await common.setErrorLogs(apiType,'getSprypleData'+procedure,'get',jsonData, e.message,null,companyName,null);
            res.send({status: false,Message:e.message});
        }
    }
    else res.send({status: false,Message:'Please provide required information'});
}

    async function sendFcmNotitications(params,companyName){
        let notifications = {count:0,results:[],error:null};
        return new Promise(async function(resolve, reject) {
            try {     
                  let isTrackRadius = await common.execFunctionOnDb('fn_get_crm_configure_value',{ config_name: 'TRACK_RADIUS_EXCEEDED'},companyName);
                  if(isTrackRadius && isTrackRadius.result && isTrackRadius.result.result){
                    let track_radius_time = await connection.setCompanyIsTrackRadiusTime(companyName);
                     let offset =await fcm_service.get_notification_offset();
                     let results = await common.execProcedureOnDb('get_crm_trace_radius_exceeded_by_employee',{empid:params.created_by,notification_offset:offset},companyName);
                       if(results.err){
                            common.setErrorLogs(apiType,'sendFcmNotitications - get_crm_trace_radius_exceeded_by_employee','GET',{}, JSON.stringify(results||[]),null,companyName,null);
                            reject({success: false,  message: "Something went wrong" });
                        }else {
                            if(results.result && results.result.length){
                                notifications.count = results.result.length;
                                for(let m=0;m<results.result.length;m++){
                                    let notification_result = {success:false,message:'Failed to send Notification.',notification:results.result[m]};
                                    if(results.result[m].mgr_fcm_device && results.result[m].mgr_fcm_device != '' && results.result[m].message && results.result[m].message != ''){
                                        let message = {
                                            token: results.result[m].mgr_fcm_device,
                                            notification: { title: 'Employee Exceeded',  body: `${results.result[m].message}` },
                                            data: {employee_id: `${params.created_by}`, traced_at: `${params.created_on}`}
                                            };
                                        
                                            let notified =await fcm_service.sendPushNotification(message,companyName);
                                            notification_result = notified; 
                                            if(notified.success && notified.result){
                                                notified_params = {
                                                    track_radius_id:results.result[m].track_radius_id,
                                                    notified_on: (await getFormattedDate()),
                                                    notification_type:'push_notification'
                                                }
                                                let updateNotified = await common.execProcedureOnDb('set_crm_trace_radius_exceeded_notified',notified_params,companyName);
                                                if(updateNotified.err){
                                                    common.setErrorLogs(apiType,'sendFcmNotitications-set_crm_trace_radius_exceeded_notified','POST',notified_params, updateNotified.err,null,companyName,null); 
                                                }
                                            } 
                                            
                                    } else notification_result.message = (!results.result[m].message || results.result[m].message == '') ? 'Empty message found':'Device token(Firebase) not found';

                                    if(!notification_result.success){
                                        common.setErrorLogs(apiType,'sendFcmNotitications','POST',results.result[m], notification_result,null,companyName,null); 
                                        if(results.result[m].manager_officeemail && common.isEmailValid(results.result[m].manager_officeemail)){
                                        let mailed = crmSendmail_notification_failed(results.result[m],notification_result,companyName);
                                        notification_result = mailed;
                                        }
                                    }
                                    notifications.results.push(notification_result);
                                }
                            }
                            resolve({success: true, message:'Notifications sent.', notifications: notifications });
                        }
                    }else{
                        resolve({success: false, message:'Notifications service stopped.', notifications: notifications });
                    } 
                  } 
             catch (error) {
                notifications.message = error.message;
                await common.setErrorLogs(apiType,'sendFcmNotitications','POST',params, error,null,companyName,null);
                console.error("Error:", error);
                reject({success: false,  message: error.message , notifications: notifications });
            }
        });
      
    }

    async function crmSendmail_notification_failed(params,notify_err,companyName) {   
        let mailed = {success:false,message:'Failed To Sent  Mail'};  
        try { 
            let issue_header = (notify_err && notify_err.message)? `Action Required – Push Notification Delivery Issue`:``;
            let issue_found = (notify_err && notify_err.message)? `<p style="color:black">We attempted to send a push notification to the specified mobile device, but encountered the following error: ${notify_err.message} from fire base functionality.</p>`:``;
            let issue_notify = (notify_err && notify_err.message)? `<p style="color:black">To continue receiving notifications, please log in to the app on the specified mobile and avoid clearing its data. Feel free to reach out if you need any assistance.</p> `:``;
        
            let nodemailer_options = await connection.getSpryple_mail_options();
            var html = `<html> <head> <title>Employee exceeded - ${params.emp_name}</title></head>
            <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
            <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">          
            <p style="color:black">Hi ${params.rm_name},</p>        
            <p style="color:black">${params.message}</p>
            <p style="color:red;font-weight:bold">${issue_header}</p>
             <p style="color:black">${issue_found}</p>
              <p style="color:black">${issue_notify}</p>
            <p style="color:black">Best regards,</p>        
            <p style="color:black;font-weight:bold">Spryple Mailer Team</p>
            <hr style="border: 0; border-top: 3px double #8c8c8c"/>
            </div></body></html> `;
      
          var mailOptions = {
            from:nodemailer_options.auth.user,  
            to: params.manager_officeemail,
            cc:params.reportingemail!=null?params.reportingemail:'',
            subject: "Employee exceeded - "+ params.emp_name,
            html: html,
          };
            
            var transporter = nodemailer.createTransport(nodemailer_options);
            transporter.sendMail(mailOptions,async function (error, info) {
                if (error) {
                    common.setErrorLogs(apiType,'sendmail','POST',params, error,null,companyName,null);
                   console.log("Failed To Sent  Mail", error);
                } else {
                    mailed.success = true;
                    mailed.message = "Mail Sent Successfully.";
                  notified_params = {
                    track_radius_id:params.track_radius_id,
                    notified_on: (await getFormattedDate()),
                    notification_type:'sent_mail'
                }
                  let updateNotified = await common.execProcedureOnDb('set_crm_trace_radius_exceeded_notified',notified_params,companyName);
                  if(updateNotified.err){
                      common.setErrorLogs(apiType,'crmSendmail_notification_failed-set_crm_trace_radius_exceeded_notified','POST',notified_params, updateNotified.err,null,companyName,null); 
                  } else {
                    mailed.message = `${mailed.message} Notification result updated in database.`
                  }
                }
              });
              return mailed;
        } 
        catch (e) {
            mailed.message = e.message;
            common.setErrorLogs(apiType,'crmSendmail_notification_failed','POST',{}, mailed,null,companyName,null);
        }
    }
      async function setCrmReference(req, res) {   
        let companyName = req.body.companyName||'';
        try {   
           
                let params ={
                    reference_id:req.body.reference_id,
                    reference_name:req.body.reference_name,
                    color:req.body.color,
                    is_active:req.body.is_active,
                    created_on:req.body.created_on,
                    created_by:req.body.created_by
                }
                    
                let results = await common.execProcedureOnDb('set_crm_reference',params,companyName,'POST');
                if(results.err)
                    res.send({ status: false, message: results.err });    
                else if(results.status ){
                res.send({ data: results.result,status: true });
                }
            }
        catch (e) {
            await common.setErrorLogs(apiType,'setCrmReference','POST',req.body, e.message,null,companyName,null);
            res.send({status: false,Message:e.message});
            }
    }

    
async function deleteCrmReference(req, res) {
    let companyName = req.params.companyName;
    try {
        let results = await common.execProcedureOnDb('delete_crm_reference',{reference_id:req.params.reference_id,empid:req.params.empid},companyName,'DELETE');
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'deleteCrmReference','DELETE',req.params, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }      
}
  
async function validateCrmClientsDataFromExcel(req, res) {
    let companyName = req.params.companyName;
    try {
      
        let req_data = {
            empid:req.params.empid,
		    clients_json: JSON.stringify(req.body),    
            date:req.params.date        
        }
        let results = await common.execProcedureOnDb('validate_crm_clients_data_from_excel',req_data,companyName,'GET');
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'validateCrmClientsDataFromExcel','DELETE',req.params, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }      
}


async function addMasterData(req, res) {
    let companyName = req.body.companyName||'';
    try {
        let params ={
            master_value:req.body.master_value,
            master_type:req.body.master_type,
            created_by:req.body.created_by,
            created_on:req.body.created_on,
            country_selected:req.body.country_selected,     
            state_selected:req.body.state_selected,     
        } 
         
        let results = await common.execProcedureOnDb('add_master_data',params,companyName,'POST');
        
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'addMasterData','POST',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }      
    
}


async function setCrmClientsDataFromExcel(req, res) {
    let companyName = req.params.companyName||'';
    try {

        let params ={
            empid :req.params.empid,
            clients_json:  JSON.stringify(req.body),    
            created_on:req.params.created_on,
            lead_status_default :req.params.lead_status_default,
            activity_status_default :req.params.activity_status_default,
            activity_type_default :req.params.activity_type_default,
            lead_source_default:req.params.lead_source_default,
            file_name:req.params.file_name,
        } 
         
        let results = await common.execProcedureOnDb('set_crm_clients_data_from_excel',params,companyName,'POST');
        
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'setCrmClientsDataFromExcel','POST',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }      
    
}
//     async function getCrmPoliciesList(req, res) {
//     let companyName = req.body.companyName || '';
//     try {
//         let params = {
//             empid: req.body.empid,
//             editable: req.body.editable
//         };

//         let results = await common.execProcedureOnDb('get_crm_policies_list', params, companyName);

//         if (results.err) {
//             res.send({ status: false, message: results.err });
//         } else if (results.result) {
//             res.send({ data: results.result, status: true });
//         }
//     } catch (e) {
//         common.setErrorLogs(apiType, 'getCrmPoliciesList', 'POST', req.body, e.message, null, companyName, null);
//         res.send({ status: false, Message: e.message });
//     }
// }
// // crm-server.js
// async function setCrmPolicyValue(req, res) {
//     const companyName = req.body.companyName || '';
//     const empid = parseInt(req.body.empid);
//     const policyId = parseInt(req.body.policy_id);
//     const policyValue = req.body.policy_value;

//     try {
//         const params = { empid, policy_id: policyId, policy_value: policyValue };
//         const results = await common.execProcedureOnDb('set_crm_policy_value', params, companyName);

//         if (results.err) {
//             return res.send({ status: false, message: results.err });
//         }
//         return res.send({ status: true, message: 'Policy updated successfully' });
//     } catch (e) {
//         common.setErrorLogs('api', 'setCrmPolicyValue', 'POST', req.body, e.message, null, companyName, null);
//         return res.send({ status: false, message: e.message });
//     }
// }
// crm-server.js

async function getCrmPoliciesList(req, res) {
    let companyName = req.body.companyName || '';
 //   console.log('Request received for getCrmPoliciesList:', req.body);

    try {
        let params = {
            empid: req.body.empid,
            editable: req.body.editable
        };

     //   console.log('Calling stored procedure with params:', params, 'DB:', companyName);

        let results = await common.execProcedureOnDb('get_crm_policies_list', params, companyName);

      //  console.log('Stored procedure result:', results);

        if (results.err) {
            console.error('Error from procedure:', results.err);
            res.send({ status: false, message: results.err });
        } else if (results.result) {
         //   console.log('Sending data to frontend:', results.result);
            res.send({ data: results.result, status: true });
        }
    } catch (e) {
        console.error('Exception in getCrmPoliciesList:', e.message);
        common.setErrorLogs('api', 'getCrmPoliciesList', 'POST', req.body, e.message, null, companyName, null);
        res.send({ status: false, Message: e.message });
    }
}

async function setCrmPolicyValue(req, res) {
    const companyName = req.body.companyName || '';
    const empid = parseInt(req.body.empid);
    const policyId = parseInt(req.body.policy_id);
    const policyValue = req.body.policy_value;

   // console.log('Request received for setCrmPolicyValue:', req.body);

    try {
        const params = { empid, policy_id: policyId, policy_value: policyValue };
      //  console.log('Calling stored procedure with params:', params, 'DB:', companyName);

        const results = await common.execProcedureOnDb('set_crm_policy_value', params, companyName);

     //   console.log('Stored procedure result:', results);

        if (results.err) {
            console.error('Error from procedure:', results.err);
            return res.send({ status: false, message: results.err });
        }
       // console.log('Policy updated successfully');
        return res.send({ status: true, message: 'Policy updated successfully' });
    } catch (e) {
        console.error('Exception in setCrmPolicyValue:', e.message);
        common.setErrorLogs('api', 'setCrmPolicyValue', 'POST', req.body, e.message, null, companyName, null);
        return res.send({ status: false, message: e.message });
    }
}

/*async function getCrmClientsDashboardEnhanced(req,res){
    //let jsn = JSON.parse(req.params.data);
    let jsn = req.body;
    let companyName = jsn.companyName||'';    
     jsn.back_color_json?.forEach(r=>{r.isSelected = r.isSelected?1:0 });
    try {
        let params = {
            manager_id:jsn.manager_id,
            empid:jsn.empid,
            typeid:jsn.typeid,
            from_date:jsn.from_date?jsn.from_date:null,
            to_date:jsn.to_date?jsn.to_date:null,
            dashboard_id:jsn.dashboard_id,
            is_mobile_app:0,
            list_with_zero_data:jsn.listWithZeroData||0,
            select_all_records:jsn.selectAllRecords||0,
            back_color_json: JSON.stringify(jsn.back_color_json),
            followup_selected:JSON.stringify(jsn.followup_selected),
            
        }

        let results = await common.execProcedureOnDb('get_crm_clients_dashboard_enhanced',params,companyName,'GET',1);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){   
             
            let types = results.result[0];
            let clients = results.result[1];

            let grouped = new Map();
              
            for (let c of clients) {
                c.display = jsn.tempExpandAll;  
                c.nextFollowUpIcon = 'timelapse';
                c.nextFollowUpColor  = 'black'; 
                c.nextFollowUpJson = jsn.followUpTypes[c.follow_up_type];                 
                c.back_color_json = JSON.parse(c.back_color_json);
                c.back_color_json.isSelected = (c.back_color_json.isSelected == 1);                 
                if (!grouped.has(c.type_id))  grouped.set(c.type_id, []);   
                grouped.get(c.type_id).push(c);
            }
            
            let result = types.map(type => {  let list = grouped.get(type.tid) || [];
                    return { ...type, totalClients:list.length, data: list };  
                });
            
            
                
            res.send({ data: result,totalClients:clients.length, status: true });
        
            // if(results.result[0] &&  results.result[0][0] && results.result[0][0].resultmsg)
            //     res.send({ status: false,message:results.result[0][0].resultmsg });
            // else {
            //      if(results.result[0] && results.result.length){
            //          for(let i=0;i< results.result.length;i++){
            //              results.result[i].data = await connection.JsonStringToObject(results.result[i].data);
            //          }
            //      }
            //     res.send({ data: result,status: true });
            // } 
        }        
    }
    catch(e){
        await common.setErrorLogs(apiType,'getCrmClientsDashboardSelected','get',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
    }
}
*/
async function getCrmClientsDashboardEnhanced(req, res) {
    let jsn = req.body;
    let companyName = jsn.companyName || '';
    jsn.back_color_json?.forEach(r => { r.isSelected = r.isSelected ? 1 : 0 });

    try {
        let params = {
            manager_id:          jsn.manager_id,
            empid:               jsn.empid,
            typeid:              jsn.typeid,
            from_date:           jsn.from_date || null,
            to_date:             jsn.to_date   || null,
            dashboard_id:        jsn.dashboard_id,
            is_mobile_app:       0,
            list_with_zero_data: jsn.listWithZeroData   || 0,
            select_all_records:  jsn.selectAllRecords   || 0,
            back_color_json:     JSON.stringify(jsn.back_color_json),
            followup_selected:   JSON.stringify(jsn.followup_selected),
        };
              
        let results = await common.execProcedureOnDb('get_crm_clients_dashboard_enhanced', params, companyName, 'GET', 1);
          
        if (results.err) {
            res.send({ status: false, message: results.err });
            return;
        }

        if (results.result) {
            let types   = results.result[0];
            let clients = results.result[1];

            const colorLookup = new Map();
            jsn.back_color_json?.forEach(r => {
                colorLookup.set(r.color, { ...r, isSelected: r.isSelected == 1 });
            });

            const tempExpandAll = jsn.tempExpandAll;
            const followUpTypes = jsn.followUpTypes;

            let grouped = new Map();
            for (let c of clients) {
                c.display          = tempExpandAll;
                c.nextFollowUpJson = followUpTypes[c.follow_up_type];

                c.back_color_json  = colorLookup.get(c.back_color) || {};

                let group = grouped.get(c.type_id);
                if (!group) { group = []; grouped.set(c.type_id, group); }
                group.push(c);
            }

            let result = types.map(type => {
                let list = grouped.get(type.tid) || [];
                return { ...type, totalClients: list.length, data: list };
            });
             
            res.send({ data: result, totalClients: clients.length, status: true });
        }
    } catch (e) {
        await common.setErrorLogs(apiType, 'getCrmClientsDashboardSelected', 'get', req.body, e.message, null, companyName, null);
        res.send({ status: false, Message: e.message });
    }
}
async function getCrmClientBackColor(leadAges, age) {
  if (!Array.isArray(leadAges) || age == null) return null;

  for (const r of leadAges) {
    if (r.max === -1) {
      if (age >= r.min) return r.color;      
    }else if (age >= r.min && age <= r.max)  return r.color;
  }
  // fallback color (last range)
  return leadAges[leadAges.length - 1]?.color || null;
}

async function getCrmClientsWithEmpStatusAsOnDate(req, res) {
    let jsn = JSON.parse(req.params.data);
    let companyName = jsn.companyName || '';

    try {
        let params = {
            locations: jsn.locations ? JSON.stringify(jsn.locations) : '[]',
            managers: jsn.managers ? JSON.stringify(jsn.managers) : '[]',
            employees: jsn.employees ? JSON.stringify(jsn.employees) : '[]',  
            is_summary: jsn.is_summary || 0,
            user_role: jsn.user_role || ''
        };

        let results = await common.execProcedureOnDb('get_crm_clients_with_emp_status_as_on_date', params,companyName );

        if (results.err) {
            res.send({ status: false, message: results.err });
        } else if (results.result) {
            res.send({ status: true, data: results.result });
        }
    } catch (e) {
        await common.setErrorLogs(apiType,'getCrmClientsWithEmpStatusAsOnDate','get', req.params.data, e.message, null, companyName, null );
        res.send({ status: false, message: e.message });
    }
}


async function setCrmBulkAssignmentAsOnDate(req, res) {
    let companyName = req.params.companyName||'';
    try {
        let params ={
            empid :req.params.empid,
            assigned_to: req.params.assigned_to,
            assigned_by: req.params.assigned_by,
            assigned_on: req.params.assigned_on,
            clients_json:  JSON.stringify(req.body)           
        } 
        
        let results = await common.execProcedureOnDb('set_crm_bulk_assignment_as_on_date',params,companyName,'POST');
        
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'setCrmBulkAssignmentAsOnDate','POST',{params:req.params,body:req.body}, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
     }      
    } 

    async function getCrmManagersForBranches(req, res) {
        let jsn = JSON.parse(req.params.data);
        let companyName = jsn.companyName || '';

        try {
            let params = {
                locations: jsn.locations ? JSON.stringify(jsn.locations) : '[]',
                date_selected:jsn.date_selected || (await getFormattedDate()),
                active_only: jsn.active_only || 0
            };

            let results = await common.execProcedureOnDb('get_crm_managers_for_branches', params,companyName );

            if (results.err) {
                res.send({ status: false, message: results.err });
            } else if (results.result) {
                res.send({ status: true, data: results.result });
            }
        } catch (e) {
            await common.setErrorLogs(apiType,'getCrmManagersForBranches','get', req.params.data, e.message, null, companyName, null );
            res.send({ status: false, message: e.message });
        }
    }
async function getCrmEmployeeKmPrices(req, res) {
    let json = {
        empid: req.query.empid,
        date: req.query.date,
        companyName: req.query.companyName
    };

    let params = {
        p_empid: json.empid || 0,
        p_date: json.date || (await getFormattedDate())
    };

    let results = await common.execProcedureOnDb('get_crm_employee_km_prices', params, json.companyName);

    if (results.err) return res.send({ status: false, message: results.err });
    res.send({ status: true, data: results.result });
}

async function setCrmEmployeeKmPrice(req, res) {
    const companyName = req.body.companyName || '';
 
    try {
        const params = {
           price_json: JSON.stringify(req.body.price_json.price_json || req.body.price_json),
           action_by: Number(req.body.action_by),
           action_on: new Date()
        }
  

        const results = await common.execProcedureOnDb( 'set_crm_employee_km_prices', params, companyName, 'POST', 1 );
        console.log("res",JSON.stringify(results));

        if (results.err) {
            console.error('Error from procedure:', results.err);
            return res.send({ status: false, message: results.err });
        }

        return res.send({ status: true, message: 'KM Price updated successfully', data: results.result });
    } catch (e) {
        console.error('Exception in setCrmEmployeeKmPrice:', e.message);
        await common.setErrorLogs('API', 'setCrmEmployeeKmPrice', 'POST', { body: req.body }, e.message, null,  companyName, null );
        return res.send({ status: false, message: e.message });
    }
}
async function setCrmAllEmployeeKmPrice(req, res) {
  try {
    const companyName = req.body.companyName;

    const effectiveFrom = req.body.effective_from || req.body.price_json?.effective_from;
    const kmPrice = Number(req.body.km_price || req.body.price_json?.km_price);

    if (!effectiveFrom || !kmPrice) {
      return res.status(400).send({
        status: false,
        message: "Effective date and KM price are required"
      });
    }

    const params = {
      effective_from: effectiveFrom,
      km_price: kmPrice,
      action_by: Number(req.body.action_by),
      action_on: new Date()
    };

    const results = await common.execProcedureOnDb(
      'set_crm_all_active_employee_km_prices',
      params,
      companyName,
      'POST',
      res
    );

    return res.send(results);

  } catch (error) {
    return res.status(500).send({ status: false, error });
  }
}




