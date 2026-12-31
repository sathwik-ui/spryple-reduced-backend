const bodyParser = require('body-parser');
const express = require('express');
const fs = require('fs');
const path = require('path');
const fileUpload = require('express-fileupload');
const nodemailer = require('nodemailer')
// const helmet = require('helmet');
const app = new express();
// app.use(helmet());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({
    limit: '5mb',
    extended: true
}));
var connection = require('./config/databaseConnection');
const { Console } = require('console');
const apiType = 'PAYROLLAPI';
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
module.exports = {
    getScreenContentByScreenId: getScreenContentByScreenId
};
function getDatebaseName(companyName) {

    return new Promise(async(res, rej) => {
        try {
            let db_name = await connection.getDatebaseName(companyName);
            if(db_name)
                res(db_name);
            else{
            con.query('CALL `get_company_db_name` (?)', [companyName], function (err, results, next) {
                if (results && results[0] && results[0].length != 0) {
                    res(results[0][0].db_name);

                } else {
                    res(null)

                }
            })
        }
        }
        catch (e) {
            rej(e)
        }
    });

}
/*Screen content data */
async function getScreenContentByScreenId(req, res) {
    try {
        let companyName = req.params.companyName;
        let screenId = req.params.screenId;
        var dbName = await getDatebaseName(companyName);
        var listOfConnections = {};
        if (dbName) {
            listOfConnections = connection.checkExistingDBConnection(companyName)
            if (!listOfConnections.succes) {
                listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
            }
            listOfConnections[companyName].query("CALL `get_screen_content` (?)", [screenId], async function (err, result, fields) {
                if (err) {
                    let errorLogArray = [];
                    errorLogArray.push("TRAILPLANAPI");
                    errorLogArray.push("getScreenContent");
                    errorLogArray.push("GET");
                    errorLogArray.push('');
                    errorLogArray.push(" (" + err.errno + ") " + err.sqlMessage);
                    errorLogArray.push(null);
                    errorLogArray.push(companyName);
                    errorLogArray.push(dbName);
                    await errorLogs(errorLogArray);
                }
                else {
                    if (result && result[0] && result[0].length > 0) {
                        res.send({ data: result[0], status: true });
                    }
                    else {
                        res.send({ status: false });
                    }

                }

            });
        } else {
            res.send({ status: false, Message: 'Database Name is missed' })
        }
    } catch (e) {
        let companyName = req.params.companyName;
        let dbName = await getDatebaseName(companyName)
        let errorLogArray = [];
        errorLogArray.push("TRAILPLANAPI");
        errorLogArray.push("getScreenContent");
        errorLogArray.push("GET");
        errorLogArray.push("");
        errorLogArray.push(e.message);
        errorLogArray.push(null);
        errorLogArray.push(companyName);
        errorLogArray.push(dbName);
        await errorLogs(errorLogArray);

    }
}