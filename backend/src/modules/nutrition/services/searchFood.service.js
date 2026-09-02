"use strict";
const prisma = require("../../../config/prisma"); const { foodListSelect, paginate } = require("./helpers"); const { FOOD_CATEGORIES } = require("../validators/nutrition.validator");
const searchFood = ({ query, ...params }) => { const category = query.toUpperCase(); return paginate(prisma.food, { OR: [{ name: { contains: query, mode: "insensitive" } }, { description: { contains: query, mode: "insensitive" } }, ...(FOOD_CATEGORIES.includes(category) ? [{ category }] : [])] }, params, { name: "asc" }, foodListSelect); };
module.exports = { searchFood };
