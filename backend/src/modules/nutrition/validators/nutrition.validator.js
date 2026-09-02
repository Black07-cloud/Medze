"use strict";
const { z } = require("zod");
const FOOD_CATEGORIES = ["FRUITS", "VEGETABLES", "GRAINS", "PROTEIN", "DAIRY", "BEVERAGES", "NUTS", "SEAFOOD", "FAST_FOOD", "DESSERT", "OTHER"];
const paginationSchema = z.object({ page: z.coerce.number().int().min(1).default(1), limit: z.coerce.number().int().min(1).max(100).default(10) });
const foodListSchema = paginationSchema.extend({ sort: z.enum(["name_asc", "calories_low", "calories_high"]).default("name_asc") });
const searchSchema = paginationSchema.extend({ query: z.string({ required_error: "query is required" }).trim().min(1, "query must not be empty") });
const foodFilterSchema = foodListSchema.extend({ category: z.enum(FOOD_CATEGORIES).optional(), minCalories: z.coerce.number().min(0).optional(), maxCalories: z.coerce.number().min(0).optional(), recommendedFor: z.string().trim().min(1).optional() }).refine((data) => data.minCalories === undefined || data.maxCalories === undefined || data.minCalories <= data.maxCalories, { message: "minCalories cannot be greater than maxCalories", path: ["minCalories"] });
const dietPlanFilterSchema = paginationSchema.extend({ goal: z.string().trim().min(1).optional() });
module.exports = { paginationSchema, foodListSchema, searchSchema, foodFilterSchema, dietPlanFilterSchema, FOOD_CATEGORIES };
