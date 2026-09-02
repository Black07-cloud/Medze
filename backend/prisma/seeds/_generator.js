const DISCLAIMER = '\n\nDisclaimer: This article is for educational purposes only. It does not replace professional medical advice. Consult a qualified healthcare professional for personal health concerns.';

function estimateReadingTime(text) {
  const words = text.split(/\s+/).length;
  return Math.max(3, Math.round(words / 200));
}

function makeArticle({ title, categoryKey, shortDescription, overview, content, symptoms, riskFactors, prevention, healthyDiet, lifestyleTips, warningSigns, faqs, image = null }) {
  const fullContent = `${content}${DISCLAIMER}`;
  return {
    title,
    category: categoryKey,
    shortDescription,
    overview,
    content: fullContent,
    symptoms,
    riskFactors,
    prevention,
    healthyDiet,
    lifestyleTips,
    warningSigns,
    faqs,
    image,
    estimatedReadingTime: estimateReadingTime(content),
  };
}

module.exports = { makeArticle };
