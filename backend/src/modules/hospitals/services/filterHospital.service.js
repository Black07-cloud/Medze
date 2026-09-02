"use strict";

const prisma = require("../../../config/prisma");
const { buildOrderBy, buildMapsUrl } = require("./helpers");


const filterHospitals = async ({
  district,
  type,
  emergencyAvailable,
  is24Hours,
  page,
  limit,
  sort,
}) => {
  const skip = (page - 1) * limit;
  const orderBy = buildOrderBy(sort);

  const where = {};

  if (district) {
    where.district = { contains: district, mode: "insensitive" };
  }

  if (type) {
    where.type = type;
  }

  if (emergencyAvailable !== undefined) {
    where.emergencyAvailable = emergencyAvailable;
  }

  if (is24Hours === true) {
    where.openingTime = null;
    where.closingTime = null;
  } else if (is24Hours === false) {
    where.OR = [
      { openingTime: { not: null } },
      { closingTime: { not: null } },
    ];
  }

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

module.exports = { filterHospitals };
