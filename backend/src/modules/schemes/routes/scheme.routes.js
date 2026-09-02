"use strict";
const express = require("express");
const { getAllSchemesController, searchSchemeController, filterSchemeController, getSchemeByIdController } = require("../controllers/scheme.controller");
const router = express.Router();
router.get("/search", searchSchemeController);
router.get("/filter", filterSchemeController);
router.get("/", getAllSchemesController);
router.get("/:id", getSchemeByIdController);
module.exports = router;
