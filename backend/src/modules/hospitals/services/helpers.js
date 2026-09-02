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
      return { name: "asc" };
    case "newest":
    default:
      return { createdAt: "desc" };
  }
};

/**
 * Generates a Google Maps URL from latitude and longitude.
 * Returns null if coordinates are missing.
 *
 * @param {number|null} latitude
 * @param {number|null} longitude
 * @returns {string|null}
 */
const buildMapsUrl = (latitude, longitude) => {
  if (latitude == null || longitude == null) return null;
  return `https://maps.google.com/?q=${latitude},${longitude}`;
};

/**
 * Haversine formula — calculates the great-circle distance
 * between two coordinates on Earth (in kilometres).
 *
 * @param {number} lat1 - Origin latitude
 * @param {number} lon1 - Origin longitude
 * @param {number} lat2 - Target latitude
 * @param {number} lon2 - Target longitude
 * @returns {number} Distance in kilometres (2 decimal places)
 */
const haversineDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth radius in km
  const toRad = (deg) => (deg * Math.PI) / 180;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return Math.round(distance * 100) / 100;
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

module.exports = {
  buildOrderBy,
  buildMapsUrl,
  haversineDistance,
  formatZodErrors,
};
