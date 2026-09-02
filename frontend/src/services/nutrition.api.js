import api from "./api";

export const getFoods = async (params = {}) => {
  const response = await api.get("/nutrition", { params });
  return response.data;
};

export const searchFoods = async (query) => {
  const response = await api.get("/nutrition/search", {
    params: { query },
  });
  return response.data;
};

export const filterFoods = async (params = {}) => {
  const response = await api.get("/nutrition/filter", {
    params,
  });
  return response.data;
};

export const getFoodById = async (id) => {
  const response = await api.get(`/nutrition/${id}`);
  return response.data;
};

export const getDietPlans = async (params = {}) => {
  const response = await api.get("/nutrition/diet-plans", {
    params,
  });

  return response.data;
};

export const searchDietPlans = async (query) => {
  const response = await api.get("/nutrition/diet-plans/search", {
    params: { query },
  });

  return response.data;
};

export const filterDietPlans = async (params = {}) => {
  const response = await api.get("/nutrition/diet-plans/filter", {
    params,
  });

  return response.data;
};

export const getDietPlanById = async (id) => {
  const response = await api.get(`/nutrition/diet-plans/${id}`);

  return response.data;
};

export const getRandomHealthTip = async () => {
  const response = await api.get("/nutrition/tips/random");

  return response.data;
};

export const getHealthTips = async (params = {}) => {
  const response = await api.get("/nutrition/tips", {
    params,
  });

  return response.data;
};



export const getHealthTipById = async (id) => {
  const response = await api.get(`/nutrition/tips/${id}`);

  return response.data;
};