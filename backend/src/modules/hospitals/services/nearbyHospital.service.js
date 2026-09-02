"use strict";

const prisma = require("../../../config/prisma");
const { haversineDistance, buildMapsUrl } = require("./helpers");

/**
 * Finds hospitals within a given radius using the Haversine formula.
 * All hospitals with coordinates are fetched then filtered in JavaScript.
 * Results are sorted by distance (nearest first).
 *
 * @param {object} params
 * @param {number} params.latitude  - Origin latitude
 * @param {number} params.longitude - Origin longitude
 * @param {number} params.radius    - Search radius in kilometres
 * @returns {Promise<object[]>} Hospitals with distanceKm and mapsUrl
 */
const getNearbyHospitals = async ({ latitude, longitude, radius }) => {
  const hospitals = await prisma.hospital.findMany({
    where: {
      latitude: { not: null },
      longitude: { not: null },
    },
  });

  const nearby = hospitals
    .map((hospital) => {
      const distanceKm = haversineDistance(
        latitude,
        longitude,
        hospital.latitude,
        hospital.longitude
      );
      return {
        ...hospital,
        distanceKm,
        mapsUrl: buildMapsUrl(hospital.latitude, hospital.longitude),
      };
    })
    .filter((hospital) => hospital.distanceKm <= radius)
    .sort((a, b) => a.distanceKm - b.distanceKm);

  return nearby;
};

module.exports = { getNearbyHospitals };
