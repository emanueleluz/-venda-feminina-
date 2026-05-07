const { Router } = require("express");
const orderController = require("../controllers/orderController");
const { asyncHandler } = require("../utils/asyncHandler");

const routes = Router();

routes.get("/", asyncHandler(orderController.index));
routes.get("/:id", asyncHandler(orderController.show));
routes.post("/", asyncHandler(orderController.store));

module.exports = routes;
