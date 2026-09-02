"use strict";

const schemeListSelect = { id: true, name: true, category: true, description: true, website: true, state: true, image: true };
const buildOrderBy = (sort) => sort === "newest" ? { createdAt: "desc" } : sort === "oldest" ? { createdAt: "asc" } : { name: "asc" };
const paginate = async (where, { page, limit, sort }, prisma) => {
  const [schemes, total] = await Promise.all([
    prisma.governmentScheme.findMany({ where, skip: (page - 1) * limit, take: limit, orderBy: buildOrderBy(sort), select: schemeListSelect }),
    prisma.governmentScheme.count({ where }),
  ]);
  return { schemes, total, page, limit, totalPages: Math.ceil(total / limit) };
};

module.exports = { paginate };
