"use strict";

const express = require("express");
const router = express.Router();

const {
  getCategoriesController,
  listArticlesController,
  getArticleByIdController,
  searchArticlesController,
  filterArticlesController,
} = require("../controllers/education.controller");

router.get("/categories", getCategoriesController);
router.get("/", listArticlesController);
router.get("/search", searchArticlesController);
router.get("/filter", filterArticlesController);
router.get("/:id", getArticleByIdController);

module.exports = router;
