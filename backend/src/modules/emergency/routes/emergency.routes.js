"use strict";

const express = require("express");
const router = express.Router();
const authenticate = require("../../authentication/middleware/auth.middleware");

const {
  addContact,
  getContacts,
  getContactById,
  updateContact,
  deleteContact,
  triggerSOS,
  cancelSOS,
  getSOSHistory,
  getSOSById,
} = require("../controllers/emergency.controller");

router.use(authenticate);

// Contacts
router.post("/contacts", addContact);
router.get("/contacts", getContacts);
router.get("/contacts/:id", getContactById);
router.patch("/contacts/:id", updateContact);
router.delete("/contacts/:id", deleteContact);

// SOS

router.post("/sos", triggerSOS);
router.get("/sos/history", getSOSHistory);
router.get("/sos/:id", getSOSById);
router.put("/sos/:id/cancel", cancelSOS);

module.exports = router;
