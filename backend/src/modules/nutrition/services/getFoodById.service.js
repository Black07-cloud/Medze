"use strict";
const prisma = require("../../../config/prisma");
const getFoodById = async (id) => { const food = await prisma.food.findUnique({ where: { id } }); if (!food) { const error = new Error("Food not found"); error.statusCode = 404; throw error; } return food; };
module.exports = { getFoodById };
