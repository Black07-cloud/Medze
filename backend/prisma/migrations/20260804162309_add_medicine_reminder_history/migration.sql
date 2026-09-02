-- CreateEnum
CREATE TYPE "MedicineReminderStatus" AS ENUM ('TAKEN', 'SKIPPED');

-- CreateTable
CREATE TABLE "MedicineReminderHistory" (
    "id" TEXT NOT NULL,
    "reminderId" TEXT NOT NULL,
    "scheduledDate" DATE NOT NULL,
    "status" "MedicineReminderStatus" NOT NULL,
    "recordedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "MedicineReminderHistory_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "MedicineReminderHistory_scheduledDate_idx" ON "MedicineReminderHistory"("scheduledDate");

-- CreateIndex
CREATE UNIQUE INDEX "MedicineReminderHistory_reminderId_scheduledDate_key" ON "MedicineReminderHistory"("reminderId", "scheduledDate");

-- AddForeignKey
ALTER TABLE "MedicineReminderHistory" ADD CONSTRAINT "MedicineReminderHistory_reminderId_fkey" FOREIGN KEY ("reminderId") REFERENCES "MedicineReminder"("id") ON DELETE CASCADE ON UPDATE CASCADE;
