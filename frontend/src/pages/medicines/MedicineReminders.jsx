import { useEffect, useState } from "react";
import { ArrowLeft, Bell, Clock, Plus, Trash2, X } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import MainLayout from "../../components/layout/MainLayout";

import {
  getMyMedicineById,
  addMedicineReminder,
  deleteMedicineReminder,
} from "../../services/medicine.api";

function MedicineReminders() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [medicine, setMedicine] = useState(null);
  const [reminders, setReminders] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    time: "",
    dose: "",
    days: [],
  });

  // =========================================================
  // LOAD MEDICINE
  // =========================================================

  useEffect(() => {
    let cancelled = false;

    const loadMedicine = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getMyMedicineById(id);

        if (cancelled) return;

        const data = response?.data;

        setMedicine(data);

        setReminders(Array.isArray(data?.reminders) ? data.reminders : []);
      } catch (err) {
        if (!cancelled) {
          console.error("MEDICINE REMINDERS ERROR:", err);

          setError(err?.response?.data?.message || "Failed to load reminders.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    if (id) {
      loadMedicine();
    }

    return () => {
      cancelled = true;
    };
  }, [id]);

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
  // DAY SELECT
  // =========================================================

  const toggleDay = (day) => {
    setForm((current) => ({
      ...current,
      days: current.days.includes(day)
        ? current.days.filter((item) => item !== day)
        : [...current.days, day],
    }));
  };

  // =========================================================
  // ADD REMINDER
  // =========================================================

  const handleAddReminder = async (event) => {
    event.preventDefault();

    if (!form.time) {
      setError("Please select a reminder time.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const payload = {
        time: form.time,
        dose: form.dose.trim(),
        days: form.days,
      };

      const response = await addMedicineReminder(id, payload);

      const reminder = response?.data;

      if (reminder) {
        setReminders((current) => [...current, reminder]);
      } else {
        const medicineResponse = await getMyMedicineById(id);

        setReminders(
          Array.isArray(medicineResponse?.data?.reminders)
            ? medicineResponse.data.reminders
            : [],
        );
      }

      setForm({
        time: "",
        dose: "",
        days: [],
      });

      setShowForm(false);
      setSuccess("Reminder created successfully.");
    } catch (err) {
      console.error("ADD REMINDER ERROR:", err);

      setError(err?.response?.data?.message || "Failed to create reminder.");
    } finally {
      setSaving(false);
    }
  };

  // =========================================================
  // DELETE REMINDER
  // =========================================================

  const handleDelete = async (reminderId) => {
    const confirmed = window.confirm("Delete this reminder?");

    if (!confirmed) return;

    try {
      setError("");

      await deleteMedicineReminder(id, reminderId);

      setReminders((current) =>
        current.filter((reminder) => reminder.id !== reminderId),
      );

      setSuccess("Reminder deleted successfully.");
    } catch (err) {
      console.error("DELETE REMINDER ERROR:", err);

      setError(err?.response?.data?.message || "Failed to delete reminder.");
    }
  };

  // =========================================================
  // LOADING
  // =========================================================

  if (loading) {
    return (
      <MainLayout>
        <div className="mx-auto max-w-3xl">
          <div className="h-8 w-40 animate-pulse rounded bg-gray-100" />

          <div className="mt-6 h-48 animate-pulse rounded-2xl bg-gray-100" />

          <div className="mt-4 h-32 animate-pulse rounded-2xl bg-gray-100" />
        </div>
      </MainLayout>
    );
  }

  // =========================================================
  // UI
  // =========================================================

  return (
    <MainLayout>
      <div className="mx-auto max-w-3xl">
        {/* Back */}

        <button
          type="button"
          onClick={() => navigate("/medicines/my")}
          className="mb-5 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-800"
        >
          <ArrowLeft size={17} />
          Back to My Medicines
        </button>

        {/* Header */}

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Bell size={24} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Medicine Reminders
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                {medicine?.medicine?.name || medicine?.name || "Medicine"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowForm((current) => !current);
              setError("");
              setSuccess("");
            }}
            className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
          >
            {showForm ? <X size={18} /> : <Plus size={18} />}

            {showForm ? "Close" : "Add Reminder"}
          </button>
        </div>

        {/* Messages */}

        {success && (
          <div className="mb-4 rounded-xl bg-green-50 p-4 text-sm font-medium text-green-700">
            {success}
          </div>
        )}

        {error && (
          <div className="mb-4 rounded-xl bg-red-50 p-4 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        {/* Add Form */}

        {showForm && (
          <section className="mb-6 rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">Add Reminder</h2>

            <form onSubmit={handleAddReminder} className="mt-5 space-y-5">
              {/* Time */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Reminder Time
                </label>

                <div className="relative">
                  <Clock
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="time"
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-green-500"
                  />
                </div>
              </div>

              {/* Dose */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Dose
                </label>

                <input
                  type="text"
                  name="dose"
                  value={form.dose}
                  onChange={handleChange}
                  placeholder="Example: 1 tablet"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                />
              </div>

              {/* Days */}

              <div>
                <label className="mb-3 block text-sm font-semibold text-gray-700">
                  Days
                </label>

                <div className="flex flex-wrap gap-2">
                  {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map(
                    (day) => (
                      <button
                        key={day}
                        type="button"
                        onClick={() => toggleDay(day)}
                        className={`rounded-lg px-3 py-2 text-xs font-bold ${
                          form.days.includes(day)
                            ? "bg-green-600 text-white"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {day}
                      </button>
                    ),
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full rounded-xl bg-green-600 py-3 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-60"
              >
                {saving ? "Creating..." : "Create Reminder"}
              </button>
            </form>
          </section>
        )}

        {/* Reminders */}

        {reminders.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
              <Bell size={26} />
            </div>

            <h2 className="mt-4 font-bold text-gray-800">No reminders</h2>

            <p className="mt-1 text-sm text-gray-500">
              Add a reminder so you don't miss your medicine.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {reminders.map((reminder) => (
              <article
                key={reminder.id}
                className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Bell size={22} />
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-lg font-bold text-gray-900">
                        {reminder.time || "--:--"}
                      </h2>

                      {reminder.dose && (
                        <span className="rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-bold text-green-700">
                          {reminder.dose}
                        </span>
                      )}
                    </div>

                    {Array.isArray(reminder.days) &&
                      reminder.days.length > 0 && (
                        <p className="mt-1 text-xs text-gray-500">
                          {reminder.days.join(" • ")}
                        </p>
                      )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleDelete(reminder.id)}
                  className="flex items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}

export default MedicineReminders;
