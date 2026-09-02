"use strict";

const { z } = require("zod");

const contactSchema = z.object({
  name: z.string({ required_error: "name is required" }).min(1).max(100),
  relationship: z.string().max(50).optional(),
  phoneNumber: z.string({ required_error: "phoneNumber is required" }).min(6).max(20),
  email: z.string().email().optional(),
  isPrimary: z.boolean().optional(),
});

const idParamSchema = z.object({ id: z.string({ required_error: "id is required" }).trim() });

const sosSchema = z.object({
  latitude: z.number({ required_error: "latitude is required" }).min(-90).max(90),
  longitude: z.number({ required_error: "longitude is required" }).min(-180).max(180),
  address: z.string().optional(),
  message: z.string().max(500).optional(),
});

const historyQuerySchema = z.object({
  page: z.preprocess((v) => Number(v), z.number().int().positive().optional()),
  limit: z.preprocess((v) => Number(v), z.number().int().positive().optional()),
  sort: z.string().optional(),
});

module.exports = {
  contactSchema,
  idParamSchema,
  sosSchema,
  historyQuerySchema,
};
