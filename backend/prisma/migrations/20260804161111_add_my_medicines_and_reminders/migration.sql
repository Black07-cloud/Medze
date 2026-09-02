-- CreateTable
CREATE TABLE "UserMedicine" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "medicineId" TEXT NOT NULL,
    "dosage" TEXT NOT NULL,
    "frequency" TEXT NOT NULL,
    "instructions" TEXT,
    "startDate" DATE NOT NULL,
    "endDate" DATE,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UserMedicine_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MedicineReminder" (
    "id" TEXT NOT NULL,
    "userMedicineId" TEXT NOT NULL,
    "time" TEXT NOT NULL,
    "daysOfWeek" INTEGER[],
    "isEnabled" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MedicineReminder_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "UserMedicine_userId_isActive_idx" ON "UserMedicine"("userId", "isActive");

-- CreateIndex
CREATE INDEX "UserMedicine_medicineId_idx" ON "UserMedicine"("medicineId");

-- CreateIndex
CREATE INDEX "MedicineReminder_userMedicineId_idx" ON "MedicineReminder"("userMedicineId");

-- AddForeignKey
ALTER TABLE "UserMedicine" ADD CONSTRAINT "UserMedicine_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserMedicine" ADD CONSTRAINT "UserMedicine_medicineId_fkey" FOREIGN KEY ("medicineId") REFERENCES "Medicine"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MedicineReminder" ADD CONSTRAINT "MedicineReminder_userMedicineId_fkey" FOREIGN KEY ("userMedicineId") REFERENCES "UserMedicine"("id") ON DELETE CASCADE ON UPDATE CASCADE;
