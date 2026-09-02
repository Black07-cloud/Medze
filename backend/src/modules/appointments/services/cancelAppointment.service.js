"use strict";

const prisma = require("../../../config/prisma");

/**
 * Cancels an appointment. 
 * Only allows cancellation if the appointment is PENDING and owned by the requesting user.
 *
 * @param {string} appointmentId 
 * @param {string} userId 
 * @returns {Promise<object>} Updated appointment
 */
const cancelAppointment = async (appointmentId, userId) => {
  // 1. Fetch appointment to verify ownership and current status
  const appointment = await prisma.appointment.findUnique({
    where: { id: appointmentId }
  });

  if (!appointment) {
    const error = new Error("Appointment not found");
    error.statusCode = 404;
    throw error;
  }

  if (appointment.userId !== userId) {
    const error = new Error("Unauthorized to cancel this appointment");
    error.statusCode = 401;
    throw error;
  }

  if (appointment.status === "CANCELLED") {
    const error = new Error("Appointment is already cancelled");
    error.statusCode = 400;
    throw error;
  }

  if (appointment.status === "COMPLETED") {
    const error = new Error("Cannot cancel a completed appointment");
    error.statusCode = 400;
    throw error;
  }

  // 2. Update status to CANCELLED
  const updatedAppointment = await prisma.appointment.update({
    where: { id: appointmentId },
    data: { status: "CANCELLED" },
    include: {
      doctor: {
        select: { fullName: true, specialization: true }
      }
    }
  });

  return updatedAppointment;
};

module.exports = { cancelAppointment };
