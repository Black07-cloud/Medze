"use strict";

const prisma = require("../../../config/prisma");
const { buildMapsUrl } = require("./helpers");

/**
 * Retrieves a single hospital by its ID.
 *
 * @param {string} id - The hospital's unique identifier
 * @returns {Promise<object>} Hospital details with computed mapsUrl
 * @throws {Error} 404 error if hospital is not found
 */
const getHospitalById = async (id) => {
  const hospital = await prisma.hospital.findUnique({
    where: { id },
  });

  if (!hospital) {
    const error = new Error("Hospital not found");
    error.statusCode = 404;
    throw error;
  }

  return {
    ...hospital,
    mapsUrl: buildMapsUrl(hospital.latitude, hospital.longitude),
  };
};

module.exports = { getHospitalById };
