const { makeArticle } = require('./_generator');

const topics = [
  'Newborn Care: First Weeks',
  'Breastfeeding and Feeding',
  'Safe Sleep for Infants',
  'Child Nutrition: Introducing Solids',
  'Vaccination Basics and Schedule',
  'Growth Milestones: What to Expect',
  'Common Childhood Illnesses: Fever and Colds',
  'Oral Health for Children',
  'Child Hygiene and Handwashing',
  'Recognizing Dehydration',
  'Child Development: Social and Language',
  'Preventing Accidents in the Home',
  'Allergies in Children',
  'Healthy Sleep Habits for Children',
  'Nutrition for Toddlers',
  'Managing Common Rashes',
  'When to Seek Care for Breathing Problems',
  'Child Mental Health: Early Signs',
  'Encouraging Physical Activity',
  'Screen Time Guidelines for Kids',
];

const articles = topics.map((topic) => {
  const title = topic;
  const shortDescription = `Practical, evidence-based guidance on ${topic.toLowerCase()} for parents and caregivers.`;
  const overview = `This article outlines essential information about ${topic.toLowerCase()} with tips for everyday care and safety.`;
  const content = `Key points about ${topic} include routine care steps, signs to watch for, and simple home measures that support healthy development.`;

  const symptoms = ['Difficulty feeding', 'High or persistent fever', 'Labored breathing', 'Lethargy', 'Poor urine output'];
  const riskFactors = ['Prematurity', 'Low birth weight', 'Lack of immunization', 'Poor sanitation'];
  const prevention = ['Follow vaccination schedule', 'Practice hand hygiene', 'Safe sleep practices', 'Supervise around water and stairs'];
  const healthyDiet = ['Breastmilk or formula for infants', 'Introduce iron-rich solids', 'Offer diverse fruits and vegetables'];
  const lifestyleTips = ['Establish routines', 'Encourage play and physical activity', 'Limit sugary foods and drinks'];
  const warningSigns = ['Breathing difficulty', 'High fever (>38°C in infants)', 'Persistent vomiting', 'Dehydration signs'];
  const faqs = ['When should my child see a doctor?', 'How do I know if my child is dehydrated?', 'What vaccinations are essential?'];

  return makeArticle({
    title,
    categoryKey: 'CHILD_CARE',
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
