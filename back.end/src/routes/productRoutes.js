const { Router } = require("express");
const productController = require("../controllers/productController");
const { asyncHandler } = require("../utils/asyncHandler");

const routes = Router();

routes.get("/", asyncHandler(productController.index));
routes.get("/:id", asyncHandler(productController.show));
routes.post("/", asyncHandler(productController.store));

module.exports = routes;
