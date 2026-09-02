"use strict";

const prisma = require("../../../config/prisma");


const getMedicineById = async (id) => {
  const medicine = await prisma.medicine.findUnique({
    where: { id },
  });

  if (!medicine) {
    const error = new Error("Medicine not found");
    error.statusCode = 404;
    throw error;
  }

  // Attach the requested medical disclaimer
  medicine.disclaimer = "This information is for educational purposes only. Always consult a qualified healthcare professional before taking any medicine.";

  return medicine;
};

module.exports = { getMedicineById };
