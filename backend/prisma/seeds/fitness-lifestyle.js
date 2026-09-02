const { makeArticle } = require('./_generator');

const topics = [
  'Walking for Health',
  'Running Safely: Basics',
  'Yoga for Flexibility and Strength',
  'Stretching Routines',
  'Designing a Daily Exercise Habit',
  'Strength Training for Beginners',
  'Cardiovascular Fitness Tips',
  'Incorporating Activity into Busy Days',
  'Healthy Habits and Behavior Change',
  'Time-efficient Workouts',
  'Posture and Core Strength',
  'Physical Activity for Mental Health',
  'Hydration and Exercise',
  'Exercise Safety and Warming Up',
  'Staying Motivated for Long-term Change',
  'Active Aging and Fitness',
  'Choosing Shoes and Equipment',
  'Exercise and Chronic Disease Prevention',
  'Group Exercise Benefits',
  'Tracking Progress Safely',
];

const articles = topics.map((topic) => {
  const title = topic;
  const shortDescription = `Practical guidance on ${topic.toLowerCase()} to support sustainable activity and wellbeing.`;
  const overview = `This article outlines safe, evidence-based recommendations for ${topic.toLowerCase()}.`;
  const content = `Educational advice about ${topic}, focusing on gradual progress, safety, and realistic goals.`;

  const symptoms = ['Exercise-related pain', 'Dizziness during activity', 'Excessive shortness of breath'];
  const riskFactors = ['Sedentary lifestyle', 'Uncontrolled chronic disease', 'Poor technique'];
  const prevention = ['Start slowly', 'Consult healthcare provider if chronic disease present', 'Use proper footwear'];
  const healthyDiet = ['Fuel before longer activity with carbohydrates', 'Include protein for recovery', 'Stay hydrated'];
  const lifestyleTips = ['Schedule activity like an appointment', 'Mix aerobic and strength training', 'Prioritize sleep for recovery'];
  const warningSigns = ['Chest pain', 'Fainting', 'Sudden severe breathlessness'];
  const faqs = ['How much exercise do I need per week?', 'Is it safe to start exercising after illness?'];

  return makeArticle({
    title,
    categoryKey: 'FITNESS_LIFESTYLE',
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
