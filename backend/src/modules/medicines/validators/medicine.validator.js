"use strict";

const { z } = require("zod");

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const SORT_VALUES = ["newest", "oldest", "az"];

const MEDICINE_CATEGORIES = [
  "ANTIBIOTIC",
  "ANALGESIC",
  "ANTIPYRETIC",
  "ANTIHISTAMINE",
  "ANTIDIABETIC",
  "ANTIHYPERTENSIVE",
  "ANTIFUNGAL",
  "ANTIVIRAL",
  "ANTACID",
  "VITAMIN",
  "RESPIRATORY",
  "DERMATOLOGY",
  "CARDIOLOGY",
  "NEUROLOGY",
  "GASTROENTEROLOGY",
  "OTHER"
];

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
    .default("az"),
});

// ---------------------------------------------------------------------------
// Search Medicine Schema
// ---------------------------------------------------------------------------

const searchMedicineSchema = paginationSchema.extend({
  query: z
    .string({ required_error: "query is required" })
    .trim()
    .min(1, "query must not be empty"),
});

// ---------------------------------------------------------------------------
// Disease Search Schema
// ---------------------------------------------------------------------------

const diseaseSearchSchema = paginationSchema.extend({
  query: z
    .string({ required_error: "disease query is required" })
    .trim()
    .min(1, "query must not be empty"),
});

// ---------------------------------------------------------------------------
// Filter Medicine Schema
// ---------------------------------------------------------------------------

const filterMedicineSchema = paginationSchema.extend({
  category: z
    .enum(MEDICINE_CATEGORIES, {
      errorMap: () => ({
        message: `category must be one of: ${MEDICINE_CATEGORIES.join(", ")}`,
      }),
    })
    .optional(),
    
  prescriptionRequired: z
    .enum(["true", "false"], {
      errorMap: () => ({ message: "prescriptionRequired must be true or false" }),
    })
    .transform((val) => val === "true")
    .optional(),
    
  manufacturer: z.string().trim().optional(),
  
  beforeFood: z
    .enum(["true", "false"])
    .transform((val) => val === "true")
    .optional(),
    
  afterFood: z
    .enum(["true", "false"])
    .transform((val) => val === "true")
    .optional(),
});

module.exports = {
  paginationSchema,
  searchMedicineSchema,
  diseaseSearchSchema,
  filterMedicineSchema,
  MEDICINE_CATEGORIES
};
