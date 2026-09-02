"use strict";

const express = require("express");
const router = express.Router();
const authenticate = require("../../authentication/middleware/auth.middleware");
const personalMedicine = require("../controllers/personalMedicine.controller");

const {
  getAllMedicinesController,
  searchMedicineController,
  searchDiseaseController,
  filterMedicinesController,
  getMedicineByIdController,
} = require("../controllers/medicine.controller");

// Order is strictly respected to avoid wildcard collision with /:id
router.get("/search", searchMedicineController);
router.get("/disease", searchDiseaseController);
router.get("/filter", filterMedicinesController);
// Personal medicine features live in the same Medicine module.
router.use("/my", authenticate);
router.get("/my/dashboard", personalMedicine.dashboard);
router.get("/my/today", personalMedicine.today);
router.get("/my/reminder-history", personalMedicine.history);
router.post("/my/reminder-history", personalMedicine.recordHistory);
router.route("/my").post(personalMedicine.create).get(personalMedicine.list);
router
  .route("/my/:id")
  .get(personalMedicine.getOne)
  .patch(personalMedicine.update)
  .delete(personalMedicine.archive);
router.post("/my/:id/reminders", personalMedicine.addReminder);
router.patch("/my/:id/reminders/:reminderId", personalMedicine.editReminder);
router.delete("/my/:id/reminders/:reminderId", personalMedicine.removeReminder);
router.get("/", getAllMedicinesController);
router.get("/:id", getMedicineByIdController);

module.exports = router;
