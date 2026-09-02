"use strict";
const prisma = require("../../../config/prisma");
const { paginate } = require("./helpers");
const getAllSchemes = (params) => paginate({ isActive: true }, params, prisma);
module.exports = { getAllSchemes };
