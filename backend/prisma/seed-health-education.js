const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Import category seed arrays
const womens = require('./seeds/women-care');
const child = require('./seeds/child-care');
const diabetes = require('./seeds/diabetes-care');
const heart = require('./seeds/heart-care');
const elder = require('./seeds/elder-care');
const mental = require('./seeds/mental-health');
const respiratory = require('./seeds/respiratory-care');
const bone = require('./seeds/bone-joint-care');
const eye = require('./seeds/eye-care');
const dental = require('./seeds/dental-care');
const skin = require('./seeds/skin-care');
const immunity = require('./seeds/immunity-care');
const fitness = require('./seeds/fitness-lifestyle');
const sleep = require('./seeds/sleep-care');

const all = [
  ...womens,
  ...child,
  ...diabetes,
  ...heart,
  ...elder,
  ...mental,
  ...respiratory,
  ...bone,
  ...eye,
  ...dental,
  ...skin,
  ...immunity,
  ...fitness,
  ...sleep,
];

async function main() {
  console.log(`Seeding ${all.length} health education articles...`);

  for (const a of all) {
    await prisma.healthArticle.create({ data: a });
  }

  console.log('Seeding completed');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
