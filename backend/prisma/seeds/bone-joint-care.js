const { makeArticle } = require('./_generator');

const topics = [
  'Osteoporosis: Bone Health Basics',
  'Understanding Arthritis',
  'Calcium and Vitamin D for Bone Strength',
  'Joint-Friendly Exercises',
  'Preventing Falls and Fractures',
  'Weight Management and Joint Health',
  'Managing Joint Pain at Home',
  'When to See a Specialist for Joint Issues',
  'Workplace Ergonomics for Joint Health',
  'Footwear and Joint Support',
  'Role of Physical Therapy',
  'Anti-inflammatory Lifestyle Measures',
  'Recognizing Inflammatory Arthritis',
  'Bone Health Across the Lifespan',
  'Supplements: What the Evidence Says',
];

const articles = topics.map((topic) => {
  const title = topic;
  const shortDescription = `Practical information on ${topic.toLowerCase()} with prevention and self-care guidance.`;
  const overview = `This article offers evidence-informed tips for bone and joint health.`;
  const content = `Educational guidance about ${topic}, focusing on safe activity, nutrition, and when to seek assessment.`;

  const symptoms = ['Joint pain', 'Stiffness', 'Reduced range of motion', 'Swelling'];
  const riskFactors = ['Older age', 'Family history', 'Prior injuries', 'Sedentary lifestyle'];
  const prevention = ['Regular weight-bearing exercise', 'Adequate calcium and vitamin D', 'Maintain healthy weight'];
  const healthyDiet = ['Dairy or fortified alternatives', 'Leafy greens', 'Protein to support muscle'];
  const lifestyleTips = ['Strength and balance exercises', 'Use of assistive devices as needed', 'Pacing activities to avoid flare-ups'];
  const warningSigns = ['Severe acute joint swelling', 'Sudden inability to bear weight', 'Signs of infection'];
  const faqs = ['When is imaging recommended?', 'What non-drug approaches help joint pain?'];

  return makeArticle({
    title,
    categoryKey: 'BONE_JOINT_CARE',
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
