const { Router } = require("express");
const rentalController = require("../controllers/rentalController");
const { asyncHandler } = require("../utils/asyncHandler");

const routes = Router();

routes.get("/", asyncHandler(rentalController.index));
routes.get("/:id", asyncHandler(rentalController.show));
routes.post("/", asyncHandler(rentalController.store));

module.exports = routes;
