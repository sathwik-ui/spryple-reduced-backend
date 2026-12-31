
const bodyParser = require('body-parser');
const express = require('express');
const fs = require('fs');
const path = require('path');
const fileUpload = require('express-fileupload');
const nodemailer = require('nodemailer')
const app = new express();
const apiType = 'CRONAPI';
const cryptoSpryple = require('./cryptoSpryple');
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({
    limit: '5mb',
    extended: true
}));
var connection = require('./config/databaseConnection');
var con = connection.switchDatabase();
 var environment = null;
var con_params = null;
async function getmainconnection(){
    con = await connection.switchDatabase();
    environment = await connection.get_environment();
    con_params = connection.get_selected_con();
  }
getmainconnection();

const AWS = require('aws-sdk');
const aws_keys = connection.get_aws_keys();
const s3 = new AWS.S3(aws_keys);
const crons = require('node-cron');
const fcm_service = require('./firebaseService');
app.use(bodyParser.json({ limit: '5mb' }));
app.use(fileUpload())
app.all("*", function (req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "*");
    res.header("Access-Control-Allow-Methods", "*");
    return next();
  });
  
var common = require('./common-server');
var crmServer = require("./crm-server");
const { result } = require('underscore');
const { promiseHooks } = require('v8');
var global_url = connection.get_global_url();
const { htmlToText } = require('html-to-text');
module.exports={
    poolStatus:poolStatus,
    crmNotificationsForTrackingCron:crmNotificationsForTrackingCron,
    getAndPushAnnouncements:getAndPushAnnouncements,
    getHcmEmployeesWithFcmDevice:getHcmEmployeesWithFcmDevice,
    getAndPushMissedPunchNotifications_HCM:getAndPushMissedPunchNotifications_HCM
    //setFireBaseSettingsInDB:setFireBaseSettingsInDB
    //deleteCrmOldTraceLogsCron:deleteCrmOldTraceLogsCron
    //checkDroppedDatabaseStatusCron:checkDroppedDatabaseStatusCron
}


async function poolStatus(intervalInMinutes){
        if(!intervalInMinutes){
            intervalInMinutes = 5;
        }           
        if (!Number.isInteger(intervalInMinutes) || intervalInMinutes <= 0) {
        intervalInMinutes = 5;
        }

        let cronExpression = `*/${intervalInMinutes} * * * *`;
        crons.schedule(cronExpression, async () => {
            await connection.logPoolStatus(); 
        });
}

async function crmNotificationsForTrackingCron(intervalInMinutes){
    if(!intervalInMinutes){
        intervalInMinutes = 60;
    }           
    if (!Number.isInteger(intervalInMinutes) || intervalInMinutes <= 0) {
    intervalInMinutes = 60;
    }
     
    let cronExpression = `*/${intervalInMinutes} * * * *`;
    crons.schedule(cronExpression, async () => {
        let pools = await connection.getPools();
        if(pools){
            for (var [companyName] of Object.entries(pools)) {   
                    let date_now = new Date().toISOString().slice(0, 10);
                    if(pools[companyName].isTrackRadiusTime && pools[companyName].isTrackRadiusTime == date_now){
                    //    console.log('notification process started for ', companyName);
                        let notifications = await crmNotificationsForTracking(companyName,{}); 
                    }
            }
        }
    });
}


async function deleteCrmOldTraceLogsCron(){
    // Schedule job to run on the 1st and 16th of every month at midnight
   // console.log('deleteCrmOldTraceLogsCron start');
    crons.schedule('0 0 1,16 * *', async() => {
        let dblist = [];
            dblist = await connection.getAllDatebaseNames();
        if(dblist.length){
            dblist.forEach(async(db)=>{
                if(db.company_name && db.db_exists){ 
                    let results = deleteCrmOldTraceLogs(db.company_name);
                }                  
              });
        }
        console.log('deleteCrmOldTraceLogsCron end');
    });
}


