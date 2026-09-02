import { useEffect, useState } from "react";
import { Droplets, Plus, RefreshCw } from "lucide-react";
import MainLayout from "../../components/layout/MainLayout";
import {
  getWaterToday,
  addWater,
  getWaterHistory,
} from "../../services/health.api";

function WaterTracker() {
  const [water, setWater] = useState(null);
  const [history, setHistory] = useState([]);

  const [loading, setLoading] = useState(true);
  const [addingWater, setAddingWater] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadWaterData = async () => {
    try {
      setLoading(true);
      setError("");

      const [todayResponse, historyResponse] = await Promise.all([
        getWaterToday(),
        getWaterHistory(),
      ]);

      setWater(todayResponse?.data || null);
      setHistory(historyResponse?.data || []);
    } catch (err) {
      console.error("Water data loading failed:", err);

      setError(
        err?.response?.data?.message ||
          "Failed to load water data"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWaterData();
  }, []);

  const handleAddWater = async (amountMl) => {
    try {
      setAddingWater(true);
      setError("");
      setSuccess("");

      await addWater(amountMl);

      setSuccess(`${amountMl} ml water added.`);
      await loadWaterData();
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Failed to add water"
      );
    } finally {
      setAddingWater(false);
    }
  };

  // V1: Fixed daily water target.
  const goalMl = 3000;
  const consumed = water?.consumedMl ?? 0;
  const remaining = Math.max(goalMl - consumed, 0);
  const percentage = Math.min(
    Math.round((consumed / goalMl) * 100),
    100
  );

  return (
    <MainLayout>
      <div className="mx-auto max-w-5xl space-y-6">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Water Tracker
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Track your daily water intake
            </p>
          </div>

          <button
            onClick={loadWaterData}
            disabled={loading}
            className="rounded-xl border bg-white p-3 text-gray-600 hover:bg-gray-50 disabled:opacity-50"
            title="Refresh"
          >
            <RefreshCw
              size={19}
              className={loading ? "animate-spin" : ""}
            />
          </button>
        </div>

        {/* Messages */}
        {error && (
          <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {success && (
          <div className="rounded-xl bg-green-50 p-4 text-sm text-green-700">
            {success}
          </div>
        )}

        {/* Today's Progress */}
        <div className="rounded-3xl bg-gradient-to-r from-blue-50 to-cyan-50 p-6 shadow-sm">
          <div className="flex flex-col items-center text-center">

            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-blue-500 shadow-sm">
              <Droplets size={38} />
            </div>

            <h2 className="mt-4 text-3xl font-bold text-gray-900">
              {consumed} ml
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              of {goalMl} ml daily goal
            </p>

            <div className="mt-6 w-full max-w-xl">
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-gray-500">
                  Today's progress
                </span>

                <span className="font-semibold text-blue-600">
                  {percentage}%
                </span>
              </div>

              <div className="h-4 overflow-hidden rounded-full bg-white">
                <div
                  className="h-full rounded-full bg-blue-500 transition-all duration-500"
                  style={{
                    width: `${percentage}%`,
                  }}
                />
              </div>
            </div>

            <p className="mt-4 text-sm text-gray-500">
              {remaining > 0
                ? `${remaining} ml remaining today`
                : "Daily goal completed 🎉"}
            </p>
          </div>
        </div>

        {/* Fixed Daily Goal */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Daily Water Goal
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Your fixed daily hydration target
              </p>
            </div>

            <div className="rounded-xl bg-blue-50 px-4 py-3 text-center">
              <p className="text-2xl font-bold text-blue-600">
                {goalMl}
              </p>

              <p className="text-xs text-gray-500">
                ml / day
              </p>
            </div>
          </div>
        </div>

        {/* Quick Add */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900">
            Add Water
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Quickly record your water intake.
          </p>

          <div className="mt-5 grid grid-cols-3 gap-3">
            {[250, 500, 750].map((amount) => (
              <button
                key={amount}
                onClick={() => handleAddWater(amount)}
                disabled={addingWater}
                className="flex items-center justify-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-4 font-semibold text-blue-600 transition hover:bg-blue-100 disabled:opacity-50"
              >
                <Plus size={18} />
                {amount} ml
              </button>
            ))}
          </div>
        </div>

        {/* Today's Logs */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900">
            Today's Water Logs
          </h2>

          {loading ? (
            <p className="mt-5 text-sm text-gray-500">
              Loading...
            </p>
          ) : !water?.logs?.length ? (
            <div className="mt-5 rounded-xl bg-gray-50 p-6 text-center">
              <Droplets
                size={28}
                className="mx-auto text-gray-300"
              />

              <p className="mt-2 text-sm font-medium text-gray-600">
                No water intake logged yet.
              </p>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {water.logs.map((log) => (
                <div
                  key={log.id}
                  className="flex items-center justify-between rounded-xl bg-blue-50 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <Droplets
                      size={18}
                      className="text-blue-500"
                    />

                    <span className="text-sm font-medium text-gray-700">
                      {log.amountMl} ml
                    </span>
                  </div>

                  <span className="text-xs text-gray-500">
                    {log.createdAt
                      ? new Date(log.createdAt).toLocaleTimeString(
                          [],
                          {
                            hour: "2-digit",
                            minute: "2-digit",
                          }
                        )
                      : ""}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* History */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900">
            Water History
          </h2>

          {history.length === 0 ? (
            <p className="mt-5 text-sm text-gray-500">
              No previous water history available.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {history.map((day, index) => (
                <div
                  key={day.date || index}
                  className="flex items-center justify-between rounded-xl border px-4 py-4"
                >
                  <div>
                    <p className="font-medium text-gray-800">
                      {day.date}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Daily water intake
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="font-bold text-blue-600">
                      {day.consumedMl ?? 0} ml
                    </p>

                    {day.goalMl ? (
                      <p className="text-xs text-gray-500">
                        Goal: {day.goalMl} ml
                      </p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </MainLayout>
  );
}

export default WaterTracker;