"use client";

import { useEffect, useState } from "react";
import {
  Bell,
  CalendarDays,
  Clock,
  Edit3,
  Pill,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";

import MainLayout from "../../components/layout/MainLayout";

import {
  getMyMedicines,
  addMyMedicine,
  removeMyMedicine,
  searchMedicines,
} from "../../services/medicine.api";

function MyMedicines() {
  const [medicines, setMedicines] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showAddForm, setShowAddForm] = useState(false);

  // Medicine search
  const [medicineSearch, setMedicineSearch] = useState("");
  const [medicineResults, setMedicineResults] = useState([]);
  const [searchingMedicine, setSearchingMedicine] = useState(false);
  const [selectedMedicine, setSelectedMedicine] = useState(null);

  // Form
  const [form, setForm] = useState({
    dosage: "",
    frequency: "",
    startDate: "",
    endDate: "",
    notes: "",
  });

  // =========================================================
  // LOAD MY MEDICINES
  // =========================================================

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getMyMedicines(true);

        if (cancelled) return;

        setMedicines(
          Array.isArray(response?.data)
            ? response.data
            : []
        );
      } catch (err) {
        if (!cancelled) {
          console.error(
            "MY MEDICINES ERROR:",
            err
          );

          setError(
            err?.response?.data?.message ||
              "Failed to load your medicines."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  // =========================================================
  // SEARCH MEDICINES
  // =========================================================

  useEffect(() => {
    const trimmedSearch = medicineSearch.trim();

    if (!trimmedSearch) {
      return;
    }

    // Don't search again after selecting a medicine
    if (selectedMedicine) {
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setSearchingMedicine(true);

        const response = await searchMedicines(
          medicineSearch.trim(),
          {
            page: 1,
            limit: 8,
          }
        );

        setMedicineResults(
          Array.isArray(response?.data)
            ? response.data
            : []
        );
      } catch (err) {
        console.error(
          "MEDICINE SEARCH ERROR:",
          err
        );

        setMedicineResults([]);
      } finally {
        setSearchingMedicine(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [medicineSearch, selectedMedicine]);

  // =========================================================
  // FORM CHANGE
  // =========================================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  // =========================================================
  // SELECT MEDICINE
  // =========================================================

  const handleSelectMedicine = (medicine) => {
    setSelectedMedicine(medicine);

    setMedicineSearch(
      medicine.name ||
        medicine.medicineName ||
        ""
    );

    setMedicineResults([]);
  };

  // =========================================================
  // CLEAR SELECTED MEDICINE
  // =========================================================

  const clearSelectedMedicine = () => {
    setSelectedMedicine(null);
    setMedicineSearch("");
    setMedicineResults([]);
  };

  // =========================================================
  // RESET FORM
  // =========================================================

  const resetForm = () => {
    setMedicineSearch("");
    setMedicineResults([]);
    setSelectedMedicine(null);

    setForm({
      dosage: "",
      frequency: "",
      startDate: "",
      endDate: "",
      notes: "",
    });
  };

  // =========================================================
  // ADD MEDICINE
  // =========================================================

  const handleAddMedicine = async (event) => {
    event.preventDefault();

    if (!selectedMedicine?.id) {
      setError(
        "Please select a medicine from the search results."
      );
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      // User selects NAME.
      // Backend receives the ID internally.
      const payload = {
        medicineId: selectedMedicine.id,
        dosage: form.dosage.trim(),
        frequency: form.frequency.trim(),
        startDate: form.startDate,

        ...(form.endDate
          ? {
              endDate: form.endDate,
            }
          : {}),

        ...(form.notes.trim()
          ? {
              notes: form.notes.trim(),
            }
          : {}),
      };

      const response =
        await addMyMedicine(payload);

      const createdMedicine =
        response?.data;

      if (createdMedicine) {
        setMedicines((current) => [
          createdMedicine,
          ...current,
        ]);
      } else {
        // Fallback: reload list
        const refreshed =
          await getMyMedicines(true);

        setMedicines(
          Array.isArray(refreshed?.data)
            ? refreshed.data
            : []
        );
      }

      resetForm();

      setShowAddForm(false);

      setSuccess(
        "Medicine added successfully."
      );
    } catch (err) {
      console.error(
        "ADD MEDICINE ERROR:",
        err
      );

      setError(
        err?.response?.data?.message ||
          "Failed to add medicine."
      );
    } finally {
      setSaving(false);
    }
  };

  // =========================================================
  // REMOVE MEDICINE
  // =========================================================

  const handleRemove = async (id) => {
    const confirmed = window.confirm(
      "Remove this medicine from your active list?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await removeMyMedicine(id);

      setMedicines((current) =>
        current.filter(
          (medicine) => medicine.id !== id
        )
      );

      setSuccess(
        "Medicine removed successfully."
      );
    } catch (err) {
      console.error(
        "REMOVE MEDICINE ERROR:",
        err
      );

      setError(
        err?.response?.data?.message ||
          "Failed to remove medicine."
      );
    }
  };

  // =========================================================
  // HELPERS
  // =========================================================

  const getMedicineName = (medicine) =>
    medicine.medicine?.name ||
    medicine.name ||
    medicine.medicineName ||
    "Medicine";

  const getGenericName = (medicine) =>
    medicine.medicine?.genericName ||
    medicine.genericName ||
    "";

  const getDosage = (medicine) =>
    medicine.dosage ||
    medicine.dose ||
    "";

  const getFrequency = (medicine) =>
    medicine.frequency ||
    medicine.schedule ||
    "";

  const getStartDate = (medicine) =>
    medicine.startDate ||
    medicine.startedAt ||
    "";

  // =========================================================
  // UI
  // =========================================================

  return (
    <MainLayout>
      <div className="mx-auto max-w-5xl">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center gap-3">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
              <Pill size={25} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                My Medicines
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Manage your medicines and reminders
              </p>
            </div>

          </div>

          <button
            type="button"
            onClick={() => {
              setShowAddForm(
                (current) => !current
              );

              setError("");
              setSuccess("");

              if (showAddForm) {
                resetForm();
              }
            }}
            className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
          >
            {showAddForm ? (
              <X size={18} />
            ) : (
              <Plus size={18} />
            )}

            {showAddForm
              ? "Close"
              : "Add Medicine"}
          </button>

        </div>

        {/* =================================================
            SUCCESS MESSAGE
        ================================================= */}

        {success && (
          <div className="mb-4 rounded-xl border border-green-100 bg-green-50 p-4 text-sm font-medium text-green-700">
            {success}
          </div>
        )}

        {/* =================================================
            ERROR MESSAGE
        ================================================= */}

        {error && (
          <div className="mb-4 rounded-xl border border-red-100 bg-red-50 p-4 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        {/* =================================================
            ADD MEDICINE FORM
        ================================================= */}

        {showAddForm && (
          <section className="mb-6 rounded-2xl border border-green-100 bg-white p-6 shadow-sm">

            <div className="mb-6">

              <h2 className="text-lg font-bold text-gray-900">
                Add Medicine
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Search and select your medicine
              </p>

            </div>

            <form
              onSubmit={handleAddMedicine}
              className="space-y-5"
            >

              {/* =================================================
                  MEDICINE NAME SEARCH
              ================================================= */}

              <div className="relative">

                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Medicine Name
                </label>

                <div className="relative">

                  <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    value={medicineSearch}
                    onChange={(event) => {
                      const nextValue = event.target.value;

                      setMedicineSearch(nextValue);

                      if (!nextValue.trim()) {
                        setMedicineResults([]);
                      }

                      setSelectedMedicine(null);

                      setError("");
                    }}
                    placeholder="Search medicine name..."
                    autoComplete="off"
                    className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-10 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                  />

                  {medicineSearch && (
                    <button
                      type="button"
                      onClick={
                        clearSelectedMedicine
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                    >
                      <X size={17} />
                    </button>
                  )}

                </div>

                {/* Search loading */}

                {searchingMedicine && (
                  <div className="absolute left-0 right-0 z-20 mt-2 rounded-xl border border-gray-100 bg-white p-4 text-sm text-gray-500 shadow-lg">
                    Searching medicines...
                  </div>
                )}

                {/* Search results */}

                {!searchingMedicine &&
                  medicineSearch &&
                  !selectedMedicine &&
                  medicineResults.length > 0 && (
                    <div className="absolute left-0 right-0 z-20 mt-2 max-h-72 overflow-y-auto rounded-xl border border-gray-100 bg-white shadow-lg">

                      {medicineResults.map(
                        (medicine) => (
                          <button
                            key={medicine.id}
                            type="button"
                            onClick={() =>
                              handleSelectMedicine(
                                medicine
                              )
                            }
                            className="flex w-full items-center gap-3 border-b border-gray-100 p-4 text-left transition last:border-b-0 hover:bg-green-50"
                          >

                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600">
                              <Pill size={19} />
                            </div>

                            <div className="min-w-0">

                              <p className="truncate text-sm font-semibold text-gray-800">
                                {medicine.name ||
                                  medicine.medicineName ||
                                  "Medicine"}
                              </p>

                              {medicine.genericName && (
                                <p className="mt-1 truncate text-xs text-gray-500">
                                  {
                                    medicine.genericName
                                  }
                                </p>
                              )}

                              {medicine.category && (
                                <p className="mt-1 text-[11px] text-gray-400">
                                  {
                                    medicine.category
                                  }
                                </p>
                              )}

                            </div>

                          </button>
                        )
                      )}

                    </div>
                  )}

                {/* No results */}

                {!searchingMedicine &&
                  medicineSearch &&
                  !selectedMedicine &&
                  medicineResults.length ===
                    0 && (
                    <div className="absolute left-0 right-0 z-20 mt-2 rounded-xl border border-gray-100 bg-white p-4 text-sm text-gray-500 shadow-lg">
                      No medicines found.
                    </div>
                  )}

                {/* Selected medicine */}

                {selectedMedicine && (
                  <div className="mt-2 flex items-center justify-between rounded-xl border border-green-200 bg-green-50 p-3">

                    <div className="flex items-center gap-3">

                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-green-600">
                        <Pill size={18} />
                      </div>

                      <div>

                        <p className="text-sm font-semibold text-green-800">
                          {getMedicineName(
                            selectedMedicine
                          )}
                        </p>

                        {getGenericName(
                          selectedMedicine
                        ) && (
                          <p className="text-xs text-green-600">
                            {
                              getGenericName(
                                selectedMedicine
                              )
                            }
                          </p>
                        )}

                      </div>

                    </div>

                    <button
                      type="button"
                      onClick={
                        clearSelectedMedicine
                      }
                      className="rounded-lg p-1.5 text-green-600 hover:bg-white"
                    >
                      <X size={17} />
                    </button>

                  </div>
                )}

              </div>

              {/* =================================================
                  DOSAGE + FREQUENCY
              ================================================= */}

              <div className="grid gap-4 sm:grid-cols-2">

                <div>

                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Dosage
                  </label>

                  <input
                    type="text"
                    name="dosage"
                    value={form.dosage}
                    onChange={handleChange}
                    placeholder="Example: 500 mg"
                    required
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
                  />

                </div>

                <div>

                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Frequency
                  </label>

                  <select
                    name="frequency"
                    value={form.frequency}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
                  >
                    <option value="">
                      Select frequency
                    </option>

                    <option value="Once a day">
                      Once a day
                    </option>

                    <option value="Twice a day">
                      Twice a day
                    </option>

                    <option value="Three times a day">
                      Three times a day
                    </option>

                    <option value="Four times a day">
                      Four times a day
                    </option>

                    <option value="As needed">
                      As needed
                    </option>
                  </select>

                </div>

              </div>

              {/* =================================================
                  START + END DATE
              ================================================= */}

              <div className="grid gap-4 sm:grid-cols-2">

                <div>

                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                    <CalendarDays
                      size={16}
                    />
                    Start Date
                  </label>

                  <input
                    type="date"
                    name="startDate"
                    value={form.startDate}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
                  />

                </div>

                <div>

                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                    <CalendarDays
                      size={16}
                    />
                    End Date
                  </label>

                  <input
                    type="date"
                    name="endDate"
                    value={form.endDate}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
                  />

                </div>

              </div>

              {/* =================================================
                  NOTES
              ================================================= */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Notes
                </label>

                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Optional notes..."
                  rows={3}
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
                />

              </div>

              {/* =================================================
                  ACTIONS
              ================================================= */}

              <div className="flex justify-end gap-3">

                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setShowAddForm(
                      false
                    );
                  }}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={
                    saving ||
                    !selectedMedicine
                  }
                  className="rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {saving
                    ? "Adding..."
                    : "Add Medicine"}
                </button>

              </div>

            </form>

          </section>
        )}

        {/* =================================================
            MEDICINE LIST
        ================================================= */}

        {loading ? (
          <div className="grid gap-4 md:grid-cols-2">

            {Array.from({
              length: 4,
            }).map((_, index) => (
              <div
                key={index}
                className="h-48 animate-pulse rounded-2xl bg-gray-100"
              />
            ))}

          </div>
        ) : medicines.length === 0 ? (

          <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-12 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
              <Pill size={30} />
            </div>

            <h2 className="mt-4 font-bold text-gray-800">
              No medicines added
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Add your medicines to manage doses and reminders.
            </p>

            {!showAddForm && (
              <button
                type="button"
                onClick={() =>
                  setShowAddForm(true)
                }
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
              >
                <Plus size={17} />
                Add Medicine
              </button>
            )}

          </div>

        ) : (

          <div className="grid gap-4 md:grid-cols-2">

            {medicines.map((medicine) => (

              <article
                key={medicine.id}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
              >

                {/* Top */}

                <div className="flex items-start justify-between gap-4">

                  <div className="flex items-center gap-3">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
                      <Pill size={23} />
                    </div>

                    <div>

                      <h2 className="font-bold text-gray-900">
                        {getMedicineName(
                          medicine
                        )}
                      </h2>

                      {getGenericName(
                        medicine
                      ) && (
                        <p className="mt-1 text-xs text-gray-500">
                          {
                            getGenericName(
                              medicine
                            )
                          }
                        </p>
                      )}

                      {getDosage(
                        medicine
                      ) && (
                        <p className="mt-1 text-xs text-gray-500">
                          Dosage:{" "}
                          {getDosage(
                            medicine
                          )}
                        </p>
                      )}

                    </div>

                  </div>

                  <span className="rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-bold text-green-700">
                    ACTIVE
                  </span>

                </div>

                {/* Info */}

                <div className="mt-5 grid grid-cols-2 gap-3">

                  {getFrequency(
                    medicine
                  ) && (
                    <div className="rounded-xl bg-gray-50 p-3">

                      <div className="flex items-center gap-2 text-gray-400">
                        <Clock size={15} />

                        <span className="text-[11px]">
                          Frequency
                        </span>
                      </div>

                      <p className="mt-1 text-sm font-semibold text-gray-800">
                        {getFrequency(
                          medicine
                        )}
                      </p>

                    </div>
                  )}

                  {getStartDate(
                    medicine
                  ) && (
                    <div className="rounded-xl bg-gray-50 p-3">

                      <div className="flex items-center gap-2 text-gray-400">
                        <CalendarDays
                          size={15}
                        />

                        <span className="text-[11px]">
                          Start Date
                        </span>
                      </div>

                      <p className="mt-1 text-sm font-semibold text-gray-800">
                        {new Date(
                          getStartDate(
                            medicine
                          )
                        ).toLocaleDateString(
                          "en-IN"
                        )}
                      </p>

                    </div>
                  )}

                </div>

                {/* Actions */}

                <div className="mt-4 flex gap-2">

                  <button
                    type="button"
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                  >
                    <Edit3 size={16} />
                    Edit
                  </button>

                  <button
                    type="button"
                    className="flex items-center justify-center gap-2 rounded-xl border border-blue-200 px-4 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-50"
                  >
                    <Bell size={16} />
                    Reminders
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleRemove(
                        medicine.id
                      )
                    }
                    className="flex items-center justify-center rounded-xl border border-red-200 px-3 py-2.5 text-red-600 hover:bg-red-50"
                    title="Remove medicine"
                  >
                    <Trash2 size={16} />
                  </button>

                </div>

              </article>

            ))}

          </div>
        )}

      </div>
    </MainLayout>
  );
}

export default MyMedicines;