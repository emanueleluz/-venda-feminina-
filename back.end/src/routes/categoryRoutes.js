const { Router } = require("express");
const categoryController = require("../controllers/categoryController");
const { asyncHandler } = require("../utils/asyncHandler");

const routes = Router();

routes.get("/", asyncHandler(categoryController.index));

module.exports = routes;
