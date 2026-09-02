const { makeArticle } = require('./_generator');

const topics = [
  'Healthy Aging: Key Principles',
  'Bone Health and Osteoporosis Prevention',
  'Arthritis: Living Well',
  'Memory Care and Cognitive Health',
  'Fall Prevention at Home',
  'Nutrition for Older Adults',
  'Importance of Regular Checkups',
  'Medication Safety and Review',
  'Managing Chronic Conditions',
  'Social Connectedness and Mental Health',
  'Maintaining Mobility and Strength',
  'Hearing and Vision Care',
  'Sleep Changes with Age',
  'Hydration and Older Adults',
  'Oral Health in Older Adults',
  'Recognizing Delirium vs Dementia',
  'Caregiver Support and Resources',
  'Exercise Guidelines for Seniors',
  'Preventing Pressure Sores',
  'Advanced Care Planning Basics',
];

const articles = topics.map((topic) => {
  const title = topic;
  const shortDescription = `Evidence-based guidance on ${topic.toLowerCase()} for older adults and caregivers.`;
  const overview = `This article provides practical steps to support health, independence, and safety in later life.`;
  const content = `Key educational content about ${topic}, including prevention, home strategies, and when to seek professional help.`;

  const symptoms = ['Unexplained weight loss', 'New mobility difficulties', 'Confusion', 'Falls'];
  const riskFactors = ['Multiple chronic conditions', 'Poor nutrition', 'Social isolation', 'Polypharmacy'];
  const prevention = ['Regular physical activity', 'Bone-strengthening nutrition', 'Home safety assessments', 'Medication reviews'];
  const healthyDiet = ['Calcium and vitamin D rich foods', 'Protein for muscle maintenance', 'Hydration'];
  const lifestyleTips = ['Balance and strength exercises', 'Stay socially active', 'Manage chronic conditions with provider support'];
  const warningSigns = ['Frequent falls', 'Sudden confusion', 'Rapid decline in function'];
  const faqs = ['How can I reduce fall risk at home?', 'What screenings are recommended for older adults?'];

  return makeArticle({
    title,
    categoryKey: 'ELDER_CARE',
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
