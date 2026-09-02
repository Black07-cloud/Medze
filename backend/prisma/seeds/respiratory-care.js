const { makeArticle } = require('./_generator');

const topics = [
  'Asthma: Overview and Triggers',
  'COPD: Understanding Symptoms',
  'Maintaining Lung Health',
  'Breathing Exercises and Techniques',
  'Air Pollution and Respiratory Risk',
  'Recognizing Wheeze and Shortness of Breath',
  'Inhaler Basics and Technique',
  'Preventing Respiratory Infections',
  'When to Seek Urgent Care for Breathing Problems',
  'Allergic Rhinitis and Management',
  'Smoking and Lung Health',
  'Pulmonary Rehabilitation Principles',
  'Exercise with Respiratory Conditions',
  'Home Air Quality Tips',
  'Vaccination for Respiratory Protection',
];

const articles = topics.map((topic) => {
  const title = topic;
  const shortDescription = `Clear guidance on ${topic.toLowerCase()} including avoidance of triggers and supportive care.`;
  const overview = `This article provides evidence-based educational information about ${topic.toLowerCase()} for general audiences.`;
  const content = `Educational content about ${topic}, focusing on practical steps to reduce symptoms and improve quality of life.`;

  const symptoms = ['Cough', 'Wheezing', 'Shortness of breath', 'Chest tightness'];
  const riskFactors = ['Tobacco smoke', 'Occupational exposures', 'Air pollution', 'History of respiratory illness'];
  const prevention = ['Avoid smoking', 'Reduce exposure to pollutants', 'Follow vaccination recommendations'];
  const healthyDiet = ['Balanced diet to support overall health', 'Maintain healthy weight'];
  const lifestyleTips = ['Regular moderate exercise', 'Breathing exercises', 'Avoid known triggers'];
  const warningSigns = ['Sudden severe breathlessness', 'Blue lips or face', 'Difficulty speaking in full sentences'];
  const faqs = ['How do I know if I have asthma?', 'What can improve my inhaler technique?'];

  return makeArticle({
    title,
    categoryKey: 'RESPIRATORY_CARE',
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
