"use strict";

const { createVital } = require("../services/createVital.service");
const { getVitals } = require("../services/getVitals.service");
const { getVitalById } = require("../services/getVitalById.service");
const { updateVital } = require("../services/updateVital.service");
const { deleteVital } = require("../services/deleteVital.service");
const { setWaterGoal } = require("../services/setWaterGoal.service");
const { getWaterGoal } = require("../services/getWaterGoal.service");
const { addWaterLog } = require("../services/addWaterLog.service");
const { getTodayWater } = require("../services/getTodayWater.service");
const { getWaterHistory } = require("../services/getWaterHistory.service");
const validators = require("../validators/health.validator");
const { formatZodErrors } = require("../../doctors/services/helpers");

const validate = (schema, value, res) => {
  const result = schema.safeParse(value);
  if (result.success) return result.data;
  res.status(400).json({
    success: false,
    message: "Validation failed",
    errors: formatZodErrors(result.error),
  });
  return null;
};
const sendError = (res, error) =>
  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || "Internal server error",
  });

const createVitalController = async (req, res) => {
  try {
    const data = validate(validators.vitalSchema, req.body, res);
    if (!data) return;
    const vital = await createVital(req.user.id, data);
    res.status(201).json({
      success: true,
      message: "Vital record created successfully",
      data: vital,
    });
  } catch (error) {
    sendError(res, error);
  }
};
const getVitalsController = async (req, res) => {
  try {
    const query = validate(validators.paginationSchema, req.query, res);
    if (!query) return;
    const result = await getVitals(req.user.id, query);
    res.json({
      success: true,
      message: "Vital records retrieved successfully",
      data: result.vitals,
      pagination: result.pagination,
    });
  } catch (error) {
    sendError(res, error);
  }
};
const getVitalByIdController = async (req, res) => {
  try {
    const { id } = validate(validators.idSchema, req.params, res) || {};
    if (!id) return;
    const vital = await getVitalById(id, req.user.id);
    res.json({
      success: true,
      message: "Vital record retrieved successfully",
      data: vital,
    });
  } catch (error) {
    sendError(res, error);
  }
};
const updateVitalController = async (req, res) => {
  try {
    const params = validate(validators.idSchema, req.params, res);
    const data =
      params && validate(validators.updateVitalSchema, req.body, res);
    if (!data) return;
    const vital = await updateVital(params.id, req.user.id, data);
    res.json({
      success: true,
      message: "Vital record updated successfully",
      data: vital,
    });
  } catch (error) {
    sendError(res, error);
  }
};
const deleteVitalController = async (req, res) => {
  try {
    const { id } = validate(validators.idSchema, req.params, res) || {};
    if (!id) return;
    await deleteVital(id, req.user.id);
    res.json({ success: true, message: "Vital record deleted successfully" });
  } catch (error) {
    sendError(res, error);
  }
};
const setWaterGoalController = async (req, res) => {
  try {
    const { dailyGoalMl } =
      validate(validators.waterGoalSchema, req.body, res) || {};
    if (dailyGoalMl === undefined) return;
    const goal = await setWaterGoal(req.user.id, dailyGoalMl);
    res.status(201).json({
      success: true,
      message: "Water goal saved successfully",
      data: goal,
    });
  } catch (error) {
    sendError(res, error);
  }
};
const getWaterGoalController = async (req, res) => {
  try {
    const goal = await getWaterGoal(req.user.id);
    res.json({
      success: true,
      message: "Water goal retrieved successfully",
      data: goal,
    });
  } catch (error) {
    sendError(res, error);
  }
};
const addWaterLogController = async (req, res) => {
  try {
    const { amountMl } =
      validate(validators.waterLogSchema, req.body, res) || {};
    if (amountMl === undefined) return;
    const log = await addWaterLog(req.user.id, amountMl);
    res.status(201).json({
      success: true,
      message: "Water intake logged successfully",
      data: log,
    });
  } catch (error) {
    sendError(res, error);
  }
};
const getTodayWaterController = async (req, res) => {
  try {
    const data = await getTodayWater(req.user.id);
    res.json({
      success: true,
      message: "Today's water progress retrieved successfully",
      data,
    });
  } catch (error) {
    sendError(res, error);
  }
};
const getWaterHistoryController = async (req, res) => {
  try {
    const query = validate(validators.waterHistoryQuerySchema, req.query, res);
    if (!query) return;
    const result = await getWaterHistory(req.user.id, query);
    res.json({
      success: true,
      message: "Water history retrieved successfully",
      data: result.history,
      pagination: result.pagination,
    });
  } catch (error) {
    sendError(res, error);
  }
};

module.exports = {
  createVitalController,
  getVitalsController,
  getVitalByIdController,
  updateVitalController,
  deleteVitalController,
  setWaterGoalController,
  getWaterGoalController,
  addWaterLogController,
  getTodayWaterController,
  getWaterHistoryController,
};
