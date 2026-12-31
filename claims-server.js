const bodyParser = require('body-parser');
const express = require('express');
const fs = require('fs');
const path = require('path');
//const sharp = require('sharp');
const { Buffer } = require('buffer');
//const multer = require('multer');
 
const axios = require('axios');
const fileUpload = require('express-fileupload');
const nodemailer = require('nodemailer')
const app = new express();
const apiType = 'CLAIMSAPI';
app.use(bodyParser.json());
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
app.use(bodyParser.json({ limit: '5mb' }));
app.use(fileUpload())
app.all("*", function (req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "*");
    res.header("Access-Control-Allow-Methods", "*");
    return next();
  });
  const crypto = require('crypto');
var common = require('./common-server');
const { result } = require('underscore');
const { promiseHooks } = require('v8');
var global_url = connection.get_global_url();
 
module.exports={
    getClaimsReimbursementTypes:getClaimsReimbursementTypes,
    getClaimsActiveReimbursementTypes:getClaimsActiveReimbursementTypes,
    setClaimsReimbursementTypes:setClaimsReimbursementTypes,
    getClaimsReimbursementRequests:getClaimsReimbursementRequests,
    setClaimsEmployeeReimbursementRequest:setClaimsEmployeeReimbursementRequest,
    setClaimReimbursementRequestApprovalForEmmploee:setClaimReimbursementRequestApprovalForEmmploee,
    getClaimsEmployeeBalances:getClaimsEmployeeBalances,
    getClaimsEmployeeWiseDetailedReport:getClaimsEmployeeWiseDetailedReport,
    setClaimRequest: setClaimRequest, 
    setClmRbsType:setClmRbsType,
    getClmRbsTypes: getClmRbsTypes,
    getClmActiveRbsTypes:getClmActiveRbsTypes,
    getClmRbsPriceRevisions:getClmRbsPriceRevisions,
    setClaimRequestBill:setClaimRequestBill,
    
    getClmSelectedRequestData:getClmSelectedRequestData,
    setClmApproval:setClmApproval,
    setClmRbsTypeStatus:setClmRbsTypeStatus
   // getEmployeeReimbursements:getEmployeeReimbursements,
   // setEmployeeReimbursements:setEmployeeReimbursements,
   // setEmployeeReimbursementsApprovals:setEmployeeReimbursementsApprovals,


}
 
