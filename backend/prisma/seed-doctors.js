"use strict";

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const doctorProfiles = [
  {
    fullName: "Dr. Alice Sharma",
    qualification: "MBBS, MD - General Medicine",
    specialization: "General Physician",
    experience: 15,
    consultationFee: 500.0,
    languages: ["English", "Tamil", "Hindi"],
    phone: "9876543210",
    email: "alice.sharma@demo.com",
    about: "Dr. Alice Sharma is a highly experienced General Physician with over 15 years of clinical practice.",
  },
  {
    fullName: "Dr. Rajesh Kumar",
    qualification: "MBBS, MS - Orthopaedics",
    specialization: "Orthopedist",
    experience: 12,
    consultationFee: 750.0,
    languages: ["English", "Tamil"],
    phone: "9876543211",
    email: "rajesh.kumar@demo.com",
    about: "Dr. Rajesh specializes in joint replacements and sports injuries.",
  },
  {
    fullName: "Dr. Sneha Patel",
    qualification: "MBBS, MD - Pediatrics",
    specialization: "Pediatrician",
    experience: 8,
    consultationFee: 600.0,
    languages: ["English", "Hindi", "Gujarati"],
    phone: "9876543212",
    email: "sneha.patel@demo.com",
    about: "Dr. Sneha is a compassionate Pediatrician dedicated to child health and vaccination.",
  },
  {
    fullName: "Dr. Vikram Singh",
    qualification: "MBBS, DM - Cardiology",
    specialization: "Cardiologist",
    experience: 20,
    consultationFee: 1500.0,
    languages: ["English", "Hindi"],
    phone: "9876543213",
    email: "vikram.singh@demo.com",
    about: "Dr. Vikram is a senior Cardiologist specializing in interventional cardiology.",
  },
  {
    fullName: "Dr. Kavitha Natarajan",
    qualification: "MBBS, MS - Obstetrics & Gynaecology",
    specialization: "Gynecologist",
    experience: 18,
    consultationFee: 800.0,
    languages: ["English", "Tamil", "Telugu"],
    phone: "9876543214",
    email: "kavitha.natarajan@demo.com",
    about: "Dr. Kavitha focuses on high-risk pregnancies and women's wellness.",
  },
  {
    fullName: "Dr. Mohammed Ali",
    qualification: "MBBS, MS - General Surgery",
    specialization: "General Surgeon",
    experience: 14,
    consultationFee: 700.0,
    languages: ["English", "Urdu", "Tamil"],
    phone: "9876543215",
    email: "mohammed.ali@demo.com",
    about: "Expert in minimally invasive and laparoscopic surgeries.",
  },
  {
    fullName: "Dr. Priya Desai",
    qualification: "MBBS, MD - Dermatology",
    specialization: "Dermatologist",
    experience: 10,
    consultationFee: 650.0,
    languages: ["English", "Hindi", "Marathi"],
    phone: "9876543216",
    email: "priya.desai@demo.com",
    about: "Dr. Priya treats severe acne, psoriasis, and cosmetic dermatology.",
  },
  {
    fullName: "Dr. Anil Menon",
    qualification: "BDS, MDS - Oral & Maxillofacial Surgery",
    specialization: "Dentist",
    experience: 9,
    consultationFee: 400.0,
    languages: ["English", "Malayalam", "Tamil"],
    phone: "9876543217",
    email: "anil.menon@demo.com",
    about: "Dr. Anil is highly skilled in implants and complex dental surgeries.",
  },
  {
    fullName: "Dr. Sunita Reddy",
    qualification: "MBBS, DO, MS - Ophthalmology",
    specialization: "Ophthalmologist",
    experience: 16,
    consultationFee: 550.0,
    languages: ["English", "Telugu", "Tamil"],
    phone: "9876543218",
    email: "sunita.reddy@demo.com",
    about: "Specialist in cataract surgery and laser vision correction.",
  },
  {
    fullName: "Dr. Rahul Verma",
    qualification: "MBBS, MD - Psychiatry",
    specialization: "Psychiatrist",
    experience: 11,
    consultationFee: 1000.0,
    languages: ["English", "Hindi"],
    phone: "9876543219",
    email: "rahul.verma@demo.com",
    about: "Compassionate care for anxiety, depression, and mood disorders.",
  },
  {
    fullName: "Dr. Divya Krishnan",
    qualification: "MBBS, DM - Neurology",
    specialization: "Neurologist",
    experience: 19,
    consultationFee: 1200.0,
    languages: ["English", "Tamil", "Kannada"],
    phone: "9876543220",
    email: "divya.krishnan@demo.com",
    about: "Specializing in stroke management, epilepsy, and migraines.",
  },
  {
    fullName: "Dr. Suresh Babu",
    qualification: "MBBS, MS - ENT",
    specialization: "ENT Specialist",
    experience: 13,
    consultationFee: 600.0,
    languages: ["English", "Tamil"],
    phone: "9876543221",
    email: "suresh.babu@demo.com",
    about: "Treats complex ear, nose, and throat infections and performs microscopic ear surgeries.",
  },
  {
    fullName: "Dr. Meena Iyer",
    qualification: "MBBS, DM - Endocrinology",
    specialization: "Endocrinologist",
    experience: 15,
    consultationFee: 900.0,
    languages: ["English", "Tamil", "Hindi"],
    phone: "9876543222",
    email: "meena.iyer@demo.com",
    about: "Expert in diabetes management, thyroid disorders, and hormonal imbalances.",
  },
  {
    fullName: "Dr. Karthik Rajan",
    qualification: "MBBS, MCh - Urology",
    specialization: "Urologist",
    experience: 17,
    consultationFee: 1100.0,
    languages: ["English", "Tamil"],
    phone: "9876543223",
    email: "karthik.rajan@demo.com",
    about: "Specialist in kidney stones, prostate health, and urological oncology.",
  },
  {
    fullName: "Dr. Lakshmi Prasad",
    qualification: "MBBS, DM - Gastroenterology",
    specialization: "Gastroenterologist",
    experience: 14,
    consultationFee: 850.0,
    languages: ["English", "Telugu", "Tamil"],
    phone: "9876543224",
    email: "lakshmi.prasad@demo.com",
    about: "Dr. Lakshmi is an expert in endoscopy and treating digestive system disorders.",
  },
  {
    fullName: "Dr. Arun Kumar",
    qualification: "MBBS, MD - Pulmonology",
    specialization: "Pulmonologist",
    experience: 12,
    consultationFee: 750.0,
    languages: ["English", "Tamil"],
    phone: "9876543225",
    email: "arun.kumar@demo.com",
    about: "Specializes in asthma, COPD, and sleep apnea management.",
  },
  {
    fullName: "Dr. Anita George",
    qualification: "MBBS, DM - Oncology",
    specialization: "Oncologist",
    experience: 22,
    consultationFee: 1500.0,
    languages: ["English", "Malayalam"],
    phone: "9876543226",
    email: "anita.george@demo.com",
    about: "A leading medical oncologist focused on breast and gynecological cancers.",
  },
  {
    fullName: "Dr. Sanjay Gupta",
    qualification: "MBBS, MCh - Neurosurgery",
    specialization: "Neurosurgeon",
    experience: 25,
    consultationFee: 2000.0,
    languages: ["English", "Hindi"],
    phone: "9876543227",
    email: "sanjay.gupta@demo.com",
    about: "Renowned neurosurgeon with extensive experience in brain tumor resections.",
  },
  {
    fullName: "Dr. Preethi Srinivasan",
    qualification: "MBBS, MD - Rheumatology",
    specialization: "Rheumatologist",
    experience: 10,
    consultationFee: 800.0,
    languages: ["English", "Tamil"],
    phone: "9876543228",
    email: "preethi.srinivasan@demo.com",
    about: "Treats arthritis, lupus, and various autoimmune diseases.",
  },
  {
    fullName: "Dr. Manoj Tiwari",
    qualification: "MBBS, MS - Plastic Surgery",
    specialization: "Plastic Surgeon",
    experience: 16,
    consultationFee: 1200.0,
    languages: ["English", "Hindi"],
    phone: "9876543229",
    email: "manoj.tiwari@demo.com",
    about: "Expert in reconstructive surgeries and cosmetic enhancements.",
  },
];

