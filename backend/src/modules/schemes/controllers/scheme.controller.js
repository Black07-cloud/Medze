"use strict";

const { getAllSchemes } = require("../services/getAllSchemes.service");
const { getSchemeById } = require("../services/getSchemeById.service");
const { searchScheme } = require("../services/searchScheme.service");
const { filterScheme } = require("../services/filterScheme.service");
const {
  paginationSchema,
  searchSchema,
  filterSchema,
} = require("../validators/scheme.validator");
const { formatZodErrors } = require("../../doctors/services/helpers");

const validate = (schema, value, res) => {
  const result = schema.safeParse(value);
  if (result.success) return result.data;
  res
    .status(400)
    .json({
      success: false,
      message: "Validation failed",
      errors: formatZodErrors(result.error),
    });
  return null;
};
const sendError = (res, error) =>
  res
    .status(error.statusCode || 500)
    .json({
      success: false,
      message: error.message || "Internal server error",
    });
const response = (message, fn, schema) => async (req, res) => {
  try {
    const params = validate(schema, req.query, res);
    if (!params) return;
    const result = await fn(params);
    res.json({
      success: true,
      message,
      data: result.schemes,
      pagination: {
        total: result.total,
        page: result.page,
        limit: result.limit,
        totalPages: result.totalPages,
      },
    });
  } catch (error) {
    sendError(res, error);
  }
};

const getAllSchemesController = response(
  "Government schemes retrieved successfully",
  getAllSchemes,
  paginationSchema,
);
const searchSchemeController = response(
  "Government scheme search completed successfully",
  searchScheme,
  searchSchema,
);
const filterSchemeController = response(
  "Government schemes filtered successfully",
  filterScheme,
  filterSchema,
);
const getSchemeByIdController = async (req, res) => {
  try {
    const scheme = await getSchemeById(req.params.id);
    res.json({
      success: true,
      message: "Government scheme retrieved successfully",
      data: scheme,
    });
  } catch (error) {
    sendError(res, error);
  }
};

module.exports = {
  getAllSchemesController,
  searchSchemeController,
  filterSchemeController,
  getSchemeByIdController,
};
