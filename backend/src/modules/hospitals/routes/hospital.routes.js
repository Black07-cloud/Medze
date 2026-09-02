"use strict";

const express = require("express");
const router = express.Router();

const {
  getAllHospitalsController,
  getHospitalByIdController,
  searchHospitalsController,
  filterHospitalsController,
  getNearbyHospitalsController,
} = require("../controllers/hospital.controller");

// IMPORTANT: Named routes (/search, /filter, /nearby) MUST be registered
// before the wildcard /:id route to prevent Express from matching those
// path segments as an ID parameter.

// GET /api/hospitals/search?query=gokulam
router.get("/search", searchHospitalsController);

// GET /api/hospitals/filter?district=Salem&type=PRIVATE
router.get("/filter", filterHospitalsController);

// GET /api/hospitals/nearby?latitude=11.6&longitude=78.1&radius=20
router.get("/nearby", getNearbyHospitalsController);

// GET /api/hospitals
router.get("/", getAllHospitalsController);

// GET /api/hospitals/:id
router.get("/:id", getHospitalByIdController);

module.exports = router;
