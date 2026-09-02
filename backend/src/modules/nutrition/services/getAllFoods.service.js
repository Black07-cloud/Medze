"use strict";
const prisma = require("../../../config/prisma"); const { foodListSelect, paginate } = require("./helpers");
const getAllFoods = ({ sort, ...params }) => paginate(prisma.food, {}, params, sort === "calories_low" ? { calories: "asc" } : sort === "calories_high" ? { calories: "desc" } : { name: "asc" }, foodListSelect);
module.exports = { getAllFoods };
