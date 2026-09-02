const { makeArticle } = require("./_generator");

const topics = [
  "Menstrual Health",
  "Polycystic Ovary Syndrome (PCOS) — Basics",
  "Pregnancy Care — Early Pregnancy",
  "Pregnancy Care — Nutrition and Monitoring",
  "Postpartum Care and Recovery",
  "Breast Health — Self Awareness",
  "Cervical Health and Screening",
  "Menopause — Managing Symptoms",
  "Women’s Nutrition Across Life Stages",
  "Contraception Basics",
  "Premenstrual Syndrome (PMS)",
  "Endometriosis — Awareness",
  "Fertility Basics and When to Seek Help",
  "Pregnancy Exercise Guidelines",
  "Postpartum Mental Health",
  "Breastfeeding Fundamentals",
  "Pelvic Floor Health",
  "Gynecologic Cancer Awareness",
  "Healthy Weight and Women’s Health",
  "Sexual Health and Consent",
];

const articles = topics.map((topic, idx) => {
  const title = `${topic}`;
  const shortDescription = `An accessible guide to ${topic.toLowerCase()}, including signs, prevention, and practical self-care.`;
  const overview = `This article explains ${topic.toLowerCase()} and provides evidence-informed advice for awareness and self-care.`;
  const content = `What is ${topic}?
\n${topic} affects many people and can involve a range of physical and emotional symptoms. This article describes common features, when to seek care, and supportive measures.`;

  const symptoms = (function () {
    if (topic.includes("Menstrual") || topic.includes("PMS"))
      return ["Irregular periods", "Heavy bleeding", "Cramping (dysmenorrhea)"];
    if (topic.includes("PCOS"))
      return [
        "Irregular cycles",
        "Excess hair growth",
        "Acne",
        "Difficulty conceiving",
      ];
    if (topic.includes("Pregnancy"))
      return [
        "Nausea",
        "Fatigue",
        "Breast tenderness",
        "Fetal movement (later)",
      ];
    if (topic.includes("Postpartum"))
      return ["Mood changes", "Fatigue", "Breastfeeding difficulties"];
    if (topic.includes("Breast"))
      return ["Lump or thickening", "Nipple changes", "Breast pain"];
    return ["Symptom varies by condition"];
  })();

  const riskFactors = [
    "Age",
    "Family history",
    "Lifestyle factors (smoking, alcohol)",
    "Underlying medical conditions",
  ];
  const prevention = [
    "Maintain healthy weight",
    "Balanced diet",
    "Regular check-ups and screenings",
    "Practice safe sex",
  ];
  const healthyDiet = [
    "Plenty of fruits and vegetables",
    "Whole grains",
    "Lean proteins",
    "Adequate iron and folate for reproductive years",
  ];
  const lifestyleTips = [
    "Regular physical activity",
    "Stress management",
    "Sleep hygiene",
    "Avoid tobacco and limit alcohol",
  ];
  const warningSigns = [
    "Severe or sudden pain",
    "Very heavy bleeding",
    "High fever",
    "Signs of infection or severe mood changes",
  ];
  const faqs = [
    `When should I see a doctor about ${topic.toLowerCase()}?`,
    "How often should I have screening tests?",
    "What lifestyle changes help?",
  ];

  return makeArticle({
    title,
    categoryKey: "WOMENS_CARE",
    shortDescription,
    overview,
    content,
    symptoms,
    riskFactors,
    prevention,
    healthyDiet,
    lifestyleTips,
    warningSigns,
    faqs,
  });
});

module.exports = articles;
