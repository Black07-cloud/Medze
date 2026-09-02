const { makeArticle } = require('./_generator');

const topics = [
  'Oral Hygiene Basics',
  'Tooth Decay: Causes and Prevention',
  'Gum Disease: Recognition and Care',
  'Proper Brushing and Flossing Techniques',
  'Dietary Habits That Protect Teeth',
  'Teeth and Pregnancy',
  'Sealants and Fluoride: Benefits',
  'Children’s Dental Checkups',
  'Recognizing Dental Infections',
  'Oral Health and Systemic Health',
  'Dry Mouth and Oral Health',
  'When to See a Dentist',
  'Mouthguards for Sports',
  'Smoking and Oral Cancer Risk',
  'Denture Care Basics',
];

const articles = topics.map((topic) => {
  const title = topic;
  const shortDescription = `Practical advice on ${topic.toLowerCase()} to help maintain oral health.`;
  const overview = `This article covers ${topic.toLowerCase()} with prevention tips and guidance for dental checkups.`;
  const content = `Educational information about ${topic}, focusing on routine care and recognized warning signs.`;

  const symptoms = ['Tooth pain', 'Bleeding gums', 'Bad breath', 'Loose teeth'];
  const riskFactors = ['Poor oral hygiene', 'High sugar intake', 'Tobacco use', 'Dry mouth'];
  const prevention = ['Brush twice daily', 'Floss daily', 'Reduce sugary snacks', 'Regular dental visits'];
  const healthyDiet = ['Limit sugary drinks', 'Include calcium-rich foods', 'Eat fibrous fruits and vegetables'];
  const lifestyleTips = ['Avoid tobacco', 'Use fluoride toothpaste', 'Wear mouthguard during sports'];
  const warningSigns = ['Persistent toothache', 'Swelling', 'Blood in saliva', 'Difficulty swallowing'];
  const faqs = ['How often should I brush and floss?', 'When should my child see a dentist?'];

  return makeArticle({
    title,
    categoryKey: 'DENTAL_CARE',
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
