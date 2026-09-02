"use strict";

// Return static categories to match Prisma enum
const categories = [
  { key: "WOMENS_CARE", title: "Women's Care" },
  { key: "CHILD_CARE", title: "Child Care" },
  { key: "DIABETES_CARE", title: "Diabetes Care" },
  { key: "HEART_CARE", title: "Heart Care" },
  { key: "ELDER_CARE", title: "Elder Care" },
  { key: "MENTAL_HEALTH", title: "Mental Health" },
  { key: "RESPIRATORY_CARE", title: "Respiratory Care" },
  { key: "BONE_JOINT_CARE", title: "Bone & Joint Care" },
  { key: "EYE_CARE", title: "Eye Care" },
  { key: "DENTAL_CARE", title: "Dental Care" },
  { key: "SKIN_CARE", title: "Skin Care" },
  { key: "IMMUNITY_CARE", title: "Immunity Care" },
  { key: "FITNESS_LIFESTYLE", title: "Fitness & Lifestyle" },
  { key: "SLEEP_CARE", title: "Sleep Care" },
];

const getCategories = async () => {
  return categories;
};

module.exports = { getCategories };
