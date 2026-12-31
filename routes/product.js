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
var product = require("../controllers/product-server");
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

// set_spryple_plan
router.post("/subscription/setSpryplePlan", verifyJWTToken, function (req, res) {
  product.setSpryplePlan(req, res);
});

/**get_spryple_plans */
router.get("/subscription/getSpryplePlans", function (req, res) {
  product.getSpryplePlans(req, res);
});

/*** helpdesk API's */

/** set Help Ticket Creation */
router.post("/help/setHelpTicketCreation", verifyJWTToken, function (req, res) {
  product.setHelpTicketCreation(req, res);
});

/** get Help Ticket Creation */
router.post("/help/getHelpTicketCreations", verifyJWTToken, function (req, res) {
  product.getHelpTicketCreations(req, res);
});

/** get Spryple Help Tickets */
router.post("/help/getSprypleHelpTickets", verifyJWTToken, function (req, res) {
  product.getSprypleHelpTickets(req, res);
});

/** get Ticket Details By Id */
router.get("/help/getTicketDetailsById/:ticketId/:companyName",  verifyJWTToken,  function (req, res) {
    product.getTicketDetailsById(req, res);
  });

/** get Help Ticket Status */
router.get("/help/getHelpTicketStatus", verifyJWTToken, function (req, res) {
  product.getHelpTicketStatus(req, res);
});

/**set Help Ticket Assignment */
router.post("/help/setHelpTicketAssignment", verifyJWTToken, function (req, res) {
  product.setHelpTicketAssignment(req, res);
});

/**get Help Tickets For Employee */
router.post("/help/getHelpTicketsForEmployee", verifyJWTToken, function (req, res) {
  product.getHelpTicketsForEmployee(req, res);
});



/**set Help Ticket Status Save */
router.post("/help/setHelpTicketStatusSave", verifyJWTToken, function (req, res) {
  product.setHelpTicketStatusSave(req, res);
});

/**get Ticket History */
router.get( "/help/getTicketHistory/:ticketId/:companyName",  verifyJWTToken,  function (req, res) {
    product.getTicketHistory(req, res);
  });

/**get Help Tickets Dashboard */
router.post("/help/getHelpTicketsDashboard", verifyJWTToken, function (req, res) {
  product.getHelpTicketsDashboard(req, res);
});


/** get Help Priorities */
router.get("/help/getHelpPriorities", verifyJWTToken, function (req, res) {
    product.getHelpPriorities(req, res);
  });
  