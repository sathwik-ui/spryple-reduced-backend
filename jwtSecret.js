// Single source of the JWT signing secret. Set JWT_SECRET in .env or the server environment.
module.exports = require("./config/secrets")("JWT_SECRET");
