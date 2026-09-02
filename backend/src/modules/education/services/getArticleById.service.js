"use strict";

const prisma = require("../../../config/prisma");

const getArticleById = async (id) => {
  const article = await prisma.healthArticle.findUnique({ where: { id } });
  if (!article) {
    const err = new Error('Article not found');
    err.statusCode = 404;
    throw err;
  }
  return article;
};

module.exports = { getArticleById };
