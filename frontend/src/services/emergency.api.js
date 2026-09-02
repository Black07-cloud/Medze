import api from "./api";

// =========================================================
// EMERGENCY CONTACTS
// =========================================================

export const getEmergencyContacts = async () => {
  const response = await api.get(
    "/emergency/contacts"
  );

  return response.data;
};

export const getEmergencyContactById = async (
  id
) => {
  const response = await api.get(
    `/emergency/contacts/${id}`
  );

  return response.data;
};

export const addEmergencyContact = async (
  data
) => {
  const response = await api.post(
    "/emergency/contacts",
    data
  );

  return response.data;
};

export const updateEmergencyContact = async (
  id,
  data
) => {
  const response = await api.put(
    `/emergency/contacts/${id}`,
    data
  );

  return response.data;
};

export const deleteEmergencyContact = async (
  id
) => {
  const response = await api.delete(
    `/emergency/contacts/${id}`
  );

  return response.data;
};

// =========================================================
// SOS
// =========================================================

export const triggerSOS = async (data) => {
  const response = await api.post(
    "/emergency/sos",
    data
  );

  return response.data;
};

export const cancelSOS = async (id) => {
  const response = await api.put(
    `/emergency/sos/${id}/cancel`
  );

  return response.data;
};

export const getSOSHistory = async (
  params = {}
) => {
  const response = await api.get(
    "/emergency/sos/history",
    {
      params,
    }
  );

  return response.data;
};

export const getSOSById = async (id) => {
  const response = await api.get(
    `/emergency/sos/${id}`
  );

  return response.data;
};