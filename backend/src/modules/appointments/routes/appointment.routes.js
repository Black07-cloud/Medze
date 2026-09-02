"use strict";

const express = require("express");
const router = express.Router();
const authenticate = require("../../authentication/middleware/auth.middleware");

const {
  bookAppointment,
  getAppointmentsController,
  getAppointmentByIdController,
  cancelAppointmentController,
} = require("../controllers/appointment.controller");

// All appointment routes require authentication
router.use(authenticate);

router.post("/", bookAppointment);
router.get("/", getAppointmentsController);
router.get("/:id", getAppointmentByIdController);
router.put("/:id/cancel", cancelAppointmentController);

module.exports = router;
