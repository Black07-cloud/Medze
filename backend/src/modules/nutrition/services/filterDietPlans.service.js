"use strict";
const prisma = require("../../../config/prisma"); const { dietPlanListSelect, paginate } = require("./helpers"); const filterDietPlans = ({ goal, ...params }) => paginate(prisma.dietPlan, goal ? { goal: { contains: goal, mode: "insensitive" } } : {}, params, { name: "asc" }, dietPlanListSelect); module.exports = { filterDietPlans };