async function deleteCrmOldTraceLogs(companyName) { 
        let log_status = {status:false,error:null,results:null};    
    try {
        let results = await common.execProcedureOnDb('delete_crm_old_trace_logs',{},companyName);
        if(results.err){
            common.setErrorLogs(apiType,'deleteCrmOldTraceLogs','POST',{}, JSON.stringify(results),null,companyName,null);
            log_status.error = results.err;
        }else {
            log_status.status = true;
            log_status.results = results;
        }
        return log_status;
    } 
    catch (e) {
        common.setErrorLogs(apiType,'deleteCrmOldTraceLogs','POST',{}, e.message,null,companyName,null);
        log_status.error = e;
        return log_status;
    }
}


async function checkDroppedDatabaseStatusCron(){
    // Schedule job to run on the 1st and 16th of every month at midnight
    // Schedule to run every Monday at midnight (0 0 * * 1)
    crons.schedule('0 0 * * 1', async() => {
     //   console.log('checkDroppedDatabaseStatusCron start(every Monday at midnight)');
        let dblist = [];
            dblist = await connection.getAllDatebaseNames();
        let dropped_list = '';
        if(dblist.length){
            dblist.forEach(async(db)=>{
                if(db.company_name && db.db_exists == 0){ 
                    dropped_list.push(db);
                }     dropped_list = (dropped_list == '') ? (dropped_list + db.db_name) :  (dropped_list +', '+ db.db_name) ;       
            });
        }
        var html_body = `<html><head><title>Found dropped database names</title></head>
                        <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
                        <div style="margin-left: 10%; margin-right: 10%; border: 1px solid #7A7A7A; padding: 40px; ">    
                        <p style="color:black">Hi Team,</p>  
                        <p style="color:black">Found database names which are not existed in Server: ${dropped_list}</p>      
                        <p style="color:black">Best regards,</p>
                        <p style="color:black">Spryple</p>        
                        </div></body></html> `;
        if(dropped_list != ''){
            var mailOptions = {
                from: "no-reply@spryple.com",
                to: '',  //todo add mail id
                subject: "Found dropped database names",
                html: html_body
              };
              sendmail(mailOptions);
        }
        console.log('checkDroppedDatabaseStatusCron end');
    });
}

async function sendmail(mailOptions) {     
    try { 
        let companyName = connection.getSprypleShortCode();
        let nodemailer_options = await connection.getSpryple_mail_options();
        var transporter = nodemailer.createTransport(nodemailer_options);
        transporter.sendMail(mailOptions, function (error, info) {
            if (error) {
                common.setErrorLogs(apiType,'sendmail','POST',{}, JSON.stringify(results),null,companyName,null);
               console.log("Failed To Sent  Mail", error);
            } else {
              console.log("Mail Sent Successfully");
            }
          });
    } 
    catch (e) {
        common.setErrorLogs(apiType,'sendmail','POST',{}, e.message,null,companyName,null);
        console.log("Failed To Sent  Mail", e);
    }
}

async function safeLoadJSON(filePath) {
    try {
      if (!fs.existsSync(filePath)) {
        console.error('File not found:', filePath);
        return null;
      }
  
      const raw = fs.readFileSync(filePath, 'utf8');
      if(!raw || raw == ''){
        console.error('File is empty:', filePath);
        return null;
      }
      if (!raw.trim()) {
        console.error('File is empty:', filePath);
        return null;
      }
  
      return JSON.parse(raw);
    } catch (err) {
      console.error('JSON parse error in', filePath, '\n', err.message);
      return null;
    }
  }

 async function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

