"use strict";

const { z } = require("zod");

const SCHEME_CATEGORIES = ["HEALTH", "INSURANCE", "MATERNITY", "CHILDCARE", "SENIOR_CITIZEN", "DISABILITY", "MENTAL_HEALTH", "OTHER"];
const paginationSchema = z.object({
  page: z.coerce.number().int("page must be an integer").min(1, "page must be at least 1").default(1),
  limit: z.coerce.number().int("limit must be an integer").min(1, "limit must be at least 1").max(100, "limit must not exceed 100").default(10),
  sort: z.enum(["name_asc", "newest", "oldest"]).default("name_asc"),
});
const searchSchema = paginationSchema.extend({ query: z.string({ required_error: "query is required" }).trim().min(1, "query must not be empty") });
const filterSchema = paginationSchema.extend({ category: z.enum(SCHEME_CATEGORIES).optional(), state: z.string().trim().min(1).optional() });

module.exports = { paginationSchema, searchSchema, filterSchema, SCHEME_CATEGORIES };
