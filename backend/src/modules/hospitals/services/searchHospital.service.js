"use strict";

const prisma = require("../../../config/prisma");
const { buildOrderBy, buildMapsUrl } = require("./helpers");

/**
 * Searches hospitals by name, district, address, or pincode.
 * Case-insensitive (PostgreSQL insensitive mode via Prisma).
 *
 * @param {object} params
 * @param {string} params.query  - The search term
 * @param {number} params.page
 * @param {number} params.limit
 * @param {string} params.sort
 * @returns {Promise<object>} Paginated search results
 */
const searchHospitals = async ({ query, page, limit, sort }) => {
  const skip = (page - 1) * limit;
  const orderBy = buildOrderBy(sort);

  const where = {
    OR: [
      { name: { contains: query, mode: "insensitive" } },
      { district: { contains: query, mode: "insensitive" } },
      { address: { contains: query, mode: "insensitive" } },
      { pincode: { contains: query, mode: "insensitive" } },
    ],
  };

  const [hospitals, total] = await Promise.all([
    prisma.hospital.findMany({ where, skip, take: limit, orderBy }),
    prisma.hospital.count({ where }),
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

module.exports = { searchHospitals };
