const { makeArticle } = require('./_generator');

const topics = [
  'Principles of a Strong Immune System',
  'Nutrition for Immune Support',
  'Sleep and Immunity',
  'Vaccination Basics',
  'Hygiene to Reduce Infection Risk',
  'Stress and Immune Function',
  'When Immunity is Compromised',
  'Healthy Habits for Seasonal Illnesses',
  'Hydration and Immunity',
  'Role of Physical Activity',
  'Supplements: Evidence and Limits',
  'Managing Chronic Conditions that Affect Immunity',
  'Handwashing Techniques',
  'Respiratory Etiquette',
  'Community-level Prevention Measures',
];

const articles = topics.map((topic) => {
  const title = topic;
  const shortDescription = `Evidence-informed tips to support general immune health and reduce infection risk.`;
  const overview = `This article describes practical measures that support immunity and common misconceptions about immune-boosting products.`;
  const content = `Educational content about ${topic}, emphasizing everyday habits and evidence-based measures.`;

  const symptoms = ['Frequent infections', 'Slow recovery from illness', 'Unusual fatigue'];
  const riskFactors = ['Chronic disease', 'Poor nutrition', 'Poor sleep', 'High stress'];
  const prevention = ['Vaccination as recommended', 'Hand hygiene', 'Avoid close contact when ill'];
  const healthyDiet = ['Diverse fruits and vegetables', 'Adequate protein', 'Limit excessive sugars'];
  const lifestyleTips = ['Regular sleep schedule', 'Moderate exercise', 'Stress management'];
  const warningSigns = ['Recurrent or severe infections', 'Unexplained weight loss', 'Signs of immune suppression'];
  const faqs = ['Do supplements boost immunity?', 'How much sleep supports immunity?'];

  return makeArticle({
    title,
    categoryKey: 'IMMUNITY_CARE',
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