async function setFireBaseSettings_old(companyName){
    try { 
     
    await delay(10000);
    let spryple_short = connection.getSprypleShortCode();
    const fcm_filePath = path.resolve(__dirname, 'fcm_settings.json');
    if (!fs.existsSync(fcm_filePath)) {
        console.error('fcm_settings.json file not found.');
         return;
    }
    else {
        let serviceAccount =await safeLoadJSON(fcm_filePath);
       // console.log(' Firebase settings loaded.');
        if (!serviceAccount || (typeof serviceAccount !== 'object' || Array.isArray(serviceAccount) || serviceAccount === null)) {
            console.error('fcm_settings.json is not a valid JSON object.');
            return;
          }
        else{
            let fcm_encrypted = await cryptoSpryple.encryptParams(serviceAccount); 
            let fcm_params = {
                firebase_app:spryple_short,
                firebase_type:fcm_encrypted.type,
                project_id:fcm_encrypted.project_id,
                client_email:fcm_encrypted.client_email,
                private_key:fcm_encrypted.private_key,
                private_key_id:fcm_encrypted.private_key_id,
                client_id:fcm_encrypted.client_id,
                auth_uri:fcm_encrypted.auth_uri,
                token_uri:fcm_encrypted.token_uri,
                auth_provider_x509_cert_url:fcm_encrypted.auth_provider_x509_cert_url,
                client_x509_cert_url:fcm_encrypted.client_x509_cert_url,
                universe_domain:fcm_encrypted.universe_domain
            }
            if(fcm_params.firebase_type){
                let results = await common.execProcedureOnDb('set_crm_fireBase_settings',fcm_params,spryple_short);
                if(results.err)
                    common.setErrorLogs(apiType,'setFireBaseSettings','POST',{}, results.err,null,companyName,null);
                else {
                    console.log("FireBaseSettings saved.",results );
                }
            }
            
        }
    } 
    }

   
    catch (e) {
        common.setErrorLogs(apiType,'setFireBaseSettings','POST',{}, e.message,null,companyName,null);
        console.log("Failed To set FireBaseSettings", e);
    }
}


 async function crmNotificationsForTracking(companyName,params){
        let notifications = {count:0,results:[],error:null};
        return new Promise(async function(resolve, reject) {
            try {     
                  let isTrackRadius = await common.execFunctionOnDb('fn_get_crm_configure_value',{ config_name: 'TRACK_RADIUS_EXCEEDED'},companyName);
                  if(isTrackRadius && isTrackRadius.result && isTrackRadius.result.result){
                     
                     //let offset =await fcm_service.get_notification_offset();
                     let results = await common.execProcedureOnDb('update_crm_inactive_employees_after_punch',{},companyName);
                       if(results.err){
                            common.setErrorLogs(apiType,'crmNotificationsForTracking - update_crm_inactive_employees_after_punch','GET',{}, JSON.stringify(results||[]),null,companyName,null);
                            reject({success: false,  message: "Something went wrong" });
                        }else {
                            if(results.result && results.result.length){
                                notifications.count = results.result.length;
                                for(let m=0;m<results.result.length;m++){
                                    let notification_result = {success:false,message:'Failed to send Notification.',notification:results.result[m]};
                                    if(results.result[m].mgr_fcm_device && results.result[m].mgr_fcm_device != '' && results.result[m].message && results.result[m].message != ''){
                                        let ntf_title =  'Employee '+(results.result[m].ntf_type == 'IN_ACTIVE'?'in-active':'Exceeded');
                                       /**worked fine for android */
                                        // let message = {
                                        //     token: results.result[m].mgr_fcm_device,
                                        //     notification: { title:ntf_title ,  body: `${results.result[m].message}` },
                                        //     data: {employee_id: `${params.created_by}`, traced_at: `${params.created_on}`}
                                        //     };

                                        /** updated format for ios as well*/
                                        let message = {
                                            token: results.result[m].mgr_fcm_device,
                                            data: {
                                                title: ntf_title,
                                                body: `${results.result[m].message}`,
                                                employee_id: `${params.created_by}`,
                                                traced_at: `${params.created_on}`
                                            },
                                            apns: {
                                                headers: {
                                                "apns-push-type": "background",
                                                "apns-priority": "5"
                                                },
                                                payload: {
                                                aps: {
                                                    "content-available": 1
                                                }
                                                }
                                            }
                                            };
                                        
                                            let notified =await fcm_service.sendPushNotification(message,companyName);
                                            notification_result = notified; 
                                             
                                                notified_params = {
                                                    ntf_id:results.result[m].ntf_id,
                                                    notified_on: (await common.getFormattedDate()),
                                                    ntf_sent_by:'push_notification',
                                                    manager_id:results.result[m].rm_id,
                                                    ntf_type:results.result[m].ntf_type,
                                                    ntf_status:notified.success 
                                                }
                                                 
                                                let updateNotified = await common.execProcedureOnDb('set_crm_notification_logs',notified_params,companyName);
                                                if(updateNotified.err){
                                                    common.setErrorLogs(apiType,'crmNotificationsForTracking-set_crm_notification_logs','POST',notified_params, updateNotified.err,null,companyName,null); 
                                                }
                                            
                                            
                                    }  else notification_result.message = (!results.result[m].message || results.result[m].message == '') ? 'Empty message found':'Device token(Firebase) not found';

                                    if(!notification_result.success){
                                        common.setErrorLogs(apiType,'crmNotificationsForTracking','POST',results.result[m], notification_result,null,companyName,null); 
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
                await common.setErrorLogs(apiType,'crmNotificationsForTracking','POST',params, error,null,companyName,null);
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
            subject: 'Employee ' + (params.ntf_type == 'IN_ACTIVE'? 'in-active':'exceeded')+' - '+ params.emp_name,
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
                        ntf_id:params.ntf_id,
                        notified_on: (await common.getFormattedDate()),
                        ntf_sent_by:'sent_mail',
                        manager_id:params.rm_id,
                        ntf_type:params.ntf_type,
                        ntf_status:mailed.success 
                    }
                    let updateNotified = await common.execProcedureOnDb('set_crm_notification_logs',notified_params,companyName);
                    if(updateNotified.err){
                        common.setErrorLogs(apiType,'sendFcmNotitications-set_crm_notification_logs','POST',notified_params, updateNotified.err,null,companyName,null); 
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

    
async function getAndPushAnnouncements(){  
    // let intervalInMinutes = 1;
    // let cronExpression = `*/${intervalInMinutes} * * * *`;  // for testing purpose only.
    let cronExpression = '0 7 * * *'; // daily once at morning 7AM
    crons.schedule(cronExpression, async () => {        
        console.log('CRON started for Announcements');
        let companySpryple = connection.getSprypleShortCode();
        let firebase_appname = (environment == 'QA')?'ANNOUNCEMENTS_QA': 'ANNOUNCEMENTS_PROD';
        let stop_notifications = await fcm_service.isFirebaseNotificationsEnabled(companySpryple,firebase_appname);
         
         if(stop_notifications == false){
             let db_list = await common.execProcedureOnDb('get_clients_list_for_notifications',{p_rulename:'ENABLE_PUSH_NOTIFICATIONS_FOR_ANNOUNCEMENTS'},companySpryple);
            if(!db_list || db_list.err) common.setErrorLogs(apiType,'getAndPushAnnouncements - get_clients_list_for_notifications(CRON)','GET',{companyName:companySpryple}, db_list.err,null,companySpryple,null);                          
            else if(db_list && db_list.result && db_list.result.length ){
                db_list.result.forEach(async(db)=>{  
                     let anc_list = await common.execProcedureOnDb('get_emp_announcements_for_notifications',{},db.db_code);
                      if(!anc_list || anc_list.err) common.setErrorLogs(apiType,'getHcmEmployeesWithFcmDevice(CRON)-get_emp_announcements_for_notifications','GET',{companyName:db.db_code}, anc_list.err,null,db.db_code,null);  
                      else if(anc_list && anc_list.result && anc_list.result.length)
                        getHcmEmployeesWithFcmDevice(db.db_code,firebase_appname,anc_list.result); 
                    });
            } 
         }
    });    
}

async function  getHcmEmployeesWithFcmDevice(company_code,firebase_appname,announcements) {
    if(company_code){
        let emp_list = await common.execProcedureOnDb('get_hcm_employees_with_fcm_device',{},company_code);
        if(!emp_list || emp_list.err) common.setErrorLogs(apiType,'getHcmEmployeesWithFcmDevice(CRON)-get_hcm_employees_with_fcm_device','GET',{companyName:company_code}, emp_list.err,null,company_code,null);    
        else if(emp_list && emp_list.result && emp_list.result.length ){
            console.log('push notifications (announcements) process started for ', company_code);             
            emp_list.result.forEach((emp)=>{                            
                if(emp && emp.fcm_device && emp.fcm_device != ''){
                    pushAnnouncementsToFcmDevices(emp, announcements,company_code,firebase_appname); 
                }
            });
        }
    }
}

async function  pushAnnouncementsToFcmDevices(emp,announcements, company_code,firebase_appname = null){
    let dateTimeNow = (await common.getFormattedDate());
     let companySpryple = connection.getSprypleShortCode();
     
      (!firebase_appname)? firebase_appname = (environment == 'QA')?'ANNOUNCEMENTS_QA': 'ANNOUNCEMENTS_PROD':null;
    if(emp && emp.fcm_device && emp.fcm_device != ''){          
        if(announcements && announcements.length){
          
            for(let m = 0; m < announcements.length; m++){
                let notification_result = {success:false,message:'Failed to send Notification.',notification:announcements[m]};
                let ntf_message = htmlToText(announcements[m].description, { wordwrap: false, selectors:[{selector: 'a',options: { ignoreHref: true } } ]});
              
                if(emp.fcm_device && emp.fcm_device != '' && ntf_message && ntf_message != ''){                     
                    // let message = { token: emp.fcm_device,notification: { title:announcements[m].title, body: `${ntf_message}` }, data: {employee_id: `${emp.emp_id}`, traced_at: `${dateTimeNow}`} };
                    let message = {
                        token: emp.fcm_device,
                        data: {
                            title: announcements[m].title,
                            body: `${ntf_message}`,
                            employee_id: `${emp.emp_id}`,
                            traced_at: `${dateTimeNow}`
                        },
                        apns: {
                            headers: {
                            "apns-push-type": "background",
                            "apns-priority": "5"
                            },
                            payload: {
                            aps: {
                                "content-available": 1
                            }
                            }
                        }
                    };                
                    let notified = await fcm_service.sendPushNotification(message,company_code,firebase_appname);
                    notification_result = notified; 
                }  else notification_result.message = (!ntf_message || ntf_message == '') ? 'Empty message found':'Device token(Firebase) not found';            
                    notified_params = {
                        ntf_type:'announcements',
                        emp_id:emp.emp_id,
                        notified_to:emp.emp_id,
                        app_type:'hcm_app',
                        ntf_sent_as:'push_notification',
                        ntf_title:announcements[m].title,
                        ntf_body:ntf_message,
                        ntf_status:notification_result.success?1:0,  
                        log_json:JSON.stringify(notification_result),
                        notified_on:(await common.getFormattedDate())
                    }
                    let updateNotified = await common.execProcedureOnDb('set_push_notification_logs',notified_params,company_code);
                    if(updateNotified.err){
                        common.setErrorLogs(apiType,'pushAnnouncementsToFcmDevices-set_push_notification_logs','POST',notified_params, updateNotified.err,null,company_code,null); 
                    }
            }
        }
    }
}


async function setFireBaseSettingsInDB(){
  // set firebase app name and store in database by executing service.
  // please check fcm_settings.json before executing. after create, fcrm_settings.json data will be removed.
  // let firebase_appname = (environment == 'QA')?'ANNOUNCEMENTS_QA': 'ANNOUNCEMENTS_PROD'; // changed whenever firebase settings changed.
  let firebase_appname = null;
  let companySpryple = connection.getSprypleShortCode();
  if(firebase_appname)
   await fcm_service.setFireBaseSettings(companySpryple,firebase_appname);
}

async function getAndPushMissedPunchNotifications_HCM(){  
    let intervalInMinutes = 15;
     let cronExpression = `*/${intervalInMinutes} * * * *`;    
    crons.schedule(cronExpression, async () => {        
        // console.log('CRON started for missed punch notifications for hcm app users.');
        let companySpryple = connection.getSprypleShortCode();
        let firebase_appname = (environment == 'QA')?'ANNOUNCEMENTS_QA': 'ANNOUNCEMENTS_PROD';
        let stop_notifications = await fcm_service.isFirebaseNotificationsEnabled(companySpryple,firebase_appname);
        // console.log('stop_notifications',stop_notifications);
         if(stop_notifications == false){
             let db_list = await common.execProcedureOnDb('get_clients_list_for_notifications',{p_rulename:'ENABLE_PUSH_NOTIFICATIONS_FOR_MISSED_ATTENDANCE_HCM'},companySpryple);
             //  console.log('getAndPushMissedPunchNotifications_HCM db_list',db_list);
             if(!db_list || db_list.err) common.setErrorLogs(apiType,'getAndPushMissedPunchNotifications_HCM - get_clients_list_for_notifications(CRON)','GET',{companyName:companySpryple}, db_list.err,null,companySpryple,null);                          
            else if(db_list && db_list.result && db_list.result.length ){
                db_list.result.forEach(async(db)=>{  
                    let alert_list = await common.execProcedureOnDb('get_hcm_missed_punches_for_notifications',{},db.db_code);
                    if(!alert_list || alert_list.err) common.setErrorLogs(apiType,'getAndPushMissedPunchNotifications_HCM(CRON)-get_hcm_missed_punches_for_notifications','GET',{companyName:db.db_code}, alert_list.err,null,db.db_code,null);  
                    else if(alert_list && alert_list.result && alert_list.result.length){
                    pushMissedPunchAlertsToFcmDevices(db.db_code,firebase_appname,alert_list.result); 
                    }
                });
            } 
         }
    });    
}


async function  pushMissedPunchAlertsToFcmDevices(company_code,firebase_appname,alert_list) {
    if(company_code){
            // console.log('push notifications (announcements) process started for ', company_code);             
            alert_list.forEach((alert)=>{                            
                if(alert && alert.fcm_device_receiver && alert.fcm_device_receiver != ''){
                    pushMissedPunchAlertsToFcmDevices_individual(alert, company_code,firebase_appname); 
                }
            });
        }
}


async function  pushMissedPunchAlertsToFcmDevices_individual(alert, company_code,firebase_appname = null){
    let dateTimeNow = (await common.getFormattedDate());
    let title = 'Spryple Attendance';
    // console.log('alert',alert);
     let companySpryple = connection.getSprypleShortCode();
      (!firebase_appname)? firebase_appname = (environment == 'QA')?'ANNOUNCEMENTS_QA': 'ANNOUNCEMENTS_PROD':null;
           
    let notification_result = {success:false,message:'Failed to send Notification.',notification:alert};
    let ntf_message = htmlToText(alert.ntf_message, { wordwrap: false, selectors:[{selector: 'a',options: { ignoreHref: true } } ]});
    
    if(alert.fcm_device_receiver && alert.fcm_device_receiver != '' && ntf_message && ntf_message != ''){                     
        // let message = { token: alert.fcm_device_receiver,notification: { title: title, body: `${ntf_message}` }, data: {employee_id: `${alert.empid}`,receiver: `${alert.receiver}` ,  traced_at: `${dateTimeNow}`} };   
        let message = {
                token: alert.fcm_device_receiver,
                data: {
                    title: title,
                    body: `${ntf_message}`,
                    employee_id: `${alert.empid}`,
                    receiver: `${alert.receiver}`,
                    traced_at: `${dateTimeNow}`
                },
                apns: {
                    headers: {
                    "apns-push-type": "background",
                    "apns-priority": "5"
                    },
                    payload: {
                    aps: {
                        "content-available": 1
                    }
                    }
                }
                };             
        let notified = await fcm_service.sendPushNotification(message,company_code,firebase_appname);
        notification_result = notified; 
    }  else notification_result.message = (!ntf_message || ntf_message == '') ? 'Empty message found':'Device token(Firebase) not found';            
        notified_params = {
            ntf_type: alert.ntf_type,  //'missed_attendance_punch',
            emp_id:alert.empid,
            notified_to:alert.receiver,
            app_type:'hcm_app',
            ntf_sent_as:'push_notification',
            ntf_title:title,
            ntf_body:ntf_message,
            ntf_status:notification_result.success?1:0,  
            log_json:JSON.stringify(notification_result),
            notified_on:(await common.getFormattedDate())
        }
        let updateNotified = await common.execProcedureOnDb('set_push_notification_logs',notified_params,company_code);
        if(updateNotified.err){
            common.setErrorLogs(apiType,'pushMissedPunchAlertsToFcmDevices_individual-set_push_notification_logs','POST',notified_params, updateNotified.err,null,company_code,null); 
        }
            
        
    
}
