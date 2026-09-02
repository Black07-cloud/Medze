"use strict";

const prisma = require("../../../config/prisma");


const searchDisease = async ({ query, page, limit }) => {
  const skip = (page - 1) * limit;

  const where = {
    OR: [
      { diseases: { hasSome: [query] } },
      { diseases: { hasSome: [query.charAt(0).toUpperCase() + query.slice(1).toLowerCase()] } },
      { diseases: { hasSome: [query.toLowerCase()] } },
      { diseases: { hasSome: [query.toUpperCase()] } },
    ]
  };

  const [medicines, total] = await Promise.all([
    prisma.medicine.findMany({
      where,
      skip,
      take: limit,
      select: {
        id: true,
        name: true,
        category: true,
        image: true,
      },
    }),
    prisma.medicine.count({ where }),
  ]);

  return {
    diseaseSearched: query,
    medicines,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
};

module.exports = { searchDisease };
