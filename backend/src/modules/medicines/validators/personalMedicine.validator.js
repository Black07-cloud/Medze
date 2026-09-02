"use strict";

const { z } = require("zod");

const dateString = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format")
  .refine((value) => !Number.isNaN(Date.parse(`${value}T00:00:00Z`)), "Date is invalid");
const idSchema = z.object({ id: z.string().trim().min(1, "id is required") });

const medicineFields = z.object({
  medicineId: z.string().trim().min(1, "medicineId is required"),
  dosage: z.string().trim().min(1, "dosage is required").max(120),
  frequency: z.string().trim().min(1, "frequency is required").max(120),
  instructions: z.string().trim().max(500).optional(),
  startDate: dateString,
  endDate: dateString.optional(),
});
const createMyMedicineSchema = medicineFields.refine((data) => !data.endDate || data.endDate >= data.startDate, { message: "endDate cannot be before startDate", path: ["endDate"] });
const updateMyMedicineSchema = medicineFields.partial().extend({ isActive: z.boolean().optional() }).refine((data) => Object.keys(data).length > 0, { message: "At least one field is required" });
const reminderSchema = z.object({
  time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "time must be in 24-hour HH:mm format"),
  daysOfWeek: z.array(z.number().int().min(0).max(6)).min(1, "Select at least one day").max(7).refine((days) => new Set(days).size === days.length, "daysOfWeek cannot contain duplicates"),
  isEnabled: z.boolean().optional(),
});
const updateReminderSchema = reminderSchema.partial().refine((data) => Object.keys(data).length > 0, { message: "At least one field is required" });
const historySchema = z.object({
  reminderId: z.string().trim().min(1, "reminderId is required"),
  scheduledDate: dateString,
  status: z.enum(["TAKEN", "SKIPPED"]),
});
const dateQuerySchema = z.object({ date: dateString.optional() });
const historyQuerySchema = dateQuerySchema.extend({ status: z.enum(["TAKEN", "SKIPPED"]).optional() });

module.exports = { idSchema, createMyMedicineSchema, updateMyMedicineSchema, reminderSchema, updateReminderSchema, historySchema, dateQuerySchema, historyQuerySchema };
