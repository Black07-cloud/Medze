"use strict";

const { z } = require("zod");

const positiveInt = (defaultValue) =>
  z.preprocess(
    (value) => {
      if (value === undefined || value === "") {
        return defaultValue;
      }

      return Number(value);
    },
    z.number().int().positive()
  );

const paginationSchema = z.object({
  page: positiveInt(1),
  limit: positiveInt(10),
  sort: z.string().optional(),
});

const searchSchema = z.object({
  query: z
    .string({
      required_error: "query is required",
    })
    .trim()
    .min(1),

  page: positiveInt(1),
  limit: positiveInt(10),
});

const filterSchema = z.object({
  category: z
    .string({
      required_error: "category is required",
    })
    .trim()
    .min(1),

  page: positiveInt(1),
  limit: positiveInt(10),
});

const idParamSchema = z.object({
  id: z
    .string({
      required_error: "id is required",
    })
    .trim()
    .min(1),
});

module.exports = {
  paginationSchema,
  searchSchema,
  filterSchema,
  idParamSchema,
};