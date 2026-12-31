const admin = require('firebase-admin');
const cryptoSpryple = require('./cryptoSpryple');
const fs = require('fs');
const bodyParser = require('body-parser');
const express = require('express');
const fileUpload = require('express-fileupload');
const app = new express();
const apiType = 'FIREBASEAPI';
const path = require('path'); 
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
 

app.use(bodyParser.json({ limit: '5mb' }));
app.use(fileUpload())
app.all("*", function (req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "*");
    res.header("Access-Control-Allow-Methods", "*");
    return next();
  });
  
var common = require('./common-server'); 
const { result } = require('underscore');

var firebaseApp = {};
var notification_offset = {};
var project_id = {};

async function isFirebaseNotificationsEnabled(companyName, firebase_appname = null) {
  let stop_notifications = false;
  let spryple_short = connection.getSprypleShortCode();
   if (!firebase_appname) firebase_appname = spryple_short;
   let fcm_valid = await common.execProcedureOnDb('is_firebase_notifications_enabled', { firebase_app: firebase_appname }, spryple_short );
    
   if (fcm_valid?.err) common.setErrorLogs(apiType,'isFirebaseNotificationsEnabled','GET',{}, [],fcm_valid.err,companyName,null);
   if(fcm_valid?.result && fcm_valid?.result[0]?.stop_notifications){
    stop_notifications = true;
   }
   return stop_notifications;
}

async function initializeFirebase(companyName, firebase_appname = null) {
  try {
      let spryple_short = connection.getSprypleShortCode();
      if (!firebase_appname) firebase_appname = spryple_short;

      let fcm_keys = await common.execProcedureOnDb('get_crm_fireBase_settings', { firebase_app: firebase_appname }, spryple_short );
      if (fcm_keys?.err) throw new Error(fcm_keys.err); 
      if (!fcm_keys?.result?.[0])  throw new Error('FCM settings not found');
      if (fcm_keys.result[0].stop_notifications) throw new Error(`Push notifications stopped for ${firebase_appname}`);

      let fcm_service = await cryptoSpryple.decryptParams(fcm_keys.result[0]);

      if (!fcm_service?.success || !fcm_service?.result) throw new Error('Firebase credential decryption failed');    

      notification_offset[firebase_appname] = fcm_keys.result[0].notification_offset ?? 60;
      project_id[firebase_appname] = fcm_service.result.project_id ?? null;

      let existingApp = admin.apps.find( app => app.name === firebase_appname );
      firebaseApp[firebase_appname] = existingApp ? existingApp : admin.initializeApp({ credential: admin.credential.cert(fcm_service.result) },firebase_appname );
      console.log('Firebase initialized for', firebase_appname);
      return { success: true, result: firebaseApp[firebase_appname] };

  } catch (e) {
      console.error(e);
      common.setErrorLogs( apiType, 'initializeFirebase', 'GET', {}, [], e.message || e, companyName, null );
      throw e;
  }
}

async function sendPushNotification(message, companyName, firebase_appname = null) {
  const notified = { success: false, message: null, result: null, code: null };
  try {
    if (!firebase_appname)  firebase_appname = connection.getSprypleShortCode();    
    if (!firebaseApp[firebase_appname])  await initializeFirebase(companyName, firebase_appname); 
    
    if (firebaseApp[firebase_appname]){
        const response = await admin.app(firebase_appname).messaging().send(message);
        notified.success = true;
        notified.result = response; // messageId
     }else notified.message = 'Failed to send Notification.';
     return notified;
  } catch (err) {
    notified.message = err?.message || 'Failed to send notification';
    notified.code = err?.code || '';
    console.error('Push notification failed:', err);
    return notified;
  }
}

async function get_notification_offset(firebase_appname = null){
  if(!firebase_appname) firebase_appname =  connection.getSprypleShortCode();
  return (notification_offset && notification_offset[firebase_appname])? notification_offset[firebase_appname]:60;
}

