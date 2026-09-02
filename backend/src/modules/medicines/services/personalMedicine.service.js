"use strict";

const prisma = require("../../../config/prisma");

const medicineSelect = { id: true, name: true, genericName: true, category: true, image: true, prescriptionRequired: true };
const includeMedicine = { medicine: { select: medicineSelect }, reminders: { orderBy: { time: "asc" } } };
const notFound = (message) => Object.assign(new Error(message), { statusCode: 404 });
const toDate = (value) => new Date(`${value}T00:00:00.000Z`);
const todayString = () => new Date().toISOString().slice(0, 10);

const findOwnedMedicine = async (id, userId) => {
  const record = await prisma.userMedicine.findFirst({ where: { id, userId }, include: includeMedicine });
  if (!record) throw notFound("My medicine not found");
  return record;
};

const createMyMedicine = async (userId, data) => {
  const medicine = await prisma.medicine.findUnique({ where: { id: data.medicineId }, select: { id: true } });
  if (!medicine) throw notFound("Medicine not found");
  return prisma.userMedicine.create({ data: { userId, ...data, startDate: toDate(data.startDate), endDate: data.endDate ? toDate(data.endDate) : undefined }, include: includeMedicine });
};

const getMyMedicines = (userId, activeOnly) => prisma.userMedicine.findMany({ where: { userId, ...(activeOnly ? { isActive: true } : {}) }, include: includeMedicine, orderBy: [{ isActive: "desc" }, { createdAt: "desc" }] });

const updateMyMedicine = async (id, userId, data) => {
  await findOwnedMedicine(id, userId);
  const updateData = { ...data };
  if (data.startDate) updateData.startDate = toDate(data.startDate);
  if (data.endDate) updateData.endDate = toDate(data.endDate);
  if (data.medicineId && !await prisma.medicine.findUnique({ where: { id: data.medicineId }, select: { id: true } })) throw notFound("Medicine not found");
  return prisma.userMedicine.update({ where: { id }, data: updateData, include: includeMedicine });
};

const archiveMyMedicine = async (id, userId) => { await findOwnedMedicine(id, userId); return prisma.userMedicine.update({ where: { id }, data: { isActive: false }, include: includeMedicine }); };
const addReminder = async (userMedicineId, userId, data) => { await findOwnedMedicine(userMedicineId, userId); return prisma.medicineReminder.create({ data: { userMedicineId, ...data } }); };
const updateReminder = async (id, userMedicineId, userId, data) => { await findOwnedMedicine(userMedicineId, userId); const reminder = await prisma.medicineReminder.findFirst({ where: { id, userMedicineId } }); if (!reminder) throw notFound("Reminder not found"); return prisma.medicineReminder.update({ where: { id }, data }); };
const deleteReminder = async (id, userMedicineId, userId) => { await findOwnedMedicine(userMedicineId, userId); const reminder = await prisma.medicineReminder.findFirst({ where: { id, userMedicineId } }); if (!reminder) throw notFound("Reminder not found"); await prisma.medicineReminder.delete({ where: { id } }); };

const getTodaysMedicines = async (userId, dateValue = todayString()) => {
  const scheduledDate = toDate(dateValue);
  const weekday = scheduledDate.getUTCDay();
  const medicines = await prisma.userMedicine.findMany({
    where: { userId, isActive: true, startDate: { lte: scheduledDate }, OR: [{ endDate: null }, { endDate: { gte: scheduledDate } }] },
    include: { medicine: { select: medicineSelect }, reminders: { where: { isEnabled: true, daysOfWeek: { has: weekday } }, include: { histories: { where: { scheduledDate } } }, orderBy: { time: "asc" } } },
  });
  return medicines.flatMap((item) => item.reminders.map((reminder) => ({
    myMedicineId: item.id, medicine: item.medicine, dosage: item.dosage, frequency: item.frequency, instructions: item.instructions,
    reminder: { id: reminder.id, time: reminder.time, daysOfWeek: reminder.daysOfWeek, isEnabled: reminder.isEnabled },
    scheduledDate: dateValue, status: reminder.histories[0]?.status || "PENDING",
  }))).sort((a, b) => a.reminder.time.localeCompare(b.reminder.time));
};

const markReminder = async (userId, data) => {
  const reminder = await prisma.medicineReminder.findFirst({ where: { id: data.reminderId, userMedicine: { userId } } });
  if (!reminder) throw notFound("Reminder not found");
  return prisma.medicineReminderHistory.upsert({ where: { reminderId_scheduledDate: { reminderId: data.reminderId, scheduledDate: toDate(data.scheduledDate) } }, update: { status: data.status, recordedAt: new Date() }, create: { reminderId: data.reminderId, scheduledDate: toDate(data.scheduledDate), status: data.status } });
};

const getReminderHistory = async (userId, filters) => prisma.medicineReminderHistory.findMany({
  where: { reminder: { userMedicine: { userId } }, ...(filters.date ? { scheduledDate: toDate(filters.date) } : {}), ...(filters.status ? { status: filters.status } : {}) },
  include: { reminder: { include: { userMedicine: { include: { medicine: { select: medicineSelect } } } } } },
  orderBy: [{ scheduledDate: "desc" }, { recordedAt: "desc" }],
});

const getDashboard = async (userId, dateValue = todayString()) => {
  const [activeMedicines, todayMedicines] = await Promise.all([prisma.userMedicine.count({ where: { userId, isActive: true } }), getTodaysMedicines(userId, dateValue)]);
  const taken = todayMedicines.filter((item) => item.status === "TAKEN").length;
  const skipped = todayMedicines.filter((item) => item.status === "SKIPPED").length;
  const pending = todayMedicines.filter((item) => item.status === "PENDING");
  return { date: dateValue, activeMedicines, today: { total: todayMedicines.length, taken, skipped, pending: pending.length }, nextReminder: pending[0] || null };
};

module.exports = { createMyMedicine, getMyMedicines, findOwnedMedicine, updateMyMedicine, archiveMyMedicine, addReminder, updateReminder, deleteReminder, getTodaysMedicines, markReminder, getReminderHistory, getDashboard };
