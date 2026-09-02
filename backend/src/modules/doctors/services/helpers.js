"use strict";

/**
 * Builds a Prisma `orderBy` clause based on sort mode.
 *
 * @param {string} sort - "newest" | "oldest" | "az"
 * @returns {object} Prisma orderBy object
 */
const buildOrderBy = (sort) => {
  switch (sort) {
    case "oldest":
      return { createdAt: "asc" };
    case "az":
      return { fullName: "asc" };
    case "newest":
    default:
      return { createdAt: "desc" };
  }
};

/**
 * Formats Zod validation errors into a structured array.
 * Uses `.issues` which is the canonical Zod v4 property.
 *
 * @param {import("zod").ZodError} zodError
 * @returns {Array<{ field: string, message: string }>}
 */
const formatZodErrors = (zodError) => {
  const issues = zodError.issues ?? zodError.errors ?? [];
  return issues.map((issue) => ({
    field: issue.path.join(".") || "unknown",
    message: issue.message,
  }));
};

/**
 * Common hospital include payload for Prisma.
 * Used across doctor services to eagerly load hospital details.
 */
const hospitalInclude = {
  id: true,
  name: true,
  website: true,
  latitude: true,
  longitude: true,
};

module.exports = {
  buildOrderBy,
  formatZodErrors,
  hospitalInclude,
};
