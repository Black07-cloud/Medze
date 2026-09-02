"use strict";
const prisma = require("../../../config/prisma"); const getTipById = async (id) => { const tip = await prisma.healthTip.findUnique({ where: { id } }); if (!tip) { const error = new Error("Health tip not found"); error.statusCode = 404; throw error; } return tip; }; module.exports = { getTipById };
