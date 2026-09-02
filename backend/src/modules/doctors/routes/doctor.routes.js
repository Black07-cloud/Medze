"use strict";

const express = require("express");
const router = express.Router();

const {
  getAllDoctorsController,
  getDoctorByIdController,
  searchDoctorsController,
  filterDoctorsController,
} = require("../controllers/doctor.controller");

// Order is important: named routes before parameterised routes
router.get("/search", searchDoctorsController);
router.get("/filter", filterDoctorsController);
router.get("/", getAllDoctorsController);
router.get("/:id", getDoctorByIdController);

module.exports = router;
