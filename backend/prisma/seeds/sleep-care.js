const { makeArticle } = require('./_generator');

const topics = [
  'Sleep Hygiene Basics',
  'Healthy Sleep Routine',
  'Recognizing Insomnia',
  'Sleep and Mental Health',
  'Sleep Environment Optimization',
  'Napping: Benefits and Limits',
  'Lifestyle Factors That Affect Sleep',
  'When to Seek Help for Sleep Problems',
  'Sleep and Aging',
  'Sleep-disordered Breathing Awareness',
  'Relaxation Techniques for Sleep',
  'Caffeine and Sleep',
  'Technology and Sleep Hygiene',
  'Exercise and Sleep Quality',
  'Travel and Jet Lag Tips',
];

const articles = topics.map((topic) => {
  const title = topic;
  const shortDescription = `Practical, evidence-based advice on ${topic.toLowerCase()} to support restorative sleep.`;
  const overview = `This article provides strategies to improve sleep and identifies common contributing factors to poor sleep.`;
  const content = `Education about ${topic} with suggestions for improving routines and sleep environment.`;

  const symptoms = ['Difficulty falling asleep', 'Waking frequently', 'Daytime sleepiness', 'Poor concentration'];
  const riskFactors = ['Irregular schedules', 'Excessive caffeine', 'Stress', 'Poor sleep environment'];
  const prevention = ['Keep a regular sleep schedule', 'Limit screens before bed', 'Create a comfortable sleep environment'];
  const healthyDiet = ['Avoid heavy meals late at night', 'Limit alcohol near bedtime'];
  const lifestyleTips = ['Wind-down routine', 'Manage caffeine intake', 'Exercise earlier in the day'];
  const warningSigns = ['Excessive daytime sleepiness', 'Loud habitual snoring with pauses in breathing'];
  const faqs = ['How many hours of sleep do adults need?', 'When should I see a sleep specialist?'];

  return makeArticle({
    title,
    categoryKey: 'SLEEP_CARE',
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
