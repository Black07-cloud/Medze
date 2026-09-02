"use strict";

const prisma = require("../../../config/prisma");

const getArticles = async ({ page = 1, limit = 10, sort = 'newest' } = {}) => {
  const skip = (page - 1) * limit;
  const orderBy = sort === 'oldest' ? { createdAt: 'asc' } : sort === 'az' ? { title: 'asc' } : { createdAt: 'desc' };

  const [total, articles] = await Promise.all([
    prisma.healthArticle.count(),
    prisma.healthArticle.findMany({ skip, take: limit, orderBy }),
  ]);

  return { articles, pagination: { total, page, limit, pages: Math.ceil(total / limit) } };
};

module.exports = { getArticles };
