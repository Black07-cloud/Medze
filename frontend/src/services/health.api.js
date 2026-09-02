import api from "./api";

// Vitals
export const getVitals = async () => {
  const response = await api.get("/health/vitals");
  return response.data;
};

export const createVital = async (data) => {
  const response = await api.post("/health/vitals", data);
  return response.data;
};

export const getWaterToday = async () => {
  const response = await api.get("/health/water/today");
  return response.data;
};

export const getWaterGoal = async () => {
  const response = await api.get("/health/water/goal");
  return response.data;
};

export const setWaterGoal = async (dailyGoalMl) => {
  const response = await api.post("/health/water/goal", {
    dailyGoalMl,
  });

  return response.data;
};

export const addWater = async (amountMl) => {
  const response = await api.post("/health/water/log", {
    amountMl,
  });

  return response.data;
};

export const getWaterHistory = async () => {
  const response = await api.get(
    "/health/water/history?page=1&limit=10"
  );

  return response.data;
};

