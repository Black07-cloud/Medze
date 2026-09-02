const { makeArticle } = require('./_generator');

const topics = [
  'Understanding Heart Disease',
  'High Blood Pressure: What It Means',
  'Cholesterol and Heart Health',
  'Heart Healthy Diet Principles',
  'Exercise for a Healthy Heart',
  'Recognizing Heart Attack Warning Signs',
  'Preventing Heart Disease',
  'Managing Blood Pressure',
  'Cardiovascular Risk Factors',
  'Smoking Cessation and Heart Health',
  'Salt and Blood Pressure',
  'Diabetes and Heart Disease Link',
  'Stress, Sleep and Heart Health',
  'Heart-Healthy Cooking Tips',
  'When to Seek Emergency Care',
  'Understanding Cholesterol Tests',
  'Physical Activity Recommendations',
  'Healthy Weight and Cardiovascular Risk',
  'Heart Disease Prevention Across Lifespan',
  'Medication Basics for Heart Conditions',
];

const articles = topics.map((topic) => {
  const title = topic;
  const shortDescription = `Practical information on ${topic.toLowerCase()} with prevention and lifestyle advice.`;
  const overview = `This article covers ${topic.toLowerCase()} to help readers understand risk and supportive measures.`;
  const content = `Key educational points about ${topic}, emphasizing healthy behaviors and when to consult clinicians.`;

  const symptoms = ['Chest pain or discomfort', 'Shortness of breath', 'Palpitations', 'Unexplained fatigue'];
  const riskFactors = ['High blood pressure', 'High cholesterol', 'Smoking', 'Diabetes', 'Family history'];
  const prevention = ['Healthy diet low in saturated fat', 'Regular physical activity', 'Avoid tobacco', 'Maintain healthy weight'];
  const healthyDiet = ['Fruits, vegetables, whole grains', 'Limit processed and fried foods', 'Choose lean proteins and legumes'];
  const lifestyleTips = ['Aim for regular aerobic activity', 'Manage stress', 'Limit alcohol', 'Regular health checks'];
  const warningSigns = ['Chest pressure or squeezing', 'Sudden fainting', 'Severe shortness of breath'];
  const faqs = ['When should I see a doctor for chest pain?', 'How often should I check my blood pressure?'];

  return makeArticle({
    title,
    categoryKey: 'HEART_CARE',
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
