"use strict";


const buildOrderBy = (sort) => {
  switch (sort) {
    case "oldest":
      return { createdAt: "asc" };
    case "newest":
      return { createdAt: "desc" };
    case "az":
    default:
      return { name: "asc" };
  }
};

/**
 * Common fields to select for medicine lists to keep payload light.
 */
const lightweightMedicineSelect = {
  id: true,
  name: true,
  genericName: true,
  brandNames: true,
  category: true,
  prescriptionRequired: true,
  image: true,
};

module.exports = {
  buildOrderBy,
  lightweightMedicineSelect,
};
