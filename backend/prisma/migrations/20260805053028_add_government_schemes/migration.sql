-- CreateEnum
CREATE TYPE "SchemeCategory" AS ENUM ('HEALTH', 'INSURANCE', 'MATERNITY', 'CHILDCARE', 'SENIOR_CITIZEN', 'DISABILITY', 'MENTAL_HEALTH', 'OTHER');

-- CreateTable
CREATE TABLE "GovernmentScheme" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "category" "SchemeCategory" NOT NULL,
    "description" TEXT NOT NULL,
    "benefits" TEXT[],
    "eligibility" TEXT[],
    "requiredDocuments" TEXT[],
    "applicationProcess" TEXT,
    "website" TEXT,
    "helpline" TEXT,
    "state" TEXT,
    "image" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GovernmentScheme_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "GovernmentScheme_isActive_category_idx" ON "GovernmentScheme"("isActive", "category");

-- CreateIndex
CREATE INDEX "GovernmentScheme_isActive_state_idx" ON "GovernmentScheme"("isActive", "state");
