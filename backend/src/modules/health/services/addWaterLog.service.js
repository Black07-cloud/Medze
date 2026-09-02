"use strict";
const prisma = require("../../../config/prisma");
const addWaterLog = (userId, amountMl) => prisma.waterLog.create({ data: { userId, amountMl } });
module.exports = { addWaterLog };
