"use strict";

const { z } = require("zod");

// Predefined time slots
const VALID_TIME_SLOTS = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
];

// Reusable function to check if a date string is >= today
const isFutureOrToday = (dateString) => {
  const inputDate = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Reset time to midnight for accurate day comparison
  return inputDate >= today;
};

// ---------------------------------------------------------------------------
// Create Appointment Schema
// ---------------------------------------------------------------------------

const appointmentSchema = z.object({
  hospitalId: z.string({ required_error: "hospitalId is required" }).trim(),
  doctorId: z.string({ required_error: "doctorId is required" }).trim(),
  
  appointmentDate: z
    .string({ required_error: "appointmentDate is required" })
    .regex(/^\d{4}-\d{2}-\d{2}$/, "appointmentDate must be in YYYY-MM-DD format")
    .refine(isFutureOrToday, { message: "appointmentDate cannot be in the past" }),

  timeSlot: z.enum(VALID_TIME_SLOTS, {
    errorMap: () => ({
      message: `timeSlot must be one of the predefined slots: ${VALID_TIME_SLOTS.join(", ")}`,
    }),
  }),

  reason: z.string().trim().optional(),
});

// ---------------------------------------------------------------------------
// Cancel Appointment Schema
// ---------------------------------------------------------------------------

const cancelAppointmentSchema = z.object({
  id: z.string({ required_error: "appointment id param is required" }).trim(),
});

module.exports = {
  appointmentSchema,
  cancelAppointmentSchema,
};
