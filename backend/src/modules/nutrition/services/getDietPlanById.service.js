"use strict";
const prisma = require("../../../config/prisma"); const getDietPlanById = async (id) => { const plan = await prisma.dietPlan.findUnique({ where: { id } }); if (!plan) { const error = new Error("Diet plan not found"); error.statusCode = 404; throw error; } return plan; }; module.exports = { getDietPlanById };
