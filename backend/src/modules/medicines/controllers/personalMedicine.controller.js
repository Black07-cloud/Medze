"use strict";

const service = require("../services/personalMedicine.service");
const { formatZodErrors } = require("../../doctors/services/helpers");
const validators = require("../validators/personalMedicine.validator");
const validate = (schema, value, res) => {
  const result = schema.safeParse(value);
  if (result.success) return result.data;
  res
    .status(400)
    .json({
      success: false,
      message: "Validation failed",
      errors: formatZodErrors(result.error),
    });
  return null;
};
const sendError = (res, error) =>
  res
    .status(error.statusCode || 500)
    .json({
      success: false,
      message: error.message || "Internal server error",
    });
const handler =
  (fn, schema, source = "body", successMessage, status = 200) =>
  async (req, res) => {
    try {
      const data = schema ? validate(schema, req[source], res) : undefined;
      if (schema && !data) return;
      const result = await fn(req, data);
      return res
        .status(status)
        .json({ success: true, message: successMessage, data: result });
    } catch (error) {
      return sendError(res, error);
    }
  };

const create = handler(
  (req, data) => service.createMyMedicine(req.user.id, data),
  validators.createMyMedicineSchema,
  "body",
  "Medicine added to your list",
  201,
);
const list = async (req, res) => {
  try {
    const data = await service.getMyMedicines(
      req.user.id,
      req.query.active !== "false",
    );
    res.json({
      success: true,
      message: "My medicines retrieved successfully",
      data,
    });
  } catch (error) {
    sendError(res, error);
  }
};
const getOne = handler(
  (req, data) => service.findOwnedMedicine(data.id, req.user.id),
  validators.idSchema,
  "params",
  "My medicine retrieved successfully",
);
const update = async (req, res) => {
  try {
    const params = validate(validators.idSchema, req.params, res);
    const data =
      params && validate(validators.updateMyMedicineSchema, req.body, res);
    if (!data) return;
    const result = await service.updateMyMedicine(params.id, req.user.id, data);
    res.json({
      success: true,
      message: "My medicine updated successfully",
      data: result,
    });
  } catch (error) {
    sendError(res, error);
  }
};
const archive = handler(
  (req, data) => service.archiveMyMedicine(data.id, req.user.id),
  validators.idSchema,
  "params",
  "Medicine removed from active list",
);
const addReminder = async (req, res) => {
  try {
    const params = validate(validators.idSchema, req.params, res);
    const data = params && validate(validators.reminderSchema, req.body, res);
    if (!data) return;
    const result = await service.addReminder(params.id, req.user.id, data);
    res
      .status(201)
      .json({
        success: true,
        message: "Reminder created successfully",
        data: result,
      });
  } catch (error) {
    sendError(res, error);
  }
};
const editReminder = async (req, res) => {
  try {
    const params = validate(validators.idSchema, { id: req.params.id }, res);
    const reminder =
      params &&
      validate(validators.idSchema, { id: req.params.reminderId }, res);
    const data =
      reminder && validate(validators.updateReminderSchema, req.body, res);
    if (!data) return;
    const result = await service.updateReminder(
      reminder.id,
      params.id,
      req.user.id,
      data,
    );
    res.json({
      success: true,
      message: "Reminder updated successfully",
      data: result,
    });
  } catch (error) {
    sendError(res, error);
  }
};
const removeReminder = async (req, res) => {
  try {
    const params = validate(validators.idSchema, { id: req.params.id }, res);
    const reminder =
      params &&
      validate(validators.idSchema, { id: req.params.reminderId }, res);
    if (!reminder) return;
    await service.deleteReminder(reminder.id, params.id, req.user.id);
    res.json({ success: true, message: "Reminder deleted successfully" });
  } catch (error) {
    sendError(res, error);
  }
};
const today = handler(
  (req, data) => service.getTodaysMedicines(req.user.id, data.date),
  validators.dateQuerySchema,
  "query",
  "Today's medicines retrieved successfully",
);
const recordHistory = handler(
  (req, data) => service.markReminder(req.user.id, data),
  validators.historySchema,
  "body",
  "Reminder status recorded successfully",
);
const history = handler(
  (req, data) => service.getReminderHistory(req.user.id, data),
  validators.historyQuerySchema,
  "query",
  "Reminder history retrieved successfully",
);
const dashboard = handler(
  (req, data) => service.getDashboard(req.user.id, data.date),
  validators.dateQuerySchema,
  "query",
  "Medicine dashboard retrieved successfully",
);

module.exports = {
  create,
  list,
  getOne,
  update,
  archive,
  addReminder,
  editReminder,
  removeReminder,
  today,
  recordHistory,
  history,
  dashboard,
};
