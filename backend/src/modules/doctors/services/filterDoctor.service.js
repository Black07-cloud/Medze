"use strict";

const prisma = require("../../../config/prisma");
const { buildOrderBy, hospitalInclude } = require("./helpers");

/**
 * Filters doctors by hospital, specialization, availability, and experience.
 * All filters are optional and combined with AND logic.
 *
 * @param {object} params
 * @param {string}  [params.hospitalId]
 * @param {string}  [params.specialization]
 * @param {boolean} [params.availability]
 * @param {number}  [params.experience]       - Minimum years of experience
 * @param {number}  params.page
 * @param {number}  params.limit
 * @param {string}  params.sort
 * @returns {Promise<object>} Paginated filtered results
 */
const filterDoctors = async ({
  hospitalId,
  specialization,
  availability,
  experience,
  page,
  limit,
  sort,
}) => {
  const skip = (page - 1) * limit;
  const orderBy = buildOrderBy(sort);

  const where = {};

  if (hospitalId) {
    where.hospitalId = hospitalId;
  }

  if (specialization) {
    where.specialization = { contains: specialization, mode: "insensitive" };
  }

  if (availability !== undefined) {
    where.isAvailable = availability;
  }

  if (experience !== undefined) {
    where.experience = { gte: experience };
  }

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

module.exports = { filterDoctors };
