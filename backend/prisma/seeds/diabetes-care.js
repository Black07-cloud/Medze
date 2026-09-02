const { makeArticle } = require('./_generator');

const topics = [
  'Understanding Type 2 Diabetes',
  'Recognizing Diabetes Symptoms',
  'Risk Factors for Diabetes',
  'Blood Sugar Monitoring Basics',
  'Healthy Eating for Blood Sugar Control',
  'Physical Activity and Diabetes Prevention',
  'Foot Care for People with Diabetes',
  'Eye Health and Diabetes',
  'Preventing Hypoglycemia',
  'Diabetes and Heart Health',
  'Gestational Diabetes Overview',
  'Medication Adherence and Lifestyle',
  'Understanding HbA1c',
  'Dietary Carbohydrate Basics',
  'Alcohol and Blood Sugar',
  'Stress Management and Glucose',
  'Recognizing Diabetic Foot Problems',
  'Healthy Weight and Metabolic Health',
  'When to Seek Medical Help',
  'Living Well with Diabetes: Practical Tips',
];

const articles = topics.map((topic) => {
  const title = topic;
  const shortDescription = `Clear, evidence-informed guidance on ${topic.toLowerCase()} for people and caregivers.`;
  const overview = `This article explains key concepts about ${topic.toLowerCase()} and practical steps to reduce risk and manage health.`;
  const content = `Important information on ${topic}, including basic physiology, lifestyle strategies, and when to consult healthcare professionals.`;

  const symptoms = ['Increased thirst', 'Frequent urination', 'Unexplained weight loss', 'Fatigue', 'Blurred vision'];
  const riskFactors = ['Overweight/obesity', 'Family history', 'Physical inactivity', 'Unhealthy diet', 'Older age'];
  const prevention = ['Maintain healthy weight', 'Regular physical activity', 'Balanced diet with low refined carbs', 'Regular health checks'];
  const healthyDiet = ['Vegetables and whole grains', 'Lean proteins', 'Limit sugary beverages', 'Portion control'];
  const lifestyleTips = ['Aim for 150 minutes of moderate activity per week', 'Avoid smoking', 'Manage stress', 'Regular foot checks'];
  const warningSigns = ['Persistent high blood sugar readings', 'Non-healing foot sores', 'Sudden vision changes'];
  const faqs = ['What is a healthy HbA1c target?', 'How often should I check my blood sugar?', 'What lifestyle changes help prevent diabetes?'];

  return makeArticle({
    title,
    categoryKey: 'DIABETES_CARE',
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
