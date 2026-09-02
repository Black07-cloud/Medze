-- CreateEnum
CREATE TYPE "MedicineCategory" AS ENUM ('ANTIBIOTIC', 'ANALGESIC', 'ANTIPYRETIC', 'ANTIHISTAMINE', 'ANTIDIABETIC', 'ANTIHYPERTENSIVE', 'ANTIFUNGAL', 'ANTIVIRAL', 'ANTACID', 'VITAMIN', 'RESPIRATORY', 'DERMATOLOGY', 'CARDIOLOGY', 'NEUROLOGY', 'GASTROENTEROLOGY', 'OTHER');

-- CreateTable
CREATE TABLE "Medicine" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "genericName" TEXT NOT NULL,
    "brandNames" TEXT[],
    "category" "MedicineCategory" NOT NULL,
    "description" TEXT,
    "uses" TEXT[],
    "diseases" TEXT[],
    "dosageInformation" TEXT,
    "dosageForm" TEXT,
    "strength" TEXT,
    "beforeAfterFood" TEXT,
    "sideEffects" TEXT[],
    "warnings" TEXT[],
    "contraindications" TEXT[],
    "drugInteractions" TEXT[],
    "pregnancy" TEXT,
    "breastFeeding" TEXT,
    "childrenUsage" TEXT,
    "prescriptionRequired" BOOLEAN NOT NULL DEFAULT false,
    "storageInstructions" TEXT,
    "manufacturer" TEXT,
    "country" TEXT,
    "image" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Medicine_pkey" PRIMARY KEY ("id")
);
