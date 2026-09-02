"use strict";

const { PrismaClient } = require("@prisma/client");
const fs = require("fs");
const path = require("path");
const prisma = new PrismaClient();

async function main() {
  console.log("💊 Starting Medicine Database seed...");

  // Clear existing medicines to prevent duplicates
  await prisma.medicine.deleteMany({});
  console.log("🗑️  Cleared existing medicine data.");

  // Read from JSON file
  const jsonPath = path.join(__dirname, "data", "medicines.json");
  const rawData = fs.readFileSync(jsonPath, "utf-8");
  const medicines = JSON.parse(rawData);

  // Apply default placeholder image for any medicine without an image
  const defaultImage = "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Pills_3.jpg/800px-Pills_3.jpg";
  
  const formattedMedicines = medicines.map((med) => ({
    ...med,
    image: med.image || defaultImage,
  }));

  const result = await prisma.medicine.createMany({
    data: formattedMedicines,
    skipDuplicates: true,
  });

  console.log(`✅ Successfully seeded ${result.count} medicines into the database.`);
  console.log(`🚀 Ready for Phase 1 (Medicine Information System).`);
}

main()
  .catch((error) => {
    console.error("❌ Medicine seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
