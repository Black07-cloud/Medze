import { useEffect, useState } from "react";
import { createVital, getVitals } from "../../services/health.api";

function HealthVitals() {
  const [vitals, setVitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    heightCm: "",
    weightKg: "",
    bloodPressure: "",
    bloodSugar: "",
    heartRate: "",
    oxygenLevel: "",
    temperature: "",
  });

  const loadVitals = async () => {
    try {
      setLoading(true);

      const response = await getVitals();

      setVitals(response?.data || []);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load health vitals");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVitals();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      await createVital({
        heightCm: Number(form.heightCm),
        weightKg: Number(form.weightKg),
        bloodPressure: form.bloodPressure,
        bloodSugar: Number(form.bloodSugar),
        heartRate: Number(form.heartRate),
        oxygenLevel: Number(form.oxygenLevel),
        temperature: Number(form.temperature),
      });

      setForm({
        heightCm: "",
        weightKg: "",
        bloodPressure: "",
        bloodSugar: "",
        heartRate: "",
        oxygenLevel: "",
        temperature: "",
      });

      await loadVitals();
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to save health vital");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Health Vitals</h1>

          <p className="mt-1 text-sm text-gray-500">
            Record and track your health measurements
          </p>
        </div>

        {error && (
          <div className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Add Vital */}
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold">Add Health Vital</h2>

          <form
            onSubmit={handleSubmit}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            <input
              name="heightCm"
              value={form.heightCm}
              onChange={handleChange}
              type="number"
              placeholder="Height (cm)"
              className="rounded-xl border px-4 py-3 outline-none focus:border-green-500"
              required
            />

            <input
              name="weightKg"
              value={form.weightKg}
              onChange={handleChange}
              type="number"
              step="0.1"
              placeholder="Weight (kg)"
              className="rounded-xl border px-4 py-3 outline-none focus:border-green-500"
              required
            />

            <input
              name="bloodPressure"
              value={form.bloodPressure}
              onChange={handleChange}
              type="text"
              placeholder="Blood Pressure (120/80)"
              className="rounded-xl border px-4 py-3 outline-none focus:border-green-500"
              required
            />

            <input
              name="bloodSugar"
              value={form.bloodSugar}
              onChange={handleChange}
              type="number"
              placeholder="Blood Sugar"
              className="rounded-xl border px-4 py-3 outline-none focus:border-green-500"
            />

            <input
              name="heartRate"
              value={form.heartRate}
              onChange={handleChange}
              type="number"
              placeholder="Heart Rate (bpm)"
              className="rounded-xl border px-4 py-3 outline-none focus:border-green-500"
            />

            <input
              name="oxygenLevel"
              value={form.oxygenLevel}
              onChange={handleChange}
              type="number"
              placeholder="Oxygen Level (%)"
              className="rounded-xl border px-4 py-3 outline-none focus:border-green-500"
            />

            <input
              name="temperature"
              value={form.temperature}
              onChange={handleChange}
              type="number"
              step="0.1"
              placeholder="Temperature (°C)"
              className="rounded-xl border px-4 py-3 outline-none focus:border-green-500"
            />

            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-50 lg:col-span-3"
            >
              {saving ? "Saving..." : "Save Vital"}
            </button>
          </form>
        </div>

        {/* History */}
        <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold">Vital History</h2>

          {loading ? (
            <p className="text-sm text-gray-500">Loading...</p>
          ) : vitals.length === 0 ? (
            <div className="rounded-xl bg-gray-50 p-8 text-center">
              <p className="font-medium text-gray-700">No health records yet</p>

              <p className="mt-1 text-sm text-gray-500">
                Add your first health vital above.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b text-gray-500">
                    <th className="px-3 py-3">Date</th>
                    <th className="px-3 py-3">Weight</th>
                    <th className="px-3 py-3">BMI</th>
                    <th className="px-3 py-3">BP</th>
                    <th className="px-3 py-3">Heart Rate</th>
                    <th className="px-3 py-3">Oxygen</th>
                  </tr>
                </thead>

                <tbody>
                  {vitals.map((vital) => (
                    <tr key={vital.id} className="border-b last:border-0">
                      <td className="px-3 py-3">
                        {new Date(
                          vital.recordedAt || vital.createdAt,
                        ).toLocaleDateString()}
                      </td>

                      <td className="px-3 py-3">{vital.weightKg} kg</td>

                      <td className="px-3 py-3 font-semibold">
                        {vital.bmi ?? "--"}
                      </td>

                      <td className="px-3 py-3">
                        {vital.bloodPressure || "--"}
                      </td>

                      <td className="px-3 py-3">
                        {vital.heartRate ? `${vital.heartRate} bpm` : "--"}
                      </td>

                      <td className="px-3 py-3">
                        {vital.oxygenLevel ? `${vital.oxygenLevel}%` : "--"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default HealthVitals;
