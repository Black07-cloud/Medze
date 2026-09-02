"use strict";
const prisma = require("../../../config/prisma"); const getRandomTip = async () => { const count = await prisma.healthTip.count(); if (!count) { const error = new Error("No health tips available"); error.statusCode = 404; throw error; } return prisma.healthTip.findFirst({ skip: Math.floor(Math.random() * count) }); }; module.exports = { getRandomTip };
