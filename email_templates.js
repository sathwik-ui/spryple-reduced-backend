var bodyParser = require("body-parser");
var express = require("express");
var fs = require("fs");
var path = require("path");
var fileUpload = require("express-fileupload");
var nodemailer = require("nodemailer");
var app = new express();

module.exports = {
    sendEmailToEmployeeAboutUserNameReset:sendEmailToEmployeeAboutUserNameReset,
    sendEmailToEmployeeAboutPasswordReset:sendEmailToEmployeeAboutPasswordReset,
    sendEmailToEmployeeAboutBothReset:sendEmailToEmployeeAboutBothReset,
    cronEmail:cronEmail
}

/** send email to employee About username update */
function sendEmailToEmployeeAboutUserNameReset(mailData, result) {

  try {
      let email = mailData.empEmail;
      let companyName = mailData.companyfullname;
      let empName = mailData.empName;
      let userName = mailData.username;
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
          <title>New login Credentiols</title></head>
          <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
          <div>
        
          <p style="color:black">Dear <b> ${empName} </b>,</p>
          
          <p style="color:black">This is to inform you that your username for your ${companyName} account has been successfully updated.</p>
  
  
          <p style="color:black">Your new username is: <b> ${userName}.</b> </p>
         
          <p style="color:black"> Please use this new username the next time you log in to your account.</p>   
                     
          <p style="color:black">If you have any questions or need further assistance, feel free to reach out to admin. </p>
        
        <p style="color:black; margin: 0; line-height: 1.2;">Best Regards,</p>
        <p style="color:black; margin: 0; line-height: 1.2;"><b>HR Department</b></p>

          <hr style="border: 0; border-top: 3px double #8c8c8c"/>
          </div>
          </body>
          </html> `;
  
      var mailOptions = {
        from: "no-reply@spryple.com",
        to: email,
        subject: "Important Update: Your username for" +' '+ companyName+ "has been changed ",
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

  /** send email to employee About password update */
function sendEmailToEmployeeAboutPasswordReset(mailData, result) {
 // console.log("v22",mailData)
  try {
    let email = mailData.empEmail;
    let companyName = mailData.companyfullname;
    let empName = mailData.empName;
    let password = mailData.password;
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
        <title>New login Credentiols</title></head>
        <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
        <div>
      
        <p style="color:black">Dear <b>${empName}</b>,</p>
        
        <p style="color:black">This is to inform you that the password for your ${companyName} account has been successfully updated.</p>


        <p style="color:black">Your new password  is: <b> ${password}</b> </p>
       
        <p style="color:black"> Please use this new password the next time you log in to your account. After your login,
         you'll be required to set a new password to enhance your account's security. </p>   
                   
        <p style="color:black">For your security, we recommend not sharing your password with anyone and changing it regularly to keep your account safe. </p>
      
        <p style="color:black; margin: 0; line-height: 1.2;">Best Regards,</p>
        <p style="color:black; margin: 0; line-height: 1.2;"><b>HR Department</b></p>

        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
        </div>
        </body>
        </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      subject: "Important Update: Your password for" +' '+ companyName+ "has been changed ",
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

    /** send email to employee About username and password update */
function sendEmailToEmployeeAboutBothReset(mailData, result) {
  try {
    let email = mailData.empEmail;
    let companyName = mailData.companyfullname;
    let empName = mailData.empName;
    let userName = mailData.username;
    let password = mailData.password;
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
        <title>New login Credentiols</title></head>
        <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
        <div>
      
        <p style="color:black">Dear <b> ${empName} </b>,</p>
        
        <p style="color:black">This is to inform you that your username and password for your ${companyName} account have been successfully updated. </p>

        <p style="color:black"><b>Your new login details are as follows: </b> </p>
      
        <ul style="color:black">
          <li><b>Username:</b> ${userName}</li>
          <li><b>Password:</b> ${password}</li>
        </ul>
       
        <p style="color:black"> Please use these new credentials the next time you log in to your account. 
        After your login, you'll be required to reset a new password to enhance your account's security. </p>   
                   
        <p style="color:black">For security reasons, we recommend that you do not share your login details with anyone and regularly update your password. </p>
        <p style="color:black">If you have any questions or need further assistance, feel free to reach out to admin. </p>
       
        <p style="color:black; margin: 0; line-height: 1.2;">Best Regards,</p>
        <p style="color:black; margin: 0; line-height: 1.2;"><b>HR Department</b></p>

        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
        </div>
        </body>
        </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: email,
      subject: "Important Update: Your username and password have been changed",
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

      /** send email to employee About username and password update */
function cronEmail() {
 // console.log("mail-started")
  try {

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
        <title>New login Credentiols</title></head>
        <body style="font-family:'Segoe UI',sans-serif; color: #7A7A7A">
        <div>
      
        <p style="color:black">Dear <b> SPRYPLE </b>,</p>
       
        <p style="color:black"> Please use these new credentials the next time you log in to your account. 
        After your login, you'll be required to reset a new password to enhance your account's security. </p>   
                   
        <p style="color:black">For security reasons, we recommend that you do not share your login details with anyone and regularly update your password. </p>
        <p style="color:black">If you have any questions or need further assistance, feel free to reach out to admin. </p>
       
        <p style="color:black; margin: 0; line-height: 1.2;">Best Regards,</p>
        <p style="color:black; margin: 0; line-height: 1.2;"><b>HR Department</b></p>

        <hr style="border: 0; border-top: 3px double #8c8c8c"/>
        </div>
        </body>
        </html> `;

    var mailOptions = {
      from: "no-reply@spryple.com",
      to: 'mchennagani@devorks.com',
      subject: "Important Update: Your username and password have been changed",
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