"use strict";
const prisma = require("../../../config/prisma"); const { foodListSelect, paginate } = require("./helpers");
const filterFood = ({ category, minCalories, maxCalories, recommendedFor, sort, ...params }) => paginate(prisma.food, { ...(category ? { category } : {}), ...((minCalories !== undefined || maxCalories !== undefined) ? { calories: { ...(minCalories !== undefined ? { gte: minCalories } : {}), ...(maxCalories !== undefined ? { lte: maxCalories } : {}) } } : {}), ...(recommendedFor ? { recommendedFor: { has: recommendedFor } } : {}) }, params, sort === "calories_low" ? { calories: "asc" } : sort === "calories_high" ? { calories: "desc" } : { name: "asc" }, foodListSelect);
module.exports = { filterFood };
