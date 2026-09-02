"use strict";

const prisma = require("../../../config/prisma");

const filterArticles = async ({ category, page = 1, limit = 10 } = {}) => {
  const skip = (page - 1) * limit;

  const where = { category };

  const [total, articles] = await Promise.all([
    prisma.healthArticle.count({ where }),
    prisma.healthArticle.findMany({ where, skip, take: limit, orderBy: { createdAt: 'desc' } }),
  ]);

  return { articles, pagination: { total, page, limit, pages: Math.ceil(total / limit) } };
};

module.exports = { filterArticles };
