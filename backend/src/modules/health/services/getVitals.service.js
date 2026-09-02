"use strict";
const prisma = require("../../../config/prisma");
const getVitals = async (userId, { page, limit, sort }) => { const where = { userId }; const [total, vitals] = await Promise.all([prisma.vital.count({ where }), prisma.vital.findMany({ where, orderBy: { recordedAt: sort === "oldest" ? "asc" : "desc" }, skip: (page - 1) * limit, take: limit })]); return { vitals, pagination: { total, page, limit, totalPages: Math.ceil(total / limit) } }; };
module.exports = { getVitals };
