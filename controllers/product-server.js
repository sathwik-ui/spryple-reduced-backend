

var bodyParser = require('body-parser');
var express = require('express');
// const helmet = require('helmet');
const app = new express();
// app.use(helmet());
var fs = require('fs');
var path = require('path');
var fileUpload = require('express-fileupload');
var nodemailer = require('nodemailer')

var mysql = require('mysql');
const { spawn } = require('child_process');
const jwt = require('jsonwebtoken');
var readline = require('readline');
const apiType = 'PRODUCTAPI';
app.use(bodyParser.urlencoded({
    limit: '5mb',
    extended: true
}));
var connection = require('../config/databaseConnection')
var connectionParams = connection.get_selected_con();
const spryple_short = connection.getSprypleShortCode();
//var dynamicCon = connection.dynamciDataBaseConnection();
// var handlebars = require('handlebars');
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
const AWS = require('aws-sdk');
const aws_keys = connection.get_aws_keys();
const s3 = new AWS.S3(aws_keys);
/**production */
var global_url = connection.get_global_url();

module.exports = {
    setSpryplePlan:setSpryplePlan,
    getSpryplePlans:getSpryplePlans,
    setHelpTicketCreation:setHelpTicketCreation,
    getHelpTicketCreations:getHelpTicketCreations,
    getSprypleHelpTickets:getSprypleHelpTickets,
    getTicketDetailsById:getTicketDetailsById,
    getHelpTicketStatus:getHelpTicketStatus,
    setHelpTicketAssignment:setHelpTicketAssignment,
    getHelpTicketsForEmployee:getHelpTicketsForEmployee,
    setHelpTicketStatusSave:setHelpTicketStatusSave,
    getTicketHistory:getTicketHistory,
    getHelpTicketsDashboard:getHelpTicketsDashboard,
    getHelpPriorities:getHelpPriorities
};

