"use strict";
const prisma = require("../../../config/prisma");
const { getVitalById } = require("./getVitalById.service");
const deleteVital = async (id, userId) => { await getVitalById(id, userId); await prisma.vital.delete({ where: { id } }); };
module.exports = { deleteVital };
