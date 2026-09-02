"use strict";
const prisma = require("../../../config/prisma");
const getWaterGoal = (userId) => prisma.waterGoal.findUnique({ where: { userId } });
module.exports = { getWaterGoal };
