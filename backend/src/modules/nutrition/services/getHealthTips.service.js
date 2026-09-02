"use strict";
const prisma = require("../../../config/prisma"); const { tipListSelect, paginate } = require("./helpers"); const getHealthTips = (params) => paginate(prisma.healthTip, {}, params, { createdAt: "desc" }, tipListSelect); module.exports = { getHealthTips };
