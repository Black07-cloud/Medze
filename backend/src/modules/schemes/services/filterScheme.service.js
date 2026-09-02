"use strict";
const prisma = require("../../../config/prisma");
const { paginate } = require("./helpers");
const filterScheme = ({ category, state, ...params }) => paginate({ isActive: true, ...(category ? { category } : {}), ...(state ? { state: { contains: state, mode: "insensitive" } } : {}) }, params, prisma);
module.exports = { filterScheme };
