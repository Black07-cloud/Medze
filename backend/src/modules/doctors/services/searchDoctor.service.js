"use strict";

const prisma = require("../../../config/prisma");
const { buildOrderBy, hospitalInclude } = require("./helpers");

/**
 * Searches doctors by name, specialization, qualification, or hospital name.
 * Case-insensitive (PostgreSQL insensitive mode via Prisma).
 *
 * @param {object} params
 * @param {string} params.query  - The search term
 * @param {number} params.page
 * @param {number} params.limit
 * @param {string} params.sort
 * @returns {Promise<object>} Paginated search results
 */
const searchDoctors = async ({ query, page, limit, sort }) => {
  const skip = (page - 1) * limit;
  const orderBy = buildOrderBy(sort);

  const where = {
    OR: [
      { fullName: { contains: query, mode: "insensitive" } },
      { specialization: { contains: query, mode: "insensitive" } },
      { qualification: { contains: query, mode: "insensitive" } },
      { hospital: { name: { contains: query, mode: "insensitive" } } },
    ],
  };

  const [doctors, total] = await Promise.all([
    prisma.doctor.findMany({
      where,
      skip,
      take: limit,
      orderBy,
      include: {
        hospital: {
          select: hospitalInclude,
        },
      },
    }),
    prisma.doctor.count({ where }),
  ]);

  return {
    doctors,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
};

module.exports = { searchDoctors };
