"use strict";
const prisma = require("../../../config/prisma");
const getBounds = (date = new Date()) => { const start = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())); const end = new Date(start); end.setUTCDate(end.getUTCDate() + 1); return { start, end }; };
const getTodayWater = async (userId) => { const { start, end } = getBounds(); const [goal, logs] = await Promise.all([prisma.waterGoal.findUnique({ where: { userId } }), prisma.waterLog.findMany({ where: { userId, loggedAt: { gte: start, lt: end } }, orderBy: { loggedAt: "desc" } })]); const consumedMl = logs.reduce((total, log) => total + log.amountMl, 0); const dailyGoalMl = goal?.dailyGoalMl ?? 0; return { date: start.toISOString().slice(0, 10), goalMl: dailyGoalMl, consumedMl, remainingMl: Math.max(dailyGoalMl - consumedMl, 0), completionPercentage: dailyGoalMl ? Number(Math.min((consumedMl / dailyGoalMl) * 100, 100).toFixed(2)) : 0, logs }; };
module.exports = { getTodayWater, getBounds };
