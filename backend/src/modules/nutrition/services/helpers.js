"use strict";
const foodListSelect = { id: true, name: true, category: true, description: true, calories: true, protein: true, carbohydrates: true, fat: true, servingSize: true, image: true };
const dietPlanListSelect = { id: true, name: true, goal: true, description: true, dailyWater: true, image: true };
const tipListSelect = { id: true, title: true, description: true, category: true, image: true };
const paginate = async (model, where, { page, limit }, orderBy, select) => { const [data, total] = await Promise.all([model.findMany({ where, skip: (page - 1) * limit, take: limit, orderBy, select }), model.count({ where })]); return { data, total, page, limit, totalPages: Math.ceil(total / limit) }; };
module.exports = { foodListSelect, dietPlanListSelect, tipListSelect, paginate };