function getDatebaseName(companyName){

    return new Promise(async(res,rej)=>{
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

  async function setSpryplePlan(req,res) {
    try {

        let  dbName = await getDatebaseName(spryple_short);
        let companyName = spryple_short;
        let listOfConnections = {};
        if(true) {
           con.query("CALL `set_spryple_plan` (?,?,?,?)",[req.body.plan,JSON.stringify(req.body.modules),req.body.created_by,req.body.id], function (err, result, fields) {
           console.log("set_spryple_plan-error--",err)
            if (err) {
            res.send({status:false,data:4});
             }
             else{
            res.send({ status: true, data: result[0][0].output })
           }

        });

    }else {
            res.send({status: false,Message:'Database Name is missed'})
    } 
}
    catch (e) {
        console.log('getEmployeeInformation :',e)

    }

}

async function getSpryplePlans(req,res) {
    try {
        if(true) {
           
       con.query("CALL `get_spryple_plans` ()",function (err, result, fields) {
            if(result && result.length > 0){
                res.send({data: result[0], status: true});
            }else{
                res.send({status: false});
            }
        });

    }else {
            res.send({status: false,Message:'Database Name is missed'})
    } }
    catch (e) {
        console.log('getEmployeeInformation :',e)

    }

}

 /** set Help Ticket Creation */ 
async function setHelpTicketCreation(req, res) {
    try {
        let companyName = spryple_short ;
        let dbName = await getDatebaseName(spryple_short);

        var listOfConnections = {};
        if (dbName) {
            listOfConnections = connection.checkExistingDBConnection(companyName)
            if (!listOfConnections.succes) {
                listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
            }
            listOfConnections[companyName].query("CALL `set_help_ticket_creation` (?,?,?,?,?)", 
                [
                    req.body.id_value,
                    req.body.company_id_value,
                    req.body.created_by_value,
                    req.body.screen_id_value,
                    req.body.issue_description_value,
                ],
                async function (err, result, fields) {
                    console.log("setHelpTicketCreation-error-", err);
                  //  console.log("setHelpTicketCreation-resss-", result[0]);
                    if (err) {
                        setErrorLogs(apiType, 'setHelpTicketCreation', 'POST', req.body, err, null, companyName);
                        res.send({ status: false });

                    } else {
                        if (result && result.length > 0) {
                            res.send({ data: result[0][0], status: true });
                        } else {
                            res.send({ status: false })
                        }
                    }
                });

        }
        else {
            res.send({ status: false, Message: 'Database Name is missed' })
        }
    } catch (e) {
        setErrorLogs(apiType, 'setHelpTicketCreation', 'POST', req.body, e.message, null, companyName);

    }
}

/** get Help Ticket Creation */
async function getHelpTicketCreations(req, res) {
    try {
        let companyName = spryple_short;
        let dbName = await getDatebaseName(spryple_short);

        var listOfConnections = {};
        if (dbName) {
            listOfConnections = connection.checkExistingDBConnection(companyName)
            if (!listOfConnections.succes) {
                listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
            }
            listOfConnections[companyName].query(
                "CALL `get_help_ticket_creations` (?,?,?,?)", 
                [
                    req.body.company_id_value,
                    req.body.created_by_value,
                    req.body.from_date_value,
                    req.body.to_date_value,
                ],
                async function (err, result, fields) {
                    console.log("getHelpTicketCreations-error-", err);
                    if (err) {
                        setErrorLogs(apiType, 'getHelpTicketCreations', 'POST', req.body, err, null, companyName);
                        res.send({ status: false });

                    } else {
                        if (result && result.length > 0) {
                            res.send({ data: result[0], status: true });
                        } else {
                            res.send({ status: false })
                        }
                    }
                });

        }
        else {
            res.send({ status: false, Message: 'Database Name is missed' })
        }
    } catch (e) {
        setErrorLogs(apiType, 'getHelpTicketCreations', 'POST', req.body, e.message, null, companyName);

    }
}

/** get Spryple Help Tickets */
async function getSprypleHelpTickets(req, res) {
    try {
        let companyName = spryple_short;
        let dbName = await getDatebaseName(spryple_short);

        var listOfConnections = {};
        if (dbName) {
            listOfConnections = connection.checkExistingDBConnection(companyName)
            if (!listOfConnections.succes) {
                listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
            }
            listOfConnections[companyName].query(
                "CALL `get_spryple_help_tickets` (?,?)", 
                [
                    req.body.from_date_value,
                    req.body.to_date_value,
                ],
                async function (err, result, fields) {
                    console.log("getSprypleHelpTickets-error-", err);
                    if (err) {
                        setErrorLogs(apiType, 'getSprypleHelpTickets', 'POST', req.body, err, null, companyName);
                        res.send({ status: false });

                    } else {
                        if (result && result.length > 0) {
                            res.send({ data: result[0], status: true });
                        } else {
                            res.send({ status: false })
                        }
                    }
                });

        }
        else {
            res.send({ status: false, Message: 'Database Name is missed' })
        }
    } catch (e) {
        setErrorLogs(apiType, 'getSprypleHelpTickets', 'POST', req.body, e.message, null, companyName);

    }
}

/** get Ticket Details By Id */
async function getTicketDetailsById(req, res) {
    try {
        let companyName = spryple_short;
        let ticket_id_value = req.params.ticketId;
        // let dbName = await getDatebaseName(companyName);
  
        var listOfConnections = {};
        if (true) {
           con.query("CALL `get_ticket_details_by_id` (?)", [ticket_id_value],
                async function (err, result, fields) {
                    console.log("getTicketDetailsById-error-", err);
                    if (err) {
                        setErrorLogs(apiType, 'getTicketDetailsById', 'GET', req.params, err, null, companyName);
                        res.send({ status: false });
  
                    } else {
                        if (result && result.length > 0) {
                            res.send({ data: result[0][0], status: true });
                        } else {
                            res.send({ status: false })
                        }
                    }
                });
  
        }
        else {
            res.send({ status: false, Message: 'Database Name is missed' })
        }
    } catch (e) {
        setErrorLogs(apiType, 'getTicketDetailsById', 'GET', req.params, e.message, null, companyName);
    }
  }

/** get Help Ticket Status */
async function getHelpTicketStatus(req, res) {
    try {
        let companyName = spryple_short;
        // let dbName = await getDatebaseName(companyName);
         var listOfConnections = {};
        if (true) {
           con.query("CALL `get_help_ticket_status` ()", [ ],async function (err, result, fields) {
                    console.log("getHelpTicketStatus-error-", err);
                     if (err) {
                        setErrorLogs(apiType, 'getHelpTicketStatus', 'GET', null, err, null, companyName);
                        res.send({ status: false });
  
                    } else {
                        if (result && result.length > 0) {
                            res.send({ data: result[0], status: true });
                        } else {
                            res.send({ status: false })
                        }
                    }
                });
  
        }
        else {
            res.send({ status: false, Message: 'Database Name is missed' })
        }
    } catch (e) {
        setErrorLogs(apiType, 'getHelpTicketStatus', 'GET', null, e.message, null, spryple_short);
    }
  }

/**set Help Ticket Assignment */
async function setHelpTicketAssignment(req, res) {
    try {
        let companyName = spryple_short;
        var listOfConnections = {};
        if (true) {
            // listOfConnections = connection.checkExistingDBConnection(companyName)
            // if (!listOfConnections.succes) {
            //     listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
            // }
            con.query(
                "CALL `set_help_ticket_assignment` (?,?,?,?,?,?,?)", 
                [
                    req.body.id_value,
                    req.body.ticket_id_value,
                    req.body.employee_id_value,
                    req.body.created_by_value,
                    req.body.status_value,
                    req.body.assign_description_value,
                    req.body.priority_value,
                ],
                async function (err, result, fields) {
                    console.log("setHelpTicketAssignment-error-", err);
                    if (err) {
                        setErrorLogs(apiType, 'setHelpTicketAssignment', 'POST', req.body, err, null, companyName);
                        res.send({ status: false });

                    } else {
                        if (result && result.length > 0) {
                            res.send({ data: result[0][0], status: true });
                        } else {
                            res.send({ status: false })
                        }
                    }
                });

        }
        else {
            res.send({ status: false, Message: 'Database Name is missed' })
        }
    } catch (e) {
        setErrorLogs(apiType, 'setHelpTicketAssignment', 'POST', req.body, e.message, null, companyName);

    }
}


/**get Help Tickets For Employee */
  async function getHelpTicketsForEmployee(req, res) {
    try {
        let companyName = spryple_short;
        // let dbName = await getDatebaseName(companyName);

        var listOfConnections = {};
        if (true) {
            // listOfConnections = connection.checkExistingDBConnection(companyName)
            // if (!listOfConnections.succes) {
            //     listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
            // }
            con.query( "CALL `get_help_tickets_for_employee` (?,?,?)", 
                 [
                    req.body.employee_id_value,
                    req.body.from_date_value,
                    req.body.to_date_value,
                ],
                async function (err, result, fields) {
                    console.log("getHelpTicketsForEmployee-error-", err);
                  //  console.log("getHelpTicketsForEmployee-resss-", result);
                    if (err) {
                        setErrorLogs(apiType, 'getHelpTicketsForEmployee', 'POST', req.body, err, null, companyName);
                        res.send({ status: false });

                    } else {
                        if (result && result.length > 0) {
                            res.send({ data: result[0], status: true });
                        } else {
                            res.send({ status: false })
                        }
                    }
                });

        }
        else {
            res.send({ status: false, Message: 'Database Name is missed' })
        }
    } catch (e) {
        setErrorLogs(apiType, 'getHelpTicketsForEmployee', 'POST', req.body, e.message, null, companyName);

    }
}


/**set Help Ticket Status Save */
  async function setHelpTicketStatusSave(req, res) {
    try {
        let companyName = spryple_short;
        // let dbName = await getDatebaseName(companyName);

        var listOfConnections = {};
        if (true) {
            // listOfConnections = connection.checkExistingDBConnection(companyName)
            // if (!listOfConnections.succes) {
            //     listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
            // }
            con.query( "CALL `set_help_ticket_status_save` (?,?,?,?)", 
                 [
                    req.body.ticket_id_value,
                    req.body.created_by_value,
                    req.body.status_value,
                    req.body.description_value,
                ],
                async function (err, result, fields) {
                    console.log("setHelpTicketStatusSave-error-", err);
                //    console.log("setHelpTicketStatusSave-resss-", result);
                    if (err) {
                        setErrorLogs(apiType, 'setHelpTicketStatusSave', 'POST', req.body, err, null, companyName);
                        res.send({ status: false });

                    } else {
                        if (result && result.length > 0) {
                            res.send({ data: result[0][0], status: true });
                        } else {
                            res.send({ status: false })
                        }
                    }
                });

        }
        else {
            res.send({ status: false, Message: 'Database Name is missed' })
        }
    } catch (e) {
        setErrorLogs(apiType, 'setHelpTicketStatusSave', 'POST', req.body, e.message, null, companyName);
    }
}

/**get Ticket History */
  async function getTicketHistory(req, res) {
    try {
        let companyName = spryple_short;
        let ticket_id_value = req.params.ticketId;
        let dbName = await getDatebaseName(companyName);

        var listOfConnections = {};
        if (dbName) {
            listOfConnections = connection.checkExistingDBConnection(companyName)
            if (!listOfConnections.succes) {
                listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
            }
            listOfConnections[companyName].query( "CALL `get_ticket_history` (?)", [ticket_id_value],
                async function (err, result, fields) {
                    console.log("getTicketHistory-error-", err);
                    if (err) {
                        setErrorLogs(apiType, 'getTicketHistory', 'POST', req.params, err, null, companyName);
                        res.send({ status: false });

                    } else {
                        if (result && result.length > 0) {
                            res.send({ data: result[0], status: true });
                        } else {
                            res.send({ status: false })
                        }
                    }
                });

        }
        else {
            res.send({ status: false, Message: 'Database Name is missed' })
        }
    } catch (e) {
        setErrorLogs(apiType, 'getTicketHistory', 'POST', req.params, e.message, null, companyName);

    }
}

/**get Help Tickets Dashboard */
  async function getHelpTicketsDashboard(req, res) {
    try {
        let companyName = spryple_short;
        var listOfConnections = {};
        if (true) {

            con.query( "CALL `get_help_tickets_dashboard` (?,?)", 
                [
                    req.body.from_date_value,
                    req.body.to_date_value,
                ],
                async function (err, result, fields) {
                    if (err) {
                        res.send({ code: 500, status: false, message:'API call failed' });
                        setErrorLogs( apiType,"get_help_tickets_dashboard","POST",req.body,err.sqlMessage,null,companyName);

                    } else {
                        if (result && result.length > 0) {
                            res.send({ data: result, status: true });
                        } else {
                             res.status(200).send({ status: false , message: 'there is no response from api call' });
                        }
                    }
                });

        }
        else {
            res.send({ status: false, Message: 'Database Name is missed' })
        }
    } catch (e) {
        let companyName = req.body.companyName;
        setErrorLogs( apiType,"get_help_tickets_dashboard","POST",req.body,e.message,null,companyName);
        return res.status(500).send({ status: false, message: 'Internal server catch error' });

    }
}

/** get Help Priorities */
async function getHelpPriorities(req, res) {
    try {
        let companyName = spryple_short;
        var listOfConnections = {};
        if (true) {
            // listOfConnections = connection.checkExistingDBConnection(companyName)
            // if (!listOfConnections.succes) {
            //     listOfConnections[companyName] = await connection.getNewDBConnection(companyName, dbName);
            // }
            con.query( "CALL `get_help_priorities` ()",  [],
                async function (err, result, fields) {
                    console.log("getHelpPriorities-error-", err);
                   if (err) {
                        setErrorLogs(apiType, 'getHelpPriorities', 'GET', req.params, err, null, companyName);
                        res.send({ status: false });

                    } else {
                        if (result && result.length > 0) {
                            res.send({ data: result[0], status: true });
                        } else {
                            res.send({ status: false })
                        }
                    }
                });

        }
        else {
            res.send({ status: false, Message: 'Database Name is missed' })
        }
    } catch (e) {
        setErrorLogs(apiType, 'getHelpPriorities', 'GET', req.params, e.message, null, companyName);

    }
}