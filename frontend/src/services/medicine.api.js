import api from "./api";

// =========================================================
// MEDICINE CATALOGUE
// =========================================================

export const getMedicines = async (params = {}) => {
  const response = await api.get("/medicines", {
    params,
  });

  return response.data;
};

export const searchMedicines = async (
  query,
  params = {}
) => {
  const response = await api.get(
    "/medicines/search",
    {
      params: {
        query,
        ...params,
      },
    }
  );

  return response.data;
};

export const searchMedicinesByDisease = async (
  query,
  params = {}
) => {
  const response = await api.get(
    "/medicines/disease",
    {
      params: {
        query,
        ...params,
      },
    }
  );

  return response.data;
};

export const filterMedicines = async (
  params = {}
) => {
  const response = await api.get(
    "/medicines/filter",
    {
      params,
    }
  );

  return response.data;
};

export const getMedicineById = async (id) => {
  const response = await api.get(
    `/medicines/${id}`
  );

  return response.data;
};

// =========================================================
// MY MEDICINES
// =========================================================

export const getMyMedicines = async (
  active = true
) => {
  const response = await api.get(
    "/medicines/my",
    {
      params: {
        active,
      },
    }
  );

  return response.data;
};

export const addMyMedicine = async (data) => {
  const response = await api.post(
    "/medicines/my",
    data
  );

  return response.data;
};

export const getMyMedicineById = async (id) => {
  const response = await api.get(
    `/medicines/my/${id}`
  );

  return response.data;
};

export const updateMyMedicine = async (
  id,
  data
) => {
  const response = await api.patch(
    `/medicines/my/${id}`,
    data
  );

  return response.data;
};

export const removeMyMedicine = async (id) => {
  const response = await api.delete(
    `/medicines/my/${id}`
  );

  return response.data;
};

// =========================================================
// REMINDERS
// =========================================================

export const addMedicineReminder = async (
  medicineId,
  data
) => {
  const response = await api.post(
    `/medicines/my/${medicineId}/reminders`,
    data
  );

  return response.data;
};

export const updateMedicineReminder = async (
  medicineId,
  reminderId,
  data
) => {
  const response = await api.patch(
    `/medicines/my/${medicineId}/reminders/${reminderId}`,
    data
  );

  return response.data;
};

export const deleteMedicineReminder = async (
  medicineId,
  reminderId
) => {
  const response = await api.delete(
    `/medicines/my/${medicineId}/reminders/${reminderId}`
  );

  return response.data;
};

// =========================================================
// MEDICINE DASHBOARD
// =========================================================

export const getMedicineDashboard = async (
  date
) => {
  const response = await api.get(
    "/medicines/my/dashboard",
    {
      params: date ? { date } : {},
    }
  );

  return response.data;
};

export const getTodaysMedicines = async (
  date
) => {
  const response = await api.get(
    "/medicines/my/today",
    {
      params: date ? { date } : {},
    }
  );

  return response.data;
};

// =========================================================
// REMINDER HISTORY
// =========================================================

export const recordReminderHistory = async (
  data
) => {
  const response = await api.post(
    "/medicines/my/reminder-history",
    data
  );

  return response.data;
};

export const getReminderHistory = async (
  params = {}
) => {
  const response = await api.get(
    "/medicines/my/reminder-history",
    {
      params,
    }
  );

  return response.data;
};  