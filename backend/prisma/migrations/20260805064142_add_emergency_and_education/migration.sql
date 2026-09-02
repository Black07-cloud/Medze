-- CreateEnum
CREATE TYPE "EducationCategory" AS ENUM ('WOMENS_CARE', 'CHILD_CARE', 'DIABETES_CARE', 'HEART_CARE', 'ELDER_CARE', 'MENTAL_HEALTH', 'RESPIRATORY_CARE', 'BONE_JOINT_CARE', 'EYE_CARE', 'DENTAL_CARE', 'SKIN_CARE', 'IMMUNITY_CARE', 'FITNESS_LIFESTYLE', 'SLEEP_CARE');

-- CreateEnum
CREATE TYPE "SOSStatus" AS ENUM ('TRIGGERED', 'SENT', 'CANCELLED', 'FAILED');

-- CreateTable
CREATE TABLE "HealthArticle" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "category" "EducationCategory" NOT NULL,
    "shortDescription" TEXT NOT NULL,
    "overview" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "symptoms" TEXT[],
    "riskFactors" TEXT[],
    "prevention" TEXT[],
    "healthyDiet" TEXT[],
    "lifestyleTips" TEXT[],
    "warningSigns" TEXT[],
    "faqs" TEXT[],
    "image" TEXT,
    "estimatedReadingTime" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HealthArticle_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EmergencyContact" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "relationship" TEXT,
    "phoneNumber" TEXT NOT NULL,
    "email" TEXT,
    "isPrimary" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "EmergencyContact_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SOSHistory" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "contactId" TEXT,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "address" TEXT,
    "message" TEXT,
    "status" "SOSStatus" NOT NULL DEFAULT 'TRIGGERED',
    "callTriggered" BOOLEAN NOT NULL DEFAULT false,
    "smsTriggered" BOOLEAN NOT NULL DEFAULT false,
    "whatsappTriggered" BOOLEAN NOT NULL DEFAULT false,
    "triggeredAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SOSHistory_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "HealthArticle_category_idx" ON "HealthArticle"("category");

-- CreateIndex
CREATE INDEX "EmergencyContact_userId_idx" ON "EmergencyContact"("userId");

-- CreateIndex
CREATE INDEX "SOSHistory_userId_idx" ON "SOSHistory"("userId");

-- CreateIndex
CREATE INDEX "SOSHistory_contactId_idx" ON "SOSHistory"("contactId");

-- AddForeignKey
ALTER TABLE "EmergencyContact" ADD CONSTRAINT "EmergencyContact_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SOSHistory" ADD CONSTRAINT "SOSHistory_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SOSHistory" ADD CONSTRAINT "SOSHistory_contactId_fkey" FOREIGN KEY ("contactId") REFERENCES "EmergencyContact"("id") ON DELETE SET NULL ON UPDATE CASCADE;
