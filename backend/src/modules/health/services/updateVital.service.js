"use strict";
const prisma = require("../../../config/prisma");
const { calculateBmi } = require("./createVital.service");
const { getVitalById } = require("./getVitalById.service");
const updateVital = async (id, userId, data) => { const current = await getVitalById(id, userId); const heightCm = data.heightCm ?? current.heightCm; const weightKg = data.weightKg ?? current.weightKg; return prisma.vital.update({ where: { id }, data: { ...data, bmi: calculateBmi(heightCm, weightKg) } }); };
module.exports = { updateVital };
