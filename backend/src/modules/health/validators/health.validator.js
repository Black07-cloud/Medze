"use strict";

const { z } = require("zod");

const vitalFields = z.object({
  heightCm: z.number().min(50, "heightCm must be between 50 and 250 cm").max(250, "heightCm must be between 50 and 250 cm").optional(),
  weightKg: z.number().min(1, "weightKg must be between 1 and 500 kg").max(500, "weightKg must be between 1 and 500 kg").optional(),
  bloodPressure: z.string().trim().regex(/^\d{2,3}\/\d{2,3}$/, "bloodPressure must use the format 120/80").optional(),
  bloodSugar: z.number().min(0, "bloodSugar must be between 0 and 1000").max(1000, "bloodSugar must be between 0 and 1000").optional(),
  heartRate: z.number().int().min(20, "heartRate must be between 20 and 250").max(250, "heartRate must be between 20 and 250").optional(),
  oxygenLevel: z.number().int().min(50, "oxygenLevel must be between 50 and 100").max(100, "oxygenLevel must be between 50 and 100").optional(),
  temperature: z.number().min(30, "temperature must be between 30 and 45").max(45, "temperature must be between 30 and 45").optional(),
  recordedAt: z.coerce.date().optional(),
});

const hasVitalValue = (data) => ["heightCm", "weightKg", "bloodPressure", "bloodSugar", "heartRate", "oxygenLevel", "temperature"].some((field) => data[field] !== undefined);
const vitalSchema = vitalFields.refine(hasVitalValue, { message: "At least one vital measurement is required" });
const updateVitalSchema = vitalFields.refine((data) => Object.keys(data).length > 0, { message: "At least one field is required" });
const idSchema = z.object({ id: z.string().trim().min(1, "id is required") });
const paginationSchema = z.object({ page: z.coerce.number().int().min(1).default(1), limit: z.coerce.number().int().min(1).max(100).default(10), sort: z.enum(["newest", "oldest"]).default("newest") });
const waterGoalSchema = z.object({ dailyGoalMl: z.number().int().min(100, "dailyGoalMl must be between 100 and 10000 ml").max(10000, "dailyGoalMl must be between 100 and 10000 ml") });
const waterLogSchema = z.object({ amountMl: z.number().int().min(50, "amountMl must be between 50 and 5000 ml").max(5000, "amountMl must be between 50 and 5000 ml") });
const dateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "date must use YYYY-MM-DD format").refine((value) => !Number.isNaN(Date.parse(`${value}T00:00:00Z`)), "date is invalid");
const waterHistoryQuerySchema = z.object({ page: z.coerce.number().int().min(1).default(1), limit: z.coerce.number().int().min(1).max(100).default(10), date: dateSchema.optional() });

module.exports = { vitalSchema, updateVitalSchema, idSchema, paginationSchema, waterGoalSchema, waterLogSchema, waterHistoryQuerySchema };
