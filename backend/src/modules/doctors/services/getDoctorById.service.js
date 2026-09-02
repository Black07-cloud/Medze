"use strict";

const prisma = require("../../../config/prisma");
const { hospitalInclude } = require("./helpers");

/**
 * Retrieves a single doctor by their ID.
 *
 * @param {string} id - The doctor's unique identifier
 * @returns {Promise<object>} Doctor details with hospital relation
 * @throws {Error} 404 error if doctor is not found
 */
const getDoctorById = async (id) => {
  const doctor = await prisma.doctor.findUnique({
    where: { id },
    include: {
      hospital: {
        select: hospitalInclude,
      },
    },
  });

  if (!doctor) {
    const error = new Error("Doctor not found");
    error.statusCode = 404;
    throw error;
  }

  return doctor;
};

module.exports = { getDoctorById };
