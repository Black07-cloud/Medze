const { makeArticle } = require('./_generator');

const topics = [
  'Eye Hygiene and Daily Care',
  'Digital Eye Strain: Prevention',
  'Cataract Awareness: Signs and Care',
  'Glaucoma: Early Detection',
  'Protecting Eyes from UV Light',
  'When to Have an Eye Exam',
  'Common Conjunctivitis (Pink Eye)',
  'Dry Eye: Causes and Relief',
  'Eye Safety at Work and Home',
  'Children’s Eye Health',
  'Vision Changes with Age',
  'Contact Lens Care Basics',
  'Nutrition for Eye Health',
  'Recognizing Sudden Vision Loss',
  'Managing Glasses and Prescriptions',
];

const articles = topics.map((topic) => {
  const title = topic;
  const shortDescription = `Helpful information on ${topic.toLowerCase()} and steps to maintain good vision.`;
  const overview = `This article provides practical guidance about ${topic.toLowerCase()} relevant to general audiences.`;
  const content = `Educational content about ${topic}, including prevention, routine care, and when to seek evaluation.`;

  const symptoms = ['Blurred vision', 'Eye pain', 'Redness', 'Excessive tearing', 'Floaters or flashes'];
  const riskFactors = ['Age', 'Family history', 'Diabetes', 'Prolonged screen use'];
  const prevention = ['Regular eye exams', 'Protective eyewear', 'Manage chronic conditions like diabetes'];
  const healthyDiet = ['Leafy greens', 'Omega-3 fatty acids', 'Vitamins A and C rich foods'];
  const lifestyleTips = ['Follow the 20-20-20 rule for screens', 'Wear sunglasses with UV protection'];
  const warningSigns = ['Sudden vision loss', 'Severe eye pain', 'Floaters accompanied by flashes'];
  const faqs = ['How often should I have an eye exam?', 'Can diet affect my vision?'];

  return makeArticle({
    title,
    categoryKey: 'EYE_CARE',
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
