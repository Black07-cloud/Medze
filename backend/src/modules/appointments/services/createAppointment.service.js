"use strict";

const prisma = require("../../../config/prisma");

/**
 * Books a new appointment for a user.
 * Validates hospital and doctor existence.
 * Throws 409 if the time slot is already booked.
 *
 * @param {object} params
 * @param {string} params.userId
 * @param {string} params.hospitalId
 * @param {string} params.doctorId
 * @param {string} params.appointmentDate (YYYY-MM-DD)
 * @param {string} params.timeSlot
 * @param {string} [params.reason]
 * @returns {Promise<object>} Created appointment with nested relations
 */
const createAppointment = async ({
  userId,
  hospitalId,
  doctorId,
  appointmentDate,
  timeSlot,
  reason,
}) => {
  // 1. Validate Doctor and Hospital relationship
  const doctor = await prisma.doctor.findUnique({
    where: { id: doctorId },
    include: { hospital: true },
  });

  if (!doctor) {
    const error = new Error("Doctor not found");
    error.statusCode = 404;
    throw error;
  }

  if (doctor.hospitalId !== hospitalId) {
    const error = new Error("The selected doctor does not belong to the selected hospital");
    error.statusCode = 400;
    throw error;
  }

  // 2. Create the appointment. 
  // Prisma will throw a unique constraint error if the slot is taken
  // because of @@unique([doctorId, appointmentDate, timeSlot])
  try {
    const appointment = await prisma.appointment.create({
      data: {
        userId,
        hospitalId,
        doctorId,
        appointmentDate,
        timeSlot,
        reason,
        status: "PENDING",
      },
      include: {
        user: {
          select: { fullName: true }
        },
        doctor: {
          select: { fullName: true, specialization: true, profileImage: true }
        },
        hospital: {
          select: { name: true, address: true, phone: true, website: true }
        },
      },
    });

    return appointment;
  } catch (error) {
    // P2002 is Prisma's Unique Constraint Violation error code
    if (error.code === "P2002") {
      const conflictError = new Error("This time slot is already booked for the selected doctor");
      conflictError.statusCode = 409;
      throw conflictError;
    }
    throw error;
  }
};

module.exports = { createAppointment };
