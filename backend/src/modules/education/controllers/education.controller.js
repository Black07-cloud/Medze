"use strict";

const { getCategories } = require("../services/getCategories.service");
const { getArticles } = require("../services/getArticles.service");
const { getArticleById } = require("../services/getArticleById.service");
const { searchArticles } = require("../services/searchArticles.service");
const { filterArticles } = require("../services/filterArticles.service");

const {
  paginationSchema,
  searchSchema,
  filterSchema,
  idParamSchema,
} = require("../validators/education.validator");
const { formatZodErrors } = require("../../doctors/services/helpers");

const getCategoriesController = async (req, res) => {
  try {
    const cats = await getCategories();
    return res.json({
      success: true,
      message: "Categories retrieved successfully",
      data: cats,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};

const listArticlesController = async (req, res) => {
  try {
    const query = paginationSchema.safeParse(req.query);
    if (!query.success)
      return res
        .status(400)
        .json({
          success: false,
          message: "Validation failed",
          errors: formatZodErrors(query.error),
        });

    const result = await getArticles(query.data);
    return res.json({
      success: true,
      message: "Health education retrieved successfully",
      data: result.articles,
      pagination: result.pagination,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};

const getArticleByIdController = async (req, res) => {
  try {
    const params = idParamSchema.safeParse(req.params);
    if (!params.success)
      return res
        .status(400)
        .json({
          success: false,
          message: "Validation failed",
          errors: formatZodErrors(params.error),
        });

    const article = await getArticleById(params.data.id);
    return res.json({
      success: true,
      message: "Article retrieved successfully",
      data: article,
    });
  } catch (error) {
    const status = error.statusCode || 500;
    return res
      .status(status)
      .json({
        success: false,
        message: error.message || "Internal server error",
      });
  }
};

const searchArticlesController = async (req, res) => {
  try {
    const query = searchSchema.safeParse(req.query);
    if (!query.success)
      return res
        .status(400)
        .json({
          success: false,
          message: "Validation failed",
          errors: formatZodErrors(query.error),
        });

    const result = await searchArticles(query.data);
    return res.json({
      success: true,
      message: "Search results retrieved successfully",
      data: result.articles,
      pagination: result.pagination,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};

const filterArticlesController = async (req, res) => {
  try {
    const query = filterSchema.safeParse(req.query);

    if (!query.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: formatZodErrors(query.error),
      });
    }

    console.log("FILTER QUERY:", query.data);

    const result = await filterArticles(query.data);

    return res.json({
      success: true,
      message: "Articles filtered successfully",
      data: result.articles,
      pagination: result.pagination,
    });
  } catch (error) {
    console.error("FILTER ARTICLES ERROR:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};
module.exports = {
  getCategoriesController,
  listArticlesController,
  getArticleByIdController,
  searchArticlesController,
  filterArticlesController,
};
