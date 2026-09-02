"use strict";

const { z } = require("zod");

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const SORT_VALUES = ["newest", "oldest", "az"];

// ---------------------------------------------------------------------------
// Shared: Pagination & Sorting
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
// ---------------------------------------------------------------------------

const searchQuerySchema = paginationSchema.extend({
  query: z
    .string({ required_error: "query is required" })
    .trim()
    .min(1, "query must not be empty"),
});

// ---------------------------------------------------------------------------
// Filter Query Schema
// ---------------------------------------------------------------------------

const filterQuerySchema = paginationSchema.extend({
  hospitalId: z.string().trim().optional(),
  
  specialization: z.string().trim().optional(),
  
  availability: z
    .enum(["true", "false"], {
      errorMap: () => ({ message: "availability must be true or false" }),
    })
    .transform((val) => val === "true")
    .optional(),
    
  experience: z.coerce
    .number()
    .min(0, "experience must be at least 0")
    .optional(),
});

module.exports = {
  paginationSchema,
  searchQuerySchema,
  filterQuerySchema,
};
