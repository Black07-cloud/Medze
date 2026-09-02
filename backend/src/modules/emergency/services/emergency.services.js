"use strict";

const prisma = require("../../../config/prisma");

const MAX_CONTACTS = 5;

// Add contact - enforces ownership, max contacts, primary uniqueness
const addContactService = async (userId, data) => {
  // Count existing contacts
  const count = await prisma.emergencyContact.count({ where: { userId } });
  if (count >= MAX_CONTACTS) {
    const err = new Error(`Maximum of ${MAX_CONTACTS} contacts allowed`);
    err.statusCode = 400;
    throw err;
  }

  return await prisma.$transaction(async (tx) => {
    if (data.isPrimary) {
      // unset previous primary
      await tx.emergencyContact.updateMany({ where: { userId, isPrimary: true }, data: { isPrimary: false } });
    }

    const created = await tx.emergencyContact.create({ data: { ...data, userId } });
    return created;
  });
};

const getContactsService = async (userId) => {
  return await prisma.emergencyContact.findMany({ where: { userId }, orderBy: { createdAt: "desc" } });
};

const getContactByIdService = async (id, userId) => {
  const contact = await prisma.emergencyContact.findUnique({ where: { id } });
  if (!contact || contact.userId !== userId) {
    const err = new Error("Contact not found");
    err.statusCode = 404;
    throw err;
  }
  return contact;
};

const updateContactService = async (id, userId, data) => {
  const existing = await prisma.emergencyContact.findUnique({ where: { id } });
  if (!existing || existing.userId !== userId) {
    const err = new Error("Contact not found");
    err.statusCode = 404;
    throw err;
  }

  return await prisma.$transaction(async (tx) => {
    if (data.isPrimary) {
      await tx.emergencyContact.updateMany({ where: { userId, isPrimary: true }, data: { isPrimary: false } });
    }

    const updated = await tx.emergencyContact.update({ where: { id }, data });
    return updated;
  });
};

const deleteContactService = async (id, userId) => {
  const existing = await prisma.emergencyContact.findUnique({ where: { id } });
  if (!existing || existing.userId !== userId) {
    const err = new Error("Contact not found");
    err.statusCode = 404;
    throw err;
  }

  await prisma.emergencyContact.delete({ where: { id } });
};

// Trigger SOS - save to history, set flags (v2-ready), status TRIGGERED
const triggerSOSService = async (userId, data) => {
  const primary = await prisma.emergencyContact.findFirst({ where: { userId, isPrimary: true } });

  const sos = await prisma.sOSHistory.create({
    data: {
      userId,
      contactId: primary ? primary.id : null,
      latitude: data.latitude,
      longitude: data.longitude,
      address: data.address,
      message: data.message,
      status: "TRIGGERED",
      // V2 flags default false
    },
  });

  return sos;
};

const cancelSOSService = async (id, userId) => {
  const sos = await prisma.sOSHistory.findUnique({ where: { id } });
  if (!sos || sos.userId !== userId) {
    const err = new Error("SOS not found");
    err.statusCode = 404;
    throw err;
  }

  if (sos.status === "CANCELLED") {
    return sos;
  }

  const updated = await prisma.sOSHistory.update({ where: { id }, data: { status: "CANCELLED" } });
  return updated;
};

// Pagination for history
const getSOSHistoryService = async (userId, query) => {
  const page = query.page || 1;
  const limit = query.limit || 10;
  const skip = (page - 1) * limit;

  const orderBy = query.sort === "oldest" ? { createdAt: "asc" } : { createdAt: "desc" };

  const [total, histories] = await Promise.all([
    prisma.sOSHistory.count({ where: { userId } }),
    prisma.sOSHistory.findMany({ where: { userId }, orderBy, skip, take: limit, include: { contact: true } }),
  ]);

  return {
    history: histories,
    pagination: { total, page, limit, pages: Math.ceil(total / limit) },
  };
};

const getSOSByIdService = async (id, userId) => {
  const sos = await prisma.sOSHistory.findUnique({ where: { id }, include: { contact: true } });
  if (!sos || sos.userId !== userId) {
    const err = new Error("SOS not found");
    err.statusCode = 404;
    throw err;
  }
  return sos;
};

module.exports = {
  addContactService,
  getContactsService,
  getContactByIdService,
  updateContactService,
  deleteContactService,
  triggerSOSService,
  cancelSOSService,
  getSOSHistoryService,
  getSOSByIdService,
};
