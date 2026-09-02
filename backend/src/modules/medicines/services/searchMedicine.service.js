"use strict";

const prisma = require("../../../config/prisma");
const { buildOrderBy, lightweightMedicineSelect } = require("./helpers");


const searchMedicine = async ({ query, page, limit, sort }) => {
  const skip = (page - 1) * limit;
  const orderBy = buildOrderBy(sort);

  const where = {
    OR: [
      { name: { contains: query, mode: "insensitive" } },
      { genericName: { contains: query, mode: "insensitive" } },
      { brandNames: { hasSome: [query] } }, // PostgreSQL array matching
      { diseases: { hasSome: [query] } },
    ],
  };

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

module.exports = { searchMedicine };
