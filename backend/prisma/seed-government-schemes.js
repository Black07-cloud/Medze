"use strict";

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const schemes = [
  {
    name: "Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB PM-JAY)",
    category: "INSURANCE",
    description:
      "National health assurance scheme providing cashless hospitalisation cover to eligible beneficiary families.",
    benefits: [
      "Cashless treatment at empanelled hospitals",
      "Health benefit cover up to Rs. 5 lakh per family per year",
    ],
    eligibility: [
      "Eligible beneficiary families identified under PM-JAY criteria",
    ],
    requiredDocuments: [
      "PM-JAY beneficiary identification as required at empanelled hospital",
    ],
    applicationProcess:
      "Check eligibility through the official PM-JAY beneficiary portal or an empanelled hospital.",
    website: "https://pmjay.gov.in/",
    helpline: "14555",
    state: "India",
    image: null,
  },
  {
    name: "Chief Minister's Comprehensive Health Insurance Scheme (CMCHIS)",
    category: "INSURANCE",
    description:
      "Tamil Nadu's health insurance scheme for eligible residents, integrated with AB PM-JAY.",
    benefits: [
      "Cashless treatment at approved government and private hospitals",
      "Covered treatment packages under scheme rules",
    ],
    eligibility: ["Tamil Nadu resident", "Eligibility as verified by CMCHIS"],
    requiredDocuments: [
      "Family ration card",
      "Aadhaar card",
      "Income certificate where applicable",
    ],
    applicationProcess:
      "Check eligibility and follow the official CMCHIS enrolment process.",
    website: "https://www.cmchistn.com/",
    helpline: null,
    state: "Tamil Nadu",
    image: null,
  },
  {
    name: "Janani Suraksha Yojana (JSY)",
    category: "MATERNITY",
    description:
      "Safe motherhood intervention under the National Health Mission that promotes institutional delivery.",
    benefits: [
      "Cash assistance as per applicable JSY norms",
      "Support for institutional delivery and post-delivery care",
    ],
    eligibility: [
      "Pregnant women meeting JSY criteria in their state or union territory",
    ],
    requiredDocuments: [],
    applicationProcess:
      "Register pregnancy with the public health system or ASHA and follow local JSY procedures.",
    website:
      "https://nhm.gov.in/index1.php?lang=1&level=3&sublinkid=841&lid=309",
    helpline: null,
    state: "India",
    image: null,
  },
  {
    name: "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
    category: "MATERNITY",
    description:
      "Maternity benefit programme that supports eligible pregnant women and lactating mothers.",
    benefits: [
      "Maternity benefit assistance as per PMMVY guidelines",
      "Support for health-seeking behaviour during pregnancy and after childbirth",
    ],
    eligibility: [
      "Eligible pregnant women and lactating mothers under current PMMVY guidelines",
    ],
    requiredDocuments: [],
    applicationProcess:
      "Apply through the local Anganwadi Centre or approved PMMVY channel.",
    website: "https://pmmvy.wcd.gov.in/",
    helpline: null,
    state: "India",
    image: null,
  },
  {
    name: "Janani Shishu Suraksha Karyakram (JSSK)",
    category: "MATERNITY",
    description:
      "Programme to reduce out-of-pocket expenditure for pregnant women and sick newborns using public health facilities.",
    benefits: [
      "Free delivery including caesarean section in public facilities",
      "Entitlements for sick newborns and infants under JSSK norms",
    ],
    eligibility: [
      "Pregnant women delivering in public health institutions",
      "Sick newborns and infants as covered by programme norms",
    ],
    requiredDocuments: [],
    applicationProcess: "Avail services at public health institutions.",
    website:
      "https://nhm.gov.in/index1.php?lang=1&level=3&sublinkid=842&lid=308",
    helpline: null,
    state: "India",
    image: null,
  },
  {
    name: "Pradhan Mantri Surakshit Matritva Abhiyan (PMSMA)",
    category: "MATERNITY",
    description:
      "Programme for assured, comprehensive and quality antenatal care on designated days.",
    benefits: [
      "Free antenatal check-ups at public facilities on designated PMSMA days",
      "Risk identification and referral",
    ],
    eligibility: [
      "Pregnant women using participating public health facilities",
    ],
    requiredDocuments: [],
    applicationProcess:
      "Visit a participating public health facility on the designated PMSMA day.",
    website: "https://pmsma.mohfw.gov.in/",
    helpline: null,
    state: "India",
    image: null,
  },
  {
    name: "eSanjeevani",
    category: "HEALTH",
    description:
      "National telemedicine service that enables remote doctor-to-patient and provider-to-provider consultations.",
    benefits: [
      "Teleconsultation through the official service",
      "Access to medical advice through participating health facilities",
    ],
    eligibility: [
      "Users of the official eSanjeevani service subject to platform availability",
    ],
    requiredDocuments: [],
    applicationProcess:
      "Use the official eSanjeevani portal or participating health facility.",
    website: "https://esanjeevani.mohfw.gov.in/",
    helpline: null,
    state: "India",
    image: null,
  },
  {
    name: "National Tuberculosis Elimination Programme (NTEP)",
    category: "HEALTH",
    description:
      "National programme for tuberculosis prevention, diagnosis, treatment and care.",
    benefits: [
      "Free TB diagnosis and treatment through programme services",
      "Patient support and notification services under applicable guidelines",
    ],
    eligibility: [
      "People requiring TB screening, diagnosis or treatment through public programme services",
    ],
    requiredDocuments: [],
    applicationProcess:
      "Visit a public health facility, TB unit or contact the programme through the official portal.",
    website: "https://tbcindia.gov.in/",
    helpline: null,
    state: "India",
    image: null,
  },
  {
    name: "National Programme for Prevention and Control of Non-Communicable Diseases (NP-NCD)",
    category: "HEALTH",
    description:
      "National programme for prevention, screening and management of common non-communicable diseases.",
    benefits: [
      "Screening and care services for common non-communicable diseases through public facilities",
      "Health promotion and referral services",
    ],
    eligibility: ["People using eligible public health services"],
    requiredDocuments: [],
    applicationProcess:
      "Approach a public health facility for screening and referral.",
    website:
      "https://nhm.gov.in/index1.php?lang=1&level=2&sublinkid=1048&lid=604",
    helpline: null,
    state: "India",
    image: null,
  },
  {
    name: "Rashtriya Bal Swasthya Karyakram (RBSK)",
    category: "CHILDCARE",
    description:
      "Child health screening and early intervention programme for children from birth to 18 years.",
    benefits: [
      "Screening for selected health conditions",
      "Early intervention and referral services",
    ],
    eligibility: [
      "Children from birth to 18 years through programme platforms",
    ],
    requiredDocuments: [],
    applicationProcess:
      "Access screening through Anganwadi centres, schools or public health teams.",
    website:
      "https://nhm.gov.in/index1.php?lang=1&level=4&sublinkid=1190&lid=583",
    helpline: null,
    state: "India",
    image: null,
  },
  {
    name: "Rashtriya Kishor Swasthya Karyakram (RKSK)",
    category: "CHILDCARE",
    description:
      "Adolescent health programme addressing nutrition, mental health, reproductive health and other priority areas.",
    benefits: [
      "Adolescent-friendly health services",
      "Counselling, referral and health education",
    ],
    eligibility: ["Adolescents using participating public health services"],
    requiredDocuments: [],
    applicationProcess:
      "Contact an Adolescent Friendly Health Clinic or public health facility.",
    website:
      "https://nhm.gov.in/index1.php?lang=1&level=3&sublinkid=1021&lid=391",
    helpline: null,
    state: "India",
    image: null,
  },
  {
    name: "National Programme for Health Care of the Elderly (NPHCE)",
    category: "SENIOR_CITIZEN",
    description:
      "Programme to provide accessible and affordable health care to older persons through public health facilities.",
    benefits: [
      "Geriatric care services at designated public facilities",
      "Referral support under programme norms",
    ],
    eligibility: [
      "Older persons accessing participating public health facilities",
    ],
    requiredDocuments: [],
    applicationProcess:
      "Visit a designated public health facility for geriatric services.",
    website:
      "https://nhm.gov.in/index1.php?lang=1&level=3&sublinkid=1125&lid=156",
    helpline: null,
    state: "India",
    image: null,
  },
  {
    name: "National Mental Health Programme (NMHP)",
    category: "MENTAL_HEALTH",
    description:
      "National programme for mental health promotion, treatment access and community-based services.",
    benefits: [
      "Mental health services through programme-supported public facilities",
      "Awareness and referral services",
    ],
    eligibility: [
      "People seeking mental health services at participating public facilities",
    ],
    requiredDocuments: [],
    applicationProcess:
      "Approach a public health facility or District Mental Health Programme service.",
    website: "https://mohfw.gov.in/",
    helpline: "14416",
    state: "India",
    image: null,
  },
  {
    name: "National Programme for Control of Blindness and Visual Impairment (NPCBVI)",
    category: "HEALTH",
    description:
      "National programme for prevention and control of blindness and visual impairment.",
    benefits: [
      "Eye screening and treatment support through programme services",
      "Cataract and visual impairment services under applicable norms",
    ],
    eligibility: ["People accessing participating public eye-care services"],
    requiredDocuments: [],
    applicationProcess: "Visit a public eye-care facility or programme camp.",
    website: "https://npcbvi.mohfw.gov.in/",
    helpline: null,
    state: "India",
    image: null,
  },
  {
    name: "National Programme for Prevention and Control of Deafness (NPPCD)",
    category: "DISABILITY",
    description:
      "Programme for prevention, early identification and management of hearing impairment.",
    benefits: [
      "Hearing screening and referral through participating public services",
      "Awareness and rehabilitation support under programme norms",
    ],
    eligibility: [
      "People requiring hearing-health services through public facilities",
    ],
    requiredDocuments: [],
    applicationProcess:
      "Visit a public health facility for screening or referral.",
    website: "https://nhm.gov.in/",
    helpline: null,
    state: "India",
    image: null,
  },
  {
    name: "National Viral Hepatitis Control Programme (NVHCP)",
    category: "HEALTH",
    description:
      "National programme for prevention and control of viral hepatitis, including testing and treatment support.",
    benefits: [
      "Viral hepatitis testing and treatment services through designated centres",
      "Counselling and referral",
    ],
    eligibility: [
      "People requiring viral hepatitis services at designated public facilities",
    ],
    requiredDocuments: [],
    applicationProcess:
      "Visit a designated public health facility or treatment centre.",
    website: "https://www.nvhep.org/",
    helpline: null,
    state: "India",
    image: null,
  },
  {
    name: "National Leprosy Eradication Programme (NLEP)",
    category: "HEALTH",
    description:
      "National programme for early detection, treatment and disability prevention related to leprosy.",
    benefits: [
      "Free multidrug therapy through public health services",
      "Diagnosis, treatment and disability-prevention support",
    ],
    eligibility: [
      "People with suspected or confirmed leprosy accessing public health services",
    ],
    requiredDocuments: [],
    applicationProcess:
      "Visit a public health facility for examination and treatment.",
    website: "https://dghs.mohfw.gov.in/",
    helpline: null,
    state: "India",
    image: null,
  },
  {
    name: "National Tobacco Control Programme (NTCP)",
    category: "HEALTH",
    description:
      "National programme for tobacco-control awareness, cessation support and enforcement activities.",
    benefits: [
      "Tobacco cessation support through participating services",
      "Awareness and counselling",
    ],
    eligibility: ["People seeking tobacco cessation support"],
    requiredDocuments: [],
    applicationProcess:
      "Contact a tobacco cessation centre or participating public health facility.",
    website: "https://ntcp.nhp.gov.in/",
    helpline: "1800-11-2356",
    state: "India",
    image: null,
  },
  {
    name: "Universal Immunization Programme (UIP)",
    category: "CHILDCARE",
    description:
      "National programme providing vaccines against vaccine-preventable diseases through the public health system.",
    benefits: [
      "Free routine immunisation as per the national immunisation schedule",
      "Vaccination at public health facilities and outreach sessions",
    ],
    eligibility: [
      "Eligible children and pregnant women as per the national immunisation schedule",
    ],
    requiredDocuments: [],
    applicationProcess:
      "Visit a public health facility, outreach session or immunisation site.",
    website: "https://www.mohfw.gov.in/",
    helpline: null,
    state: "India",
    image: null,
  },
  {
    name: "Mission Indradhanush",
    category: "CHILDCARE",
    description:
      "Immunisation initiative to improve coverage for children and pregnant women who are unvaccinated or partially vaccinated.",
    benefits: [
      "Targeted immunisation sessions for missed beneficiaries",
      "Support to improve routine immunisation coverage",
    ],
    eligibility: [
      "Children and pregnant women who missed routine vaccination as identified locally",
    ],
    requiredDocuments: [],
    applicationProcess:
      "Contact local ASHA, Anganwadi worker or public health facility.",
    website: "https://www.mohfw.gov.in/",
    helpline: null,
    state: "India",
    image: null,
  },
  {
    name: "Pradhan Mantri National Dialysis Programme (PMNDP)",
    category: "HEALTH",
    description:
      "Public health programme supporting dialysis services for patients with kidney disease.",
    benefits: [
      "Dialysis services at programme-supported public facilities under applicable norms",
    ],
    eligibility: ["Patients referred for dialysis at participating facilities"],
    requiredDocuments: [],
    applicationProcess:
      "Obtain referral and approach a participating public dialysis centre.",
    website: "https://nhm.gov.in/",
    helpline: null,
    state: "India",
    image: null,
  },
  {
    name: "Free Diagnostics Service Initiative",
    category: "HEALTH",
    description:
      "National Health Mission initiative to expand access to essential diagnostic services in public health facilities.",
    benefits: [
      "Free diagnostics services at participating public facilities as per local service availability",
    ],
    eligibility: ["People using participating public health facilities"],
    requiredDocuments: [],
    applicationProcess:
      "Use diagnostic services at a participating public health facility with a clinician referral where required.",
    website: "https://nhm.gov.in/",
    helpline: null,
    state: "India",
    image: null,
  },
  {
    name: "Makkalai Thedi Maruthuvam",
    category: "HEALTH",
    description:
      "Tamil Nadu programme that delivers selected health services closer to people, including doorstep services for eligible beneficiaries.",
    benefits: [
      "Community and doorstep health services under programme scope",
      "Screening, follow-up and medicine support as applicable",
    ],
    eligibility: [
      "Eligible Tamil Nadu residents identified by the public health system",
    ],
    requiredDocuments: [],
    applicationProcess:
      "Contact the local Health and Wellness Centre or Tamil Nadu public health system.",
    website: "https://tnhealth.tn.gov.in/",
    helpline: null,
    state: "Tamil Nadu",
    image: null,
  },
  {
    name: "Dr. Muthulakshmi Reddy Maternity Benefit Scheme",
    category: "MATERNITY",
    description:
      "Tamil Nadu maternity benefit scheme supporting eligible pregnant women and mothers under state guidelines.",
    benefits: [
      "Maternity benefit assistance as per Tamil Nadu scheme guidelines",
      "Maternal and child health support linked to programme conditions",
    ],
    eligibility: [
      "Eligible pregnant women and mothers in Tamil Nadu under current scheme rules",
    ],
    requiredDocuments: [],
    applicationProcess:
      "Register pregnancy through the Tamil Nadu public health system and follow local application guidance.",
    website: "https://picme.tn.gov.in/",
    helpline: null,
    state: "Tamil Nadu",
    image: null,
  },
  {
    name: "Varumun Kappom",
    category: "HEALTH",
    description:
      "Tamil Nadu preventive health-care initiative that conducts medical camps and referral services.",
    benefits: [
      "Health screening through camps",
      "Referral to public health services when needed",
    ],
    eligibility: ["Tamil Nadu residents attending notified camps"],
    requiredDocuments: [],
    applicationProcess: "Attend a notified Varumun Kappom health camp.",
    website: "https://tnhealth.tn.gov.in/",
    helpline: null,
    state: "Tamil Nadu",
    image: null,
  },
];

async function main() {
  await prisma.governmentScheme.deleteMany();
  const result = await prisma.governmentScheme.createMany({ data: schemes });
  console.log(`Seeded ${result.count} government health schemes.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
