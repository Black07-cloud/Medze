"use strict";

const { z } = require("zod");

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const SORT_VALUES = ["newest", "oldest", "az"];

const HOSPITAL_TYPES = [
  "GOVERNMENT",
  "PRIVATE",
  "PHC",
  "CLINIC",
  "MEDICAL_COLLEGE",
];

// ---------------------------------------------------------------------------
// Shared: Pagination & Sorting
// Applied to getAllHospitals, searchHospitals, filterHospitals
// ---------------------------------------------------------------------------

const paginationSchema = z.object({
  page: z.coerce
    .number({ invalid_type_error: "page must be a number" })
    .int("page must be an integer")
    .min(1, "page must be at least 1")
    .default(1),

  limit: z.coerce
    .number({ invalid_type_error: "limit must be a number" })
    .int("limit must be an integer")
    .min(1, "limit must be at least 1")
    .max(100, "limit must not exceed 100")
    .default(10),

  sort: z
    .enum(SORT_VALUES, {
      errorMap: () => ({
        message: `sort must be one of: ${SORT_VALUES.join(", ")}`,
      }),
    })
    .default("newest"),
});

// ---------------------------------------------------------------------------
// Search Query Schema
// GET /api/hospitals/search?query=gokulam&page=1&limit=10&sort=az
// ---------------------------------------------------------------------------

const searchQuerySchema = paginationSchema.extend({
  query: z
    .string({ required_error: "query is required" })
    .trim()
    .min(1, "query must not be empty"),
});

// ---------------------------------------------------------------------------
// Filter Query Schema
// GET /api/hospitals/filter?district=Salem&type=PRIVATE&emergencyAvailable=true
// ---------------------------------------------------------------------------

const filterQuerySchema = paginationSchema.extend({
  district: z.string().trim().optional(),

  type: z
    .enum(HOSPITAL_TYPES, {
      errorMap: () => ({
        message: `type must be one of: ${HOSPITAL_TYPES.join(", ")}`,
      }),
    })
    .optional(),

  emergencyAvailable: z
    .enum(["true", "false"], {
      errorMap: () => ({ message: "emergencyAvailable must be true or false" }),
    })
    .transform((val) => val === "true")
    .optional(),

  is24Hours: z
    .enum(["true", "false"], {
      errorMap: () => ({ message: "is24Hours must be true or false" }),
    })
    .transform((val) => val === "true")
    .optional(),
});

// ---------------------------------------------------------------------------
// Nearby Query Schema
// GET /api/hospitals/nearby?latitude=11.6&longitude=78.1&radius=20
// ---------------------------------------------------------------------------

const nearbyQuerySchema = z.object({
  latitude: z.coerce
    .number({ required_error: "latitude is required", invalid_type_error: "latitude must be a number" })
    .min(-90, "latitude must be between -90 and 90")
    .max(90, "latitude must be between -90 and 90"),

  longitude: z.coerce
    .number({ required_error: "longitude is required", invalid_type_error: "longitude must be a number" })
    .min(-180, "longitude must be between -180 and 180")
    .max(180, "longitude must be between -180 and 180"),

  radius: z.coerce
    .number({ invalid_type_error: "radius must be a number" })
    .positive("radius must be a positive number")
    .max(500, "radius must not exceed 500 km")
    .default(10),
});

module.exports = {
  paginationSchema,
  searchQuerySchema,
  filterQuerySchema,
  nearbyQuerySchema,
};
