"use strict";

const prisma = require("../../../config/prisma");
const { buildOrderBy, lightweightMedicineSelect } = require("./helpers");


const getAllMedicines = async ({ page, limit, sort }) => {
  const skip = (page - 1) * limit;
  const orderBy = buildOrderBy(sort);

  const [medicines, total] = await Promise.all([
    prisma.medicine.findMany({
      skip,
      take: limit,
      orderBy,
      select: lightweightMedicineSelect,
    }),
    prisma.medicine.count(),
  ]);

  return {
    medicines,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
};

module.exports = { getAllMedicines };
