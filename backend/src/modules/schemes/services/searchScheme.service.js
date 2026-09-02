"use strict";
const prisma = require("../../../config/prisma");
const { paginate } = require("./helpers");
const { SCHEME_CATEGORIES } = require("../validators/scheme.validator");
const searchScheme = ({ query, ...params }) => {
  const category = query.toUpperCase();
  const matchesCategory = SCHEME_CATEGORIES.includes(category);
  return paginate({
    isActive: true,
    OR: [
      { name: { contains: query, mode: "insensitive" } },
      { description: { contains: query, mode: "insensitive" } },
      { state: { contains: query, mode: "insensitive" } },
      ...(matchesCategory ? [{ category }] : []),
    ],
  }, params, prisma);
};
module.exports = { searchScheme };
