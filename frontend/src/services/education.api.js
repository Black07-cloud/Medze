import api from "./api";

export const getEducationCategories = async () => {
  const response = await api.get("/education/categories");
  return response.data;
};

export const getEducationArticles = async (params = {}) => {
  const response = await api.get("/education", {
    params,
  });

  return response.data;
};

export const searchEducationArticles = async (query) => {
  const response = await api.get("/education/search", {
    params: { query },
  });

  return response.data;
};

export const filterEducationArticles = async (category) => {
  const response = await api.get("/education/filter", {
    params: { category },
  });

  return response.data;
};

export const getEducationArticleById = async (id) => {
  const response = await api.get(`/education/${id}`);
  return response.data;
};