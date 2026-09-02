const { makeArticle } = require('./_generator');

const topics = [
  'Understanding Stress and Coping',
  'Anxiety: Signs and Self-care',
  'Depression Awareness and Support',
  'Emotional Wellbeing Practices',
  'Mindfulness and Meditation Basics',
  'Sleep and Mental Health',
  'When to Seek Professional Help',
  'Supporting Someone with Mental Health Needs',
  'Breathing Exercises for Calm',
  'Managing Work-related Stress',
  'Substance Use and Mental Health',
  'Building Resilience',
  'Social Support and Relationships',
  'Youth Mental Health Signs',
  'Mental Health Stigma and Help-seeking',
  'Self-care During Difficult Times',
  'Relaxation Techniques',
  'Early Warning Signs of Crisis',
  'Community Resources and Hotlines',
  'Lifestyle Habits that Support Mental Health',
];

const articles = topics.map((topic) => {
  const title = topic;
  const shortDescription = `Practical, non-judgmental guidance on ${topic.toLowerCase()} for general wellbeing.`;
  const overview = `This article offers approachable strategies for ${topic.toLowerCase()} and highlights when to seek help.`;
  const content = `Accessible information about ${topic}, with simple self-care steps and resources.`;

  const symptoms = ['Persistent low mood', 'Excessive worry', 'Changes in sleep or appetite', 'Difficulty concentrating'];
  const riskFactors = ['Stressful life events', 'Chronic illness', 'Social isolation', 'Family history of mental illness'];
  const prevention = ['Maintain social connections', 'Healthy sleep and activity routines', 'Stress reduction practices'];
  const healthyDiet = ['Regular meals', 'Reduce excessive caffeine and alcohol', 'Balanced nutrient intake'];
  const lifestyleTips = ['Regular exercise', 'Mindfulness or meditation', 'Set realistic goals', 'Seek social support'];
  const warningSigns = ['Thoughts of self-harm', 'Severe functional decline', 'Inability to care for self'];
  const faqs = ['How do I find a mental health professional?', 'What self-help strategies are effective?'];

  return makeArticle({
    title,
    categoryKey: 'MENTAL_HEALTH',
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