async function main() {
  console.log("🌱 Starting doctor seed...");

  await prisma.doctor.deleteMany({});
  console.log("🗑️  Cleared existing doctor data.");

  // Fetch real hospitals to assign doctors to
  const hospitals = await prisma.hospital.findMany({
    select: { id: true, name: true },
  });

  if (hospitals.length === 0) {
    console.error("❌ No hospitals found. Please run the hospital seed first.");
    process.exit(1);
  }

  // Preferred hospitals to assign doctors to (to keep them concentrated in major ones for demo)
  const preferredNames = [
    "Apollo Hospitals",
    "Kauvery Hospital",
    "MIOT International",
    "Fortis Malar Hospital",
    "Kovai Medical Center and Hospital (KMCH)",
    "PSG Hospitals",
    "Meenakshi Mission Hospital and Research Centre",
    "Christian Medical College (CMC)",
  ];

  let preferredHospitals = hospitals.filter((h) =>
    preferredNames.some((name) => h.name.includes(name))
  );

  // Fallback to all hospitals if preferred ones aren't found
  if (preferredHospitals.length === 0) {
    preferredHospitals = hospitals;
  }

  const doctorsData = doctorProfiles.map((doc, index) => {
    // Assign hospital sequentially from the preferred list
    const hospital = preferredHospitals[index % preferredHospitals.length];

    // Assign avatar from 1 to 5 in rotation
    const avatarNumber = (index % 5) + 1;

    return {
      ...doc,
      hospitalId: hospital.id,
      profileImage: `/images/doctors/doctor-avatar-${avatarNumber}.png`,
      isAvailable: true,
    };
  });

  const result = await prisma.doctor.createMany({
    data: doctorsData,
  });

  console.log(`✅ Seeded ${result.count} doctors successfully.`);
}

main()
  .catch((error) => {
    console.error("❌ Doctor seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