async function getClaimsReimbursementTypes(req, res) {
    let companyName = req.params.companyName||'';
    try {
        let params ={
            pagenumber:req.params.pagenumber??0,
            pagesize:req.params.pagesize??5
        }
        let results = await common.execProcedureOnDb('get_clm_rbs_types',params,companyName);
        let statusValues = await common.execProcedureOnDb('get_status_list',{moduleid:null},companyName);

        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,statusValues:(statusValues && statusValues.result)?statusValues.result:[] ,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'getClaimsReimbursementTypes','GET',req.params, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}


async function setClaimsReimbursementTypes(req, res) {
    let companyName = req.body.companyName||'';
    try {
        let params ={
            rbs_type_id:req.body.rbs_type_id||0,
            rbs_type:req.body.rbs_type||'',
            payslip_name:req.body.payslip_name||'',
            accounts_name:req.body.accounts_name||'',
            notes:req.body.notes||'',
            amount:req.body.amount||0,
            rbs_status:req.body.rbs_status||'',
            created_on: (await getFormattedDate(req.body.created_on)),
            created_by:req.body.created_by||0,
        }
        let results = await common.execProcedureOnDb('set_clm_rbs_type',params,companyName,'POST');
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'setClaimsReimbursementTypes','POST',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}


async function setClaimsEmployeeReimbursementRequest(req, res) {
    let companyName = req.body.companyName||'';
    try {
        let params ={
            claim_id:req.body.claim_id && isNaN(req.body.claim_id) ? 0: req.body.claim_id,
            emp_id:req.body.emp_id||'',
            rbs_type_id:req.body.rbs_type_id||'',
            bill_no:req.body.bill_no||'',
            bill_date:req.body.bill_date?req.body.bill_date:(await getFormattedDate()),
            bill_amount:req.body.bill_amount||'',
            notes:req.body.notes||'',
            claim_status:req.body.claim_status||'',
            created_by:req.body.created_by||0,
            created_on:req.body.created_on?req.body.created_on:(await getFormattedDate( )),
            file_name:req.body.fileName?req.body.fileName:null
        }
        let results = await common.execProcedureOnDb('set_claims_employee_reimbursement_request',params,companyName,'POST');
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'setClaimsEmployeeReimbursementRequest','POST',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}

async function getClaimsReimbursementRequests(req, res) {
    let jsn = JSON.parse(req.params.data);
    let companyName = jsn.companyName||'';
    try {
        let params = {
            emp_id:jsn.emp_id,
            manager_id:jsn.manager_id,    
            claim_status:jsn.claim_status,   
            verify_level: jsn.verify_level,
            pagenumber:jsn.pagenumber,
            pagesize:jsn.pagesize
        }
        let results = await common.execProcedureOnDb('get_claims_employee_reimbursement_requests',params,companyName);
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'getClaimsReimbursementRequests','GET',req.params, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}

async function setClaimReimbursementRequestApprovalForEmmploee(req, res) {
    let companyName = req.body.companyName||'';
    try {
        let params ={
            claim_approval_id:req.body.claim_approval_id||0,
            claim_id:req.body.claim_id||'',
            approver_notes:req.body.approver_notes||'',
            verify_level:req.body.verify_level||'', // Approvar role name (Manager or Finance Admin)
            verify_status:req.body.verify_status||'',
            approved_amount:req.body.approved_amount||'',
            verified_by:req.body.verified_by||'', //Approvar
            claim_status:req.body.claim_status||'',
            verified_on:req.body.verified_on?req.body.verified_on:(await getFormattedDate()),
            receipt_number:req.body.receipt_number||null,
        }
        let results = await common.execProcedureOnDb('set_claims_approval_for_employee',params,companyName,'POST');
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'setClaimReimbursementRequestApprovalForEmmploee','POST',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}

async function getClaimsEmployeeBalances(req, res) {
    let companyName = req.body.companyName||'';
    try {
        let params ={
            emp_id:req.body.emp_id||0,
            rbs_type_id:req.body.rbs_type_id||0,
            selected_date:req.body.selected_date||'',
            claim_status:req.body.claim_status||'', // Approved , Verified
          
        }
        let results = await common.execProcedureOnDb('get_claims_employee_balances',params,companyName,'POST');
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'getClaimsEmployeeBalances','POST',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}

async function getClaimsActiveReimbursementTypes(req, res) {
    let companyName = req.params.companyName||'';
    try {
        let params ={
            emp_id:req.params.emp_id??0,
         }
        let results = await common.execProcedureOnDb('get_claims_active_reimbursement_types',params,companyName);
        let statusValues = await common.execProcedureOnDb('get_status_list',{moduleid:null},companyName);

        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,statusValues:(statusValues && statusValues.result)?statusValues.result:[] ,status: true });
        }
       
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'getClaimsActiveReimbursementTypes','GET',req.params, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}

async function getFormattedDate(date = null){
    if(date.toString().includes('T')){
        date = date.replace('T',' ').replace('Z','');        
        return date;
    }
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

async function getClaimsEmployeeWiseDetailedReport(req, res) {
    let jsn = JSON.parse(req.params.data);
    let companyName = jsn.companyName||'';
   
    try {
        let params = {           
            empid: jsn.empid && !isNaN(jsn.empid) ? jsn.empid : 0,
            manager_id: jsn.manager_id ? JSON.stringify(jsn.manager_id) : '[]', // Convert to JSON string if available, default to empty array
            from_date: jsn.from_date ? jsn.from_date : null,
            to_date: jsn.to_date ? jsn.to_date : null,
            claim_status: jsn.claim_status || null, // Default to 'All' if not provided
            pagenumber: jsn.pagenumber && !isNaN(jsn.pagenumber) ? jsn.pagenumber : 1, // Default to page 1
            pagesize: jsn.pagesize && !isNaN(jsn.pagesize) ? jsn.pagesize : 100 // Default to 100 records per page
        }
       
        let results = await common.execProcedureOnDb('get_clm_detailed_list',params,companyName);
        
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'getClaimsEmployeeWiseDetailedReport','GET',req.params, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}


async function setClaimRequest(req, res) {
    let companyName = req.body.companyName || '';
    try { 
        let params = {
            claim_id: req.body.claim_id && isNaN(req.body.claim_id) ? 0 : req.body.claim_id,  //0
            emp_id: req.body.emp_id || '',
            request_total: req.body.request_total || 0,
            notes: req.body.notes || '',
            claim_status: req.body.claim_status || 'Submitted', // Assuming 'Submitted' as default status
            created_by: req.body.created_by || 0,
            created_on: req.body.created_on ? req.body.created_on : (await getFormattedDate()), 
            bill_ids:req.body.bill_ids // '[12,13,14]'
        };
        
        let results = await common.execProcedureOnDb('set_clm_request', params, companyName, 'POST');
       
        if (results.err) {
            res.send({ status: false, message: results.err });
        } else if (results.result) {
            res.send({ data: results.result, status: true });
        }
    } catch (e) {
        // Error logging
        await common.setErrorLogs(apiType, 'setClaimRequest', 'POST', req.body, e.message, null, companyName, null);
        res.send({ status: false, Message: e.message });
    }
}


async function setClaimRequestBill(req, res) {     
    let companyName = req.body.companyName || '';
    let bill_req = {
        claim_id: req.body.claim_id,  // 0 for new entry, always 0
        bill_id: req.body.bill_id,   // 0 for new bill, for edit bill_id >0
        rbs_type_id: req.body.rbs_type_id, 
        bill_no : req.body.bill_no, 
        bill_date: req.body.bill_date, 
        bill_amount : req.body.bill_amount, 
        file_name : req.body.file_name, 
        image :null, //(req.body.bill_image.split(',')[1]),  //base64string
        remarks : req.body.remarks,
        action_by : req.body.action_by,
        action_on: req.body.action_on,
        action_status : req.body.action_status,   // 'Submitted', 'Deleted' - for delete
        }; 
    try {
        // if(bill_req.image ){
        //     bill_req.image = await compressImage(bill_req.image);
        // }
        let results = await common.execProcedureOnDb('set_clm_request_bill',bill_req, companyName, 'POST');
        if (results.err) {
            res.send({ status: false, message: results.err });
        } else if (results.result) {
            if (req.body.bill_image && req.body.bill_image.includes(',')) {
                await setClaimsImage(req.body,results);
            }
             let message = results.result[0]?.resultmsg 
            // console.log(message)
            res.send({ data: results.result, status: true, message:message });
        }
    } catch (e) {
        await common.setErrorLogs(apiType, 'setClaimRequestBill', 'POST', bill_req, e.message, null, companyName, null);
        res.send({ status: false, Message: e.message });
    }
}

// async function compressImage(image) {
//     return new Promise(async(res, rej) => {
//         try {   
//             let compressedBuffer = await sharp(Buffer.from(image, 'base64')).resize(800).toBuffer();
//             let compressedBase64 = `${compressedBuffer.toString('base64')}`;
//             res( compressedBase64 );
//         } catch (e) {
//             res(image);
//         }
//       });
// }

async function getClmSelectedRequestData(req, res){
    let companyName = req.params.companyName || '';
    let msg ='';
    let bills = [];
    let mgr_actions =[];
    let kms_records = [];
    try { 
        if(!req.params.claim_id)
            res.send({ status: false, message: 'Claim Id is required' });
         
        let records = await common.execProcedureOnDb('get_clm_selected_request_bills', {claim_id:req.params.claim_id}, companyName);

        if (records.err) {
            msg = msg + records.err;
            // res.send({ status: false, message: results.err });
        } else if (records.result) {
            if(records.result && records.result[0]){
                if(records.result[0].claim_type == 'GEN'){
                    bills = records.result;
                    for(i=0;i<bills.length;i++){
                        if(bills[i].image){
                            bills[i].bill_image = bills[i].image? `data:image/jpeg;base64,${(bills[i].image).toString('base64')}`:bills[i].image;
                        }else bills[i].bill_image = (await getImageCapturedAsync({filepath:bills[i].filepath,filename:bills[i].file_name},companyName)).image||null;
                    }
                     
                }
                if(records.result[0].claim_type == 'KMS'){
                    kms_records = records.result;
                }
            }

            let mgr_actions_data = await common.execProcedureOnDb('get_clm_selected_request_approvals', {claim_id:req.params.claim_id}, companyName);
            if (mgr_actions_data.err) {
                msg = msg + mgr_actions_data.err;
                // res.send({ status: false, message: results.err });
            } else if (mgr_actions_data.result) {
                if(mgr_actions_data.result && mgr_actions_data.result[0]){
                    mgr_actions = mgr_actions_data.result;
                }
            }

            res.send({bills:bills, mgr_actions:mgr_actions, kms_records :kms_records, status: true,message:msg });
        }
    } catch (e) {
        await common.setErrorLogs(apiType, 'getClmSelectedRequestData', 'POST', req.params, e.message, null, companyName, null);
        res.send({ status: false, Message: e.message });
    }
}


async function setClmApproval(req, res) {
    let companyName = req.body.companyName || '';
    try {          
        // Prepare parameters
        let params ={
            claim_approval_id: req.body.claim_approval_id && isNaN(req.body.claim_approval_id) ? 0 : req.body.claim_approval_id,
            claim_id:req.body.claim_id && isNaN(req.body.claim_id) ? 0 : req.body.claim_id,
            comments:req.body.comments,
            verify_level:req.body.verify_level,
            action_status:req.body.action_status,
            verified_amount:req.body.verified_amount,
            action_by :req.body.action_by,
            action_on:req.body.action_on?(await getFormattedDate(req.body.action_on)):(await getFormattedDate(null)),
            bills_changed:req.body.bills_changed? JSON.stringify(req.body.bills_changed) : '[]'
          }          
        // Call the stored procedure
        let results = await common.execProcedureOnDb('set_clm_approval', params, companyName, 'POST');
        // Handle response
        if (results.err) {
            res.send({ status: false, message: results.err });
        } else if (results.result) {

            res.send({ data: results.result, status: true });
        }
    } catch (e) {
        // Error logging
        await common.setErrorLogs(apiType, 'setClmApproval', 'POST', req.body, e.message, null, companyName, null);
        res.send({ status: false, Message: e.message });
    }
}

async function getClmRbsTypes(req, res) {
        let companyName = req.params.companyName||'';
        try {
            let params ={
                emp_id:req.params.emp_id??0,
             }
            let results = await common.execProcedureOnDb('get_clm_rbs_types',params,companyName);
            let statusValues = await common.execProcedureOnDb('get_status_list',{moduleid:null},companyName);
    
            if(results.err)
                    res.send({ status: false, message: results.err });    
            else if(results.result ){
                res.send({ data: results.result,statusValues:(statusValues && statusValues.result)?statusValues.result:[] ,status: true });
            }
           
        } 
        catch (e) {
            await common.setErrorLogs(apiType,'getClmRbsTypes','GET',req.params, e.message,null,companyName,null);
            res.send({status: false,Message:e.message});
            }
}


async function getClmActiveRbsTypes(req, res) {
    let companyName = req.params.companyName||'';
    try {
        let params ={
            emp_id:req.params.emp_id??0,
         }
        let results = await common.execProcedureOnDb('get_clm_active_rbs_types',params,companyName);
        let statusValues = await common.execProcedureOnDb('get_status_list',{moduleid:null},companyName);

        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,statusValues:(statusValues && statusValues.result)?statusValues.result:[] ,status: true });
        }
       
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'getClmActiveRbsTypes','GET',req.params, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}

async function getClmRbsPriceRevisions(req, res) {
    let companyName = req.params.companyName || '';
    let p_reimbursement_type_id = req.params.p_reimbursement_type_id; // Get the correct parameter
    try {
        let params = {
            p_reimbursement_type_id: p_reimbursement_type_id, // Ensure this value is not 0
        };

        let results = await common.execProcedureOnDb('get_clm_rbs_price_revisions', params, companyName);
        let statusValues = await common.execProcedureOnDb('get_status_list', { moduleid: null }, companyName);

        if (results.err)
            res.send({ status: false, message: results.err });
        else if (results.result) {
            res.send({ data: results.result, statusValues: statusValues.result || [], status: true });
        }
    } catch (e) {
        console.error('Error:', e);
        await common.setErrorLogs(apiType, 'getClmRbsPriceRevisions', 'GET', req.params, e.message, null, companyName, null);
        res.send({ status: false, Message: e.message });
    }
}

async function setClmRbsType(req, res) {
    let companyName = req.body.companyName||'';
    try {
        let params ={
            rbs_type_id:req.body.rbs_type_id||0,
            rbs_type:req.body.rbs_type||'',
            payslip_name:req.body.payslip_name||'',
            accounts_name:req.body.accounts_name||'', 
            notes:req.body.notes||'',
            amount:req.body.amount||0,
            effective_fromdate:req.body.effective_fromdate||'',
            rbs_status:req.body.rbs_status||'',
            created_on: (await getFormattedDate(req.body.created_on)),
            created_by:req.body.created_by||0,
        }
        let results = await common.execProcedureOnDb('set_clm_rbs_type',params,companyName,'POST');
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'setClmRbsType','POST',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}

async function setClmRbsTypeStatus(req, res) {
    let companyName = req.body.companyName||'';
    try {
        let params ={
            rbs_type_id:req.body.rbs_type_id||0,           
            rbs_status:req.body.rbs_status||0,
            action_on: (await getFormattedDate(req.body.action_on)),
            action_by:req.body.action_by||0,
        }
        let results = await common.execProcedureOnDb('set_clm_rbs_type_status',params,companyName,'POST');
        if(results.err)
                res.send({ status: false, message: results.err });    
        else if(results.result ){
            res.send({ data: results.result,status: true });
        }
    } 
    catch (e) {
        await common.setErrorLogs(apiType,'setClmRbsTypeStatus','POST',req.body, e.message,null,companyName,null);
        res.send({status: false,Message:e.message});
        }
}

async function setClaimsImage(body, file_details) {
    let companyName = body.companyName || '';
    
    return new Promise(async (resolve, reject) => {
        try { 
            if (!body.bill_image) {
                return reject({ status: false, message: "No bill image provided" });
            }

            let arr = body.bill_image.split(',');
            let mimeMatch = arr[0].match(/:(.*?);/);
            let buffer = Buffer.from(arr[1], "base64");

            let file = {
                name: file_details.result[0].filename,
                data: buffer,
                size: buffer.length,
                encoding: "7bit",
                tempFilePath: "",
                truncated: false,
                mimetype: mimeMatch ? mimeMatch[1] : "application/octet-stream",
                md5: crypto.createHash('md5').update(buffer).digest("hex"),
                mv: function (destPath) {
                    return new Promise((resolve, reject) => {
                        fs.writeFile(destPath, buffer, (err) => {
                            if (err) reject(err);
                            else resolve();
                        });
                    });
                }
            };

            let folderName = file_details.result[0].filepath;
            if (!folderName) {
                return reject({ status: false, message: "File path is missing" });
            }

            // Handle local file storage (Non-production)
            if (con_params.tag !== 'production') {
                if (!fs.existsSync(folderName)) {
                    fs.mkdirSync(folderName, { recursive: true });
                }

                let filePath = path.resolve(__dirname, folderName, file.name);
                try {
                    await file.mv(filePath);
                    resolve({ status: true, message: "Image Uploaded Successfully" });
                } catch (error) {
                    common.setErrorLogs(apiType, 'setClaimsImage', 'POST', file, error, null, companyName, null);
                    reject({ status: false, message: "Upload Failed" });
                }
            }

            // Handle AWS S3 file upload (Production)
            if (con_params.tag === 'production') {
                const params = {  Bucket: folderName, Key: file.name, Body: buffer  };
                s3.upload(params, function (error, data) {
                    if (error) {
                        common.setErrorLogs(apiType, 'setClaimsImage', 'POST', file, error, null, companyName, null);
                        return reject({ status: false, message: "Upload Failed" });
                    }
                    resolve({ status: true, message: "Image Uploaded Successfully" });
                });
            }
        } 
        catch (err) {
            common.setErrorLogs(apiType, 'setClaimsImage', 'POST', file_details, err, null, companyName, null);
            reject({ status: false, message: err.message });
        }
    });
}

async function getImageCapturedAsync(fileParams,companyName) {
    return new Promise(function(resolve, reject) {
        try {     
           
            var folderName = fileParams.filepath;
            var filename = fileParams.filename ; 
            /**  ------- For AWS Document Upload -----*/         
            if(con_params.tag === 'production'){ 
                let folder = JSON.parse(JSON.stringify(folderName)); 
                    s3.getObject({ Bucket: folder, Key:filename}, function (err, data) {
                        
                        if (err) {
                            common.setErrorLogs(apiType,'getImageCapturedAsync','get',fileParams, err,null,companyName,null);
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
                          common.setErrorLogs(apiType,'getImageCapturedAsync','get',fileParams, err,null,companyName,null);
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
            common.setErrorLogs(apiType,'getImageCapturedAsync','get',fileParams, e.message,null,companyName,null);
            resolve({image:null,error : e.message,success : false});  
        }
    });
}