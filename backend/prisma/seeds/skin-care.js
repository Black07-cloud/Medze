const { makeArticle } = require('./_generator');

const topics = [
  'Common Acne: Causes and Care',
  'Dry Skin: Skin Barrier and Moisturizers',
  'Sun Protection and SPF Basics',
  'Skin Hygiene and Gentle Cleansing',
  'Recognizing Eczema',
  'Managing Oily Skin',
  'When to See a Dermatologist',
  'Skin Changes with Aging',
  'Rashes: When to Seek Care',
  'Preventing Skin Infections',
  'Skin Allergies and Contact Dermatitis',
  'Basic Wound Care',
  'Hydration and Skin Health',
  'Role of Nutrition in Skin',
  'Choosing Over-the-Counter Products Wisely',
];

const articles = topics.map((topic) => {
  const title = topic;
  const shortDescription = `Practical, non-prescriptive guidance on ${topic.toLowerCase()} to support daily skin care.`;
  const overview = `This article explains ${topic.toLowerCase()} and offers safe self-care measures.`;
  const content = `Educational content about ${topic}, focusing on prevention and sensible product use.`;

  const symptoms = ['Redness', 'Itching', 'Dry patches', 'Pustules or pimples'];
  const riskFactors = ['Family history', 'Allergen exposure', 'Harsh soaps', 'Hot showers'];
  const prevention = ['Use gentle cleansers', 'Apply sunscreen daily', 'Moisturize regularly'];
  const healthyDiet = ['Hydrating foods', 'Omega-3 rich foods', 'Limit high-sugar processed foods'];
  const lifestyleTips = ['Avoid excessive sun exposure', 'Pat skin dry instead of rubbing', 'Choose fragrance-free products if sensitive'];
  const warningSigns = ['Rapidly spreading rash', 'Signs of infection (pus, fever)', 'Severe swelling or breathing difficulty'];
  const faqs = ['How to choose a sunscreen?', 'Are over-the-counter acne products safe?'];

  return makeArticle({
    title,
    categoryKey: 'SKIN_CARE',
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
