"use strict";

const { getAllMedicines } = require("../services/getAllMedicines.service");
const { getMedicineById } = require("../services/getMedicineById.service");
const { searchMedicine } = require("../services/searchMedicine.service");
const { searchDisease } = require("../services/searchDisease.service");
const { filterMedicine } = require("../services/filterMedicine.service");
const { formatZodErrors } = require("../../doctors/services/helpers"); // Reusing error formatter

const {
  paginationSchema,
  searchMedicineSchema,
  diseaseSearchSchema,
  filterMedicineSchema,
} = require("../validators/medicine.validator");

// ---------------------------------------------------------------------------
// GET /api/medicines
// ---------------------------------------------------------------------------
const getAllMedicinesController = async (req, res) => {
  try {
    const result = paginationSchema.safeParse(req.query);
    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: formatZodErrors(result.error),
      });
    }

    const data = await getAllMedicines(result.data);

    return res.status(200).json({
      success: true,
      message: "Medicines retrieved successfully",
      data: data.medicines,
      pagination: {
        total: data.total,
        page: data.page,
        limit: data.limit,
        totalPages: data.totalPages,
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// ---------------------------------------------------------------------------
// GET /api/medicines/search
// ---------------------------------------------------------------------------
const searchMedicineController = async (req, res) => {
  try {
    const result = searchMedicineSchema.safeParse(req.query);
    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: formatZodErrors(result.error),
      });
    }

    const data = await searchMedicine(result.data);

    return res.status(200).json({
      success: true,
      message: `Search results for "${result.data.query}"`,
      data: data.medicines,
      pagination: {
        total: data.total,
        page: data.page,
        limit: data.limit,
        totalPages: data.totalPages,
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// ---------------------------------------------------------------------------
// GET /api/medicines/disease
// ---------------------------------------------------------------------------
const searchDiseaseController = async (req, res) => {
  try {
    const result = diseaseSearchSchema.safeParse(req.query);
    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: formatZodErrors(result.error),
      });
    }

    const data = await searchDisease(result.data);

    return res.status(200).json({
      success: true,
      message: `Medicines for disease: "${result.data.query}"`,
      data: {
        disease: data.diseaseSearched,
        medicines: data.medicines
      },
      pagination: {
        total: data.total,
        page: data.page,
        limit: data.limit,
        totalPages: data.totalPages,
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// ---------------------------------------------------------------------------
// GET /api/medicines/filter
// ---------------------------------------------------------------------------
const filterMedicinesController = async (req, res) => {
  try {
    const result = filterMedicineSchema.safeParse(req.query);
    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: formatZodErrors(result.error),
      });
    }

    const data = await filterMedicine(result.data);

    return res.status(200).json({
      success: true,
      message: "Medicines filtered successfully",
      data: data.medicines,
      pagination: {
        total: data.total,
        page: data.page,
        limit: data.limit,
        totalPages: data.totalPages,
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// ---------------------------------------------------------------------------
// GET /api/medicines/:id
// ---------------------------------------------------------------------------
const getMedicineByIdController = async (req, res) => {
  try {
    const data = await getMedicineById(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Medicine details retrieved successfully",
      data,
    });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};

module.exports = {
  getAllMedicinesController,
  searchMedicineController,
  searchDiseaseController,
  filterMedicinesController,
  getMedicineByIdController,
};
