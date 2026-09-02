import api from "./api";

export const getSchemes = async (params = {}) => {
  const response = await api.get("/schemes", {
    params,
  });

  return response.data;
};

export const searchSchemes = async (params = {}) => {
  const response = await api.get("/schemes/search", {
    params,
  });

  return response.data;
};

export const filterSchemes = async (params = {}) => {
  const response = await api.get("/schemes/filter", {
    params,
  });

  return response.data;
};

export const getSchemeById = async (id) => {
  const response = await api.get(`/schemes/${id}`);

  return response.data;
};