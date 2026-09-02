"use strict";
const prisma = require("../../../config/prisma");
const calculateBmi = (heightCm, weightKg) => heightCm && weightKg ? Number((weightKg / ((heightCm / 100) ** 2)).toFixed(2)) : null;
const createVital = (userId, data) => prisma.vital.create({ data: { userId, ...data, bmi: calculateBmi(data.heightCm, data.weightKg) } });
module.exports = { createVital, calculateBmi };
