const { Router } = require("express");
const customerController = require("../controllers/customerController");
const { asyncHandler } = require("../utils/asyncHandler");

const routes = Router();

routes.post("/", asyncHandler(customerController.store));

module.exports = routes;
