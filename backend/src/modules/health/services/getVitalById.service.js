"use strict";
const prisma = require("../../../config/prisma");
const getVitalById = async (id, userId) => { const vital = await prisma.vital.findFirst({ where: { id, userId } }); if (!vital) { const error = new Error("Vital record not found"); error.statusCode = 404; throw error; } return vital; };
module.exports = { getVitalById };
