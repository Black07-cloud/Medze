"use strict";

const prisma = require("../../../config/prisma");
const { buildOrderBy, buildMapsUrl } = require("./helpers");

/**
 * Retrieves all hospitals with pagination and sorting.
 *
 * @param {object} params
 * @param {number} params.page   - Current page (1-indexed)
 * @param {number} params.limit  - Items per page
 * @param {string} params.sort   - Sort mode: newest | oldest | az
 * @returns {Promise<object>} Paginated hospital list with metadata
 */
const getAllHospitals = async ({ page, limit, sort }) => {
  const skip = (page - 1) * limit;
  const orderBy = buildOrderBy(sort);

  const [hospitals, total] = await Promise.all([
    prisma.hospital.findMany({
      skip,
      take: limit,
      orderBy,
    }),
    prisma.hospital.count(),
  ]);

  const enrichedHospitals = hospitals.map((h) => ({
    ...h,
    mapsUrl: buildMapsUrl(h.latitude, h.longitude),
  }));

  return {
    hospitals: enrichedHospitals,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
};

module.exports = { getAllHospitals };
