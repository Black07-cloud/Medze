"use strict";

const { getAllDoctors } = require("../services/getAllDoctors.service");
const { getDoctorById } = require("../services/getDoctorById.service");
const { searchDoctors } = require("../services/searchDoctor.service");
const { filterDoctors } = require("../services/filterDoctor.service");
const { formatZodErrors } = require("../services/helpers");
const {
  paginationSchema,
  searchQuerySchema,
  filterQuerySchema,
} = require("../validators/doctor.validator");

// ---------------------------------------------------------------------------
// GET /api/doctors
// ---------------------------------------------------------------------------

const getAllDoctorsController = async (req, res) => {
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
    const { doctors, total, totalPages } = await getAllDoctors({ page, limit, sort });

    return res.status(200).json({
      success: true,
      message: "Doctors retrieved successfully",
      data: doctors,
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
// GET /api/doctors/:id
// ---------------------------------------------------------------------------

const getDoctorByIdController = async (req, res) => {
  try {
    const { id } = req.params;
    const doctor = await getDoctorById(id);

    return res.status(200).json({
      success: true,
      message: "Doctor retrieved successfully",
      data: doctor,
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
// GET /api/doctors/search
// ---------------------------------------------------------------------------

const searchDoctorsController = async (req, res) => {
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
    const { doctors, total, totalPages } = await searchDoctors({ query, page, limit, sort });

    return res.status(200).json({
      success: true,
      message: `Search results for "${query}"`,
      data: doctors,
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
// GET /api/doctors/filter
// ---------------------------------------------------------------------------

const filterDoctorsController = async (req, res) => {
  try {
    const result = filterQuerySchema.safeParse(req.query);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: formatZodErrors(result.error),
      });
    }

    const { hospitalId, specialization, availability, experience, page, limit, sort } = result.data;

    const { doctors, total, totalPages } = await filterDoctors({
      hospitalId,
      specialization,
      availability,
      experience,
      page,
      limit,
      sort,
    });

    return res.status(200).json({
      success: true,
      message: "Doctors filtered successfully",
      data: doctors,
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

module.exports = {
  getAllDoctorsController,
  getDoctorByIdController,
  searchDoctorsController,
  filterDoctorsController,
};
