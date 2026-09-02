"use strict";

const prisma = require("../../../config/prisma");
const { formatZodErrors } = require("../../doctors/services/helpers");
const {
  contactSchema,
  idParamSchema,
  sosSchema,
  historyQuerySchema,
} = require("../validators/emergency.validator");

const {
  addContactService,
  getContactsService,
  getContactByIdService,
  updateContactService,
  deleteContactService,
  triggerSOSService,
  cancelSOSService,
  getSOSHistoryService,
  getSOSByIdService,
} = require("../services/emergency.services");

// Contacts
const addContact = async (req, res) => {
  try {
    const result = contactSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ success: false, message: "Validation failed", errors: formatZodErrors(result.error) });
    }

    const userId = req.user.id;
    const contact = await addContactService(userId, result.data);

    return res.status(201).json({ success: true, message: "Contact added successfully", data: contact });
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json({ success: false, message: error.message || "Internal server error" });
  }
};

const getContacts = async (req, res) => {
  try {
    const userId = req.user.id;
    const contacts = await getContactsService(userId);
    return res.status(200).json({ success: true, message: "Contacts retrieved successfully", data: contacts });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

const getContactById = async (req, res) => {
  try {
    const result = idParamSchema.safeParse(req.params);
    if (!result.success) return res.status(400).json({ success: false, message: "Validation failed", errors: formatZodErrors(result.error) });

    const userId = req.user.id;
    const contact = await getContactByIdService(result.data.id, userId);
    return res.status(200).json({ success: true, message: "Contact retrieved successfully", data: contact });
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json({ success: false, message: error.message || "Internal server error" });
  }
};

const updateContact = async (req, res) => {
  try {
    const params = idParamSchema.safeParse(req.params);
    if (!params.success) return res.status(400).json({ success: false, message: "Validation failed", errors: formatZodErrors(params.error) });

    const body = contactSchema.partial().safeParse(req.body);
    if (!body.success) return res.status(400).json({ success: false, message: "Validation failed", errors: formatZodErrors(body.error) });

    const userId = req.user.id;
    const contact = await updateContactService(params.data.id, userId, body.data);
    return res.status(200).json({ success: true, message: "Contact updated successfully", data: contact });
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json({ success: false, message: error.message || "Internal server error" });
  }
};

const deleteContact = async (req, res) => {
  try {
    const params = idParamSchema.safeParse(req.params);
    if (!params.success) return res.status(400).json({ success: false, message: "Validation failed", errors: formatZodErrors(params.error) });

    const userId = req.user.id;
    await deleteContactService(params.data.id, userId);
    return res.status(200).json({ success: true, message: "Contact deleted successfully" });
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json({ success: false, message: error.message || "Internal server error" });
  }
};

// SOS
const triggerSOS = async (req, res) => {
  try {
    const result = sosSchema.safeParse(req.body);
    if (!result.success) return res.status(400).json({ success: false, message: "Validation failed", errors: formatZodErrors(result.error) });

    const userId = req.user.id;
    const sos = await triggerSOSService(userId, result.data);

    // Prepare frontend-ready response
    const mapsUrl = `https://maps.google.com/?q=${sos.latitude},${sos.longitude}`;

    const primary = await prisma.emergencyContact.findFirst({ where: { userId, isPrimary: true } });

    return res.status(201).json({
      success: true,
      message: "SOS Triggered Successfully",
      data: {
        sosId: sos.id,
        primaryContact: primary ? { name: primary.name, phone: primary.phoneNumber } : null,
        mapsUrl,
        callSupported: true,
        smsSupported: true,
        whatsappSupported: true,
        latitude: sos.latitude,
        longitude: sos.longitude,
        triggeredAt: sos.triggeredAt,
      },
    });
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json({ success: false, message: error.message || "Internal server error" });
  }
};

const cancelSOS = async (req, res) => {
  try {
    const params = idParamSchema.safeParse(req.params);
    if (!params.success) return res.status(400).json({ success: false, message: "Validation failed", errors: formatZodErrors(params.error) });

    const userId = req.user.id;
    const sos = await cancelSOSService(params.data.id, userId);

    return res.status(200).json({ success: true, message: "SOS cancelled successfully", data: { sosId: sos.id, status: sos.status } });
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json({ success: false, message: error.message || "Internal server error" });
  }
};

const getSOSHistory = async (req, res) => {
  try {
    const query = historyQuerySchema.safeParse(req.query);
    if (!query.success) return res.status(400).json({ success: false, message: "Validation failed", errors: formatZodErrors(query.error) });

    const userId = req.user.id;
    const result = await getSOSHistoryService(userId, query.data);
    return res.status(200).json({ success: true, message: "SOS history retrieved successfully", data: result.history, pagination: result.pagination });
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json({ success: false, message: error.message || "Internal server error" });
  }
};

const getSOSById = async (req, res) => {
  try {
    const params = idParamSchema.safeParse(req.params);
    if (!params.success) return res.status(400).json({ success: false, message: "Validation failed", errors: formatZodErrors(params.error) });

    const userId = req.user.id;
    const sos = await getSOSByIdService(params.data.id, userId);
    return res.status(200).json({ success: true, message: "SOS retrieved successfully", data: sos });
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json({ success: false, message: error.message || "Internal server error" });
  }
};

module.exports = {
  addContact,
  getContacts,
  getContactById,
  updateContact,
  deleteContact,
  triggerSOS,
  cancelSOS,
  getSOSHistory,
  getSOSById,
};
