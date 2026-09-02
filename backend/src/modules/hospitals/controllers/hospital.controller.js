"use strict";

const { z } = require("zod");
const { getAllHospitals } = require("../services/getAllHospitals.service");
const { getHospitalById } = require("../services/getHospitalById.service");
const { searchHospitals } = require("../services/searchHospital.service");
const { filterHospitals } = require("../services/filterHospital.service");
const { getNearbyHospitals } = require("../services/nearbyHospital.service");
const {
  paginationSchema,
  searchQuerySchema,
  filterQuerySchema,
  nearbyQuerySchema,
} = require("../validators/hospital.validator");
const { formatZodErrors } = require("../services/helpers");

// ---------------------------------------------------------------------------
// GET /api/hospitals
// Returns paginated list of all hospitals
// ---------------------------------------------------------------------------

const getAllHospitalsController = async (req, res) => {
  try {
    const result = paginationSchema.safeParse(req.query);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: formatZodErrors(result.error),
      });
    }

    const { page, limit, sort } = result.data;
    const { hospitals, total, totalPages } = await getAllHospitals({ page, limit, sort });

    return res.status(200).json({
      success: true,
      message: "Hospitals retrieved successfully",
      data: hospitals,
      pagination: {
        total,
        page,
        limit,
        totalPages,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// ---------------------------------------------------------------------------
// GET /api/hospitals/:id
// Returns full details of a single hospital
// ---------------------------------------------------------------------------

const getHospitalByIdController = async (req, res) => {
  try {
    const { id } = req.params;

    const hospital = await getHospitalById(id);

    return res.status(200).json({
      success: true,
      message: "Hospital retrieved successfully",
      data: hospital,
    });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};

// ---------------------------------------------------------------------------
// GET /api/hospitals/search?query=gokulam
// Searches hospitals by name, district, address, or pincode
// ---------------------------------------------------------------------------

const searchHospitalsController = async (req, res) => {
  try {
    const result = searchQuerySchema.safeParse(req.query);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: formatZodErrors(result.error),
      });
    }

    const { query, page, limit, sort } = result.data;
    const { hospitals, total, totalPages } = await searchHospitals({ query, page, limit, sort });

    return res.status(200).json({
      success: true,
      message: `Search results for "${query}"`,
      data: hospitals,
      pagination: {
        total,
        page,
        limit,
        totalPages,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// ---------------------------------------------------------------------------
// GET /api/hospitals/filter?district=Salem&type=PRIVATE
// Filters hospitals by district, type, emergency, and 24-hour availability
// ---------------------------------------------------------------------------

const filterHospitalsController = async (req, res) => {
  try {
    const result = filterQuerySchema.safeParse(req.query);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: formatZodErrors(result.error),
      });
    }

    const { district, type, emergencyAvailable, is24Hours, page, limit, sort } = result.data;

    const { hospitals, total, totalPages } = await filterHospitals({
      district,
      type,
      emergencyAvailable,
      is24Hours,
      page,
      limit,
      sort,
    });

    return res.status(200).json({
      success: true,
      message: "Hospitals filtered successfully",
      data: hospitals,
      pagination: {
        total,
        page,
        limit,
        totalPages,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// ---------------------------------------------------------------------------
// GET /api/hospitals/nearby?latitude=11.6&longitude=78.1&radius=20
// Returns hospitals within radius using Haversine formula
// ---------------------------------------------------------------------------

const getNearbyHospitalsController = async (req, res) => {
  try {
    const result = nearbyQuerySchema.safeParse(req.query);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: formatZodErrors(result.error),
      });
    }

    const { latitude, longitude, radius } = result.data;
    const hospitals = await getNearbyHospitals({ latitude, longitude, radius });

    return res.status(200).json({
      success: true,
      message: `Found ${hospitals.length} hospital(s) within ${radius} km`,
      data: hospitals,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = {
  getAllHospitalsController,
  getHospitalByIdController,
  searchHospitalsController,
  filterHospitalsController,
  getNearbyHospitalsController,
};
