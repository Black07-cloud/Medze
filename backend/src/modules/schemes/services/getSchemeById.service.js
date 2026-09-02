"use strict";
const prisma = require("../../../config/prisma");
const getSchemeById = async (id) => { const scheme = await prisma.governmentScheme.findFirst({ where: { id, isActive: true } }); if (!scheme) { const error = new Error("Government scheme not found"); error.statusCode = 404; throw error; } return scheme; };
module.exports = { getSchemeById };
