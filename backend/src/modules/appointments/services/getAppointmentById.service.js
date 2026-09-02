"use strict";

const prisma = require("../../../config/prisma");

/**
 * Retrieves a single appointment by ID, ensuring it belongs to the requesting user.
 *
 * @param {string} appointmentId
 * @param {string} userId
 * @returns {Promise<object>}
 */
const getAppointmentById = async (appointmentId, userId) => {
  const appointment = await prisma.appointment.findUnique({
    where: { id: appointmentId },
    include: {
      doctor: {
        select: { fullName: true, specialization: true, profileImage: true }
      },
      hospital: {
        select: { name: true, address: true, phone: true, website: true, latitude: true, longitude: true }
      }
    }
  });

  if (!appointment) {
    const error = new Error("Appointment not found");
    error.statusCode = 404;
    throw error;
  }

  if (appointment.userId !== userId) {
    const error = new Error("Unauthorized access to this appointment");
    error.statusCode = 401; // Unauthorized
    throw error;
  }

  return appointment;
};

module.exports = { getAppointmentById };
