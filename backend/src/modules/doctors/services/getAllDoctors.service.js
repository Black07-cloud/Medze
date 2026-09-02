"use strict";

const prisma = require("../../../config/prisma");
const { buildOrderBy, hospitalInclude } = require("./helpers");

/**
 * Retrieves all doctors with pagination and sorting.
 *
 * @param {object} params
 * @param {number} params.page   - Current page
 * @param {number} params.limit  - Items per page
 * @param {string} params.sort   - Sort mode: newest | oldest | az
 * @returns {Promise<object>} Paginated doctor list with hospital details
 */
const getAllDoctors = async ({ page, limit, sort }) => {
  const skip = (page - 1) * limit;
  const orderBy = buildOrderBy(sort);

  const [doctors, total] = await Promise.all([
    prisma.doctor.findMany({
      skip,
      take: limit,
      orderBy,
      include: {
        hospital: {
          select: hospitalInclude,
        },
      },
    }),
    prisma.doctor.count(),
  ]);

  return {
    doctors,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
};

module.exports = { getAllDoctors };
