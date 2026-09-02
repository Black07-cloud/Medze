"use strict";

const { createAppointment } = require("../services/createAppointment.service");
const { getAppointments } = require("../services/getAppointments.service");
const { getAppointmentById } = require("../services/getAppointmentById.service");
const { cancelAppointment } = require("../services/cancelAppointment.service");

const { appointmentSchema, cancelAppointmentSchema } = require("../validators/appointment.validator");
const { formatZodErrors } = require("../../doctors/services/helpers"); // Re-using Zod error formatter

// ---------------------------------------------------------------------------
// POST /api/appointments
// ---------------------------------------------------------------------------

const bookAppointment = async (req, res) => {
  try {
    const result = appointmentSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: formatZodErrors(result.error),
      });
    }

    const userId = req.user.id; // From authenticate middleware
    const { hospitalId, doctorId, appointmentDate, timeSlot, reason } = result.data;

    const appointment = await createAppointment({
      userId,
      hospitalId,
      doctorId,
      appointmentDate,
      timeSlot,
      reason,
    });

    return res.status(201).json({
      success: true,
      message: "Appointment booked successfully",
      data: {
        appointmentId: appointment.id,
        patientName: appointment.user.fullName,
        hospital: appointment.hospital.name,
        doctor: appointment.doctor.fullName,
        specialization: appointment.doctor.specialization,
        appointmentDate: appointment.appointmentDate,
        timeSlot: appointment.timeSlot,
        status: appointment.status,
      },
    });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};

// ---------------------------------------------------------------------------
// GET /api/appointments
// ---------------------------------------------------------------------------

const getAppointmentsController = async (req, res) => {
  try {
    const userId = req.user.id; // From authenticate middleware
    const data = await getAppointments(userId);

    return res.status(200).json({
      success: true,
      message: "Appointments retrieved successfully",
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// ---------------------------------------------------------------------------
// GET /api/appointments/:id
// ---------------------------------------------------------------------------

const getAppointmentByIdController = async (req, res) => {
  try {
    const userId = req.user.id;
    const appointmentId = req.params.id;

    const appointment = await getAppointmentById(appointmentId, userId);

    return res.status(200).json({
      success: true,
      message: "Appointment retrieved successfully",
      data: {
        appointmentId: appointment.id,
        appointmentDate: appointment.appointmentDate,
        timeSlot: appointment.timeSlot,
        status: appointment.status,
        reason: appointment.reason,
        createdAt: appointment.createdAt,
        doctor: appointment.doctor,
        hospital: appointment.hospital,
      }
    });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};

// ---------------------------------------------------------------------------
// PUT /api/appointments/:id/cancel
// ---------------------------------------------------------------------------

const cancelAppointmentController = async (req, res) => {
  try {
    const result = cancelAppointmentSchema.safeParse(req.params);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: formatZodErrors(result.error),
      });
    }

    const userId = req.user.id;
    const appointmentId = result.data.id;

    const appointment = await cancelAppointment(appointmentId, userId);

    return res.status(200).json({
      success: true,
      message: "Appointment cancelled successfully",
      data: {
        appointmentId: appointment.id,
        status: appointment.status,
      }
    });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};

module.exports = {
  bookAppointment,
  getAppointmentsController,
  getAppointmentByIdController,
  cancelAppointmentController,
};