async function initializeFirebase_old(companyName,firebase_appname = null) {
  return new Promise(async function(resolve, reject) {
    try{
      let spryple_short = connection.getSprypleShortCode();
      if(!firebase_appname) firebase_appname = spryple_short;
      let fcm_service = {};
      let fcm_keys = await common.execProcedureOnDb('get_crm_fireBase_settings',{firebase_app:firebase_appname},spryple_short);
      
        if(fcm_keys.err){
          common.setErrorLogs(apiType,'getFirebaseSettingsFromDB','GET',{}, [],fcm_keys.err,companyName,null);
          reject({success: false,  message: fcm_keys.err });
        }else {        
          if(fcm_keys && fcm_keys.result && fcm_keys.result[0]){
            if(fcm_keys && fcm_keys.result && fcm_keys.result[0] && fcm_keys.result[0].stop_notifications ){
                 console.log('Push notifications stopped for ',firebase_appname );
                reject({success: false,  message: `Push notifications stopped for ${firebase_appname}`});
            }
            else {
                  fcm_service = await cryptoSpryple.decryptParams(fcm_keys.result[0]);                
                  if(fcm_service && fcm_service.success && fcm_service.result){
                    notification_offset[firebase_appname] = fcm_keys.result[0].notification_offset?fcm_keys.result[0].notification_offset:60;
                    project_id[firebase_appname] = fcm_service.result.project_id?fcm_service.result.project_id:null;
                    
                    let existingApp = (admin.apps && admin.apps.length)? admin.apps.find(app => app.name === firebase_appname) : null;                    
                    if(existingApp) firebaseApp[firebase_appname] = existingApp;
                    else firebaseApp[firebase_appname] = admin.initializeApp( {credential: admin.credential.cert(fcm_service.result) }, firebase_appname );
                     
                    console.log('Firebase initialized for firebaseApp', companyName);
                    resolve({success:true, result:firebaseApp[firebase_appname]});
                  }
                  else {
                    console.log('Firebase initialization for firebaseApp failed');
                    common.setErrorLogs(apiType,'getFirebaseSettingsFromDB','GET',{}, [],'Firebase initialization for firebaseApp failed',companyName,null);
                    reject({success: false,  message: 'Firebase initialization for firebaseApp failed'});
                  }
              }
            }
            else {
              console.log('fcm settings for push notifications not found');
              common.setErrorLogs(apiType,'getFirebaseSettingsFromDB','GET',{}, [],'fcm settings for push notifications not found',companyName,null);
              reject({success: false,  message: 'fcm settings for push notifications not found'});
            }
        }
    }
   catch(e){
    console.log(e);
    common.setErrorLogs(apiType,'getFirebaseSettingsFromDB','GET',{}, [],e,companyName,null);
    reject({success: false,  message: e});
   }
  });
}


async function sendPushNotification_old(message, companyName,firebase_appname = null) {
  let notified = {success:false,message:null,result:null,code:null};
   if(!firebase_appname) firebase_appname = connection.getSprypleShortCode();
  try {
    if(!firebaseApp || !firebaseApp[firebase_appname]){
      let firebase_result = await initializeFirebase(companyName,firebase_appname);
      if(firebase_result && firebase_result.success && firebase_result.result)
        firebaseApp[firebase_appname] = firebase_result.result;
      else {
        notified.message = firebase_result.message||'failed to create firebase app';        
        common.setErrorLogs(apiType,'sendPushNotification','GET',{}, [],notified.message,companyName,null);
      }
    }
     
    let notified_result = await admin.app(firebase_appname).messaging().send(message);    
    notified.result = notified_result;
    if(notified_result.includes(`projects/${project_id[firebase_appname]}/messages/`)){
      notified.success = true;
     
    } else{
      notified.message = 'Failed to send Notification.';
    }
    return notified;
  } catch (err) {
    notified.message = err.message?err.message:'Failed to Send notification.';
    notified.code = err.code?err.code:'';
    console.error('Failed to send notification:', err);
    return notified;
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

async function setFireBaseSettings(companyName,firebase_appname){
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
          console.log('Firebase settings loaded.');
          if (!serviceAccount || (typeof serviceAccount !== 'object' || Array.isArray(serviceAccount) || serviceAccount === null)) {
              console.error('fcm_settings.json is not a valid JSON object.');
              return;
            }
          else{
              let fcm_encrypted = await cryptoSpryple.encryptParams(serviceAccount); 
              let fcm_params = {
                  firebase_app:firebase_appname,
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
                  universe_domain:fcm_encrypted.universe_domain,
                  update_matched:0
              }
              if(fcm_params.firebase_type){
                  let results = await common.execProcedureOnDb('set_crm_fireBase_settings',fcm_params,spryple_short);
                  if(results.err)
                      common.setErrorLogs(apiType,'setFireBaseSettings','POST',{}, results.err,null,companyName,null);
                  else {
                      console.log("FireBaseSettings saved." );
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

module.exports = {  
  sendPushNotification,
  get_notification_offset,
  setFireBaseSettings,
  initializeFirebase,
  isFirebaseNotificationsEnabled
};