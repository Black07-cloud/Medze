"use strict";

const prisma = require("../../../config/prisma");
const { buildOrderBy, lightweightMedicineSelect } = require("./helpers");

/**
 * Filters medicines by category, prescriptionRequired, manufacturer, beforeFood, afterFood.
 *
 * @param {object} params
 * @returns {Promise<object>}
 */
const filterMedicine = async ({
  category,
  prescriptionRequired,
  manufacturer,
  beforeFood,
  afterFood,
  page,
  limit,
  sort,
}) => {
  const skip = (page - 1) * limit;
  const orderBy = buildOrderBy(sort);

  const where = {};

  if (category) {
    where.category = category;
  }

  if (prescriptionRequired !== undefined) {
    where.prescriptionRequired = prescriptionRequired;
  }

  if (manufacturer) {
    where.manufacturer = { contains: manufacturer, mode: "insensitive" };
  }

  if (beforeFood) {
    where.beforeAfterFood = { contains: "before", mode: "insensitive" };
  }
  
  if (afterFood) {
    where.beforeAfterFood = { contains: "after", mode: "insensitive" };
  }

  const [medicines, total] = await Promise.all([
    prisma.medicine.findMany({
      where,
      skip,
      take: limit,
      orderBy,
      select: lightweightMedicineSelect,
    }),
    prisma.medicine.count({ where }),
  ]);

  return {
    medicines,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
};

module.exports = { filterMedicine };
