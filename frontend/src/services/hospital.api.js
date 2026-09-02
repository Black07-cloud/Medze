import api from "./api";

export const getHospitals = async () => {
  const response = await api.get("/hospitals");
  return response.data;
};

export const getHospitalById = async (id) => {
  const response = await api.get(`/hospitals/${id}`);
  return response.data;
};