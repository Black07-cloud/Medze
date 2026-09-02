"use strict";
const prisma = require("../../../config/prisma"); const { dietPlanListSelect, paginate } = require("./helpers"); const getDietPlans = (params) => paginate(prisma.dietPlan, {}, params, { name: "asc" }, dietPlanListSelect); module.exports = { getDietPlans };
