"use strict";
const prisma = require("../../../config/prisma");
const setWaterGoal = (userId, dailyGoalMl) => prisma.waterGoal.upsert({ where: { userId }, update: { dailyGoalMl }, create: { userId, dailyGoalMl } });
module.exports = { setWaterGoal };
