"use strict";

const prisma = require("../../../config/prisma");

/**
 * Retrieves all appointments for a specific user, segregated into upcoming, completed, and cancelled.
 *
 * @param {string} userId - The user's ID from JWT
 * @returns {Promise<object>} Categorized appointments
 */
const getAppointments = async (userId) => {
  const appointments = await prisma.appointment.findMany({
    where: { userId },
    orderBy: [
      { appointmentDate: "desc" },
      { timeSlot: "desc" }
    ],
    include: {
      doctor: {
        select: { fullName: true, specialization: true, profileImage: true }
      },
      hospital: {
        select: { name: true, address: true, phone: true, website: true }
      }
    }
  });

  // Categorize appointments
  const upcoming = appointments.filter(a => a.status === "PENDING" || a.status === "CONFIRMED");
  const completed = appointments.filter(a => a.status === "COMPLETED");
  const cancelled = appointments.filter(a => a.status === "CANCELLED");

  return {
    upcoming,
    completed,
    cancelled
  };
};

module.exports = { getAppointments };
