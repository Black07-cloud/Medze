import { useEffect, useState } from "react";
import {
  ArrowRight,
  Lightbulb,
  RefreshCw,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import {
  getHealthTips,
  getRandomHealthTip,
} from "../../services/nutrition.api";

function HealthTips() {
  const navigate = useNavigate();

  const [tips, setTips] = useState([]);
  const [randomTip, setRandomTip] = useState(null);

  const [loading, setLoading] = useState(true);
  const [randomLoading, setRandomLoading] = useState(false);
  const [error, setError] = useState("");

  const loadTips = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getHealthTips({
        page: 1,
        limit: 10,
      });

      setTips(response?.data || []);
    } catch (err) {
      console.error("Health tips loading failed:", err);

      setError(
        err?.response?.data?.message ||
          "Failed to load health tips"
      );
    } finally {
      setLoading(false);
    }
  };

  const loadRandomTip = async () => {
    try {
      setRandomLoading(true);

      const response = await getRandomHealthTip();

      setRandomTip(response?.data || null);
    } catch (err) {
      console.error("Random tip loading failed:", err);
    } finally {
      setRandomLoading(false);
    }
  };

  useEffect(() => {
    void Promise.resolve().then(() => {
      loadTips();
      loadRandomTip();
    });
  }, []);

  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl space-y-6">

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-yellow-50 p-3 text-yellow-600">
            <Lightbulb size={28} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Health Tips
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Simple health and nutrition education for everyday wellness.
            </p>
          </div>
        </div>

        {/* Random Tip */}
        <section className="rounded-3xl bg-gradient-to-r from-green-50 to-emerald-50 p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4">

            <div className="flex gap-4">
              <div className="rounded-2xl bg-white p-3 text-yellow-500 shadow-sm">
                <Lightbulb size={25} />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-green-600">
                  Daily Health Tip
                </p>

                {randomLoading ? (
                  <p className="mt-2 text-sm text-gray-500">
                    Loading tip...
                  </p>
                ) : randomTip ? (
                  <>
                    <h2 className="mt-2 text-xl font-bold text-gray-900">
                      {randomTip.title}
                    </h2>

                    <p className="mt-2 max-w-3xl text-sm leading-6 text-gray-600">
                      {randomTip.content ||
                        randomTip.description}
                    </p>
                  </>
                ) : (
                  <p className="mt-2 text-sm text-gray-500">
                    No health tip available.
                  </p>
                )}
              </div>
            </div>

            <button
              onClick={loadRandomTip}
              disabled={randomLoading}
              className="rounded-xl bg-white p-3 text-green-600 shadow-sm hover:bg-gray-50 disabled:opacity-50"
              title="Get another tip"
            >
              <RefreshCw
                size={18}
                className={
                  randomLoading ? "animate-spin" : ""
                }
              />
            </button>

          </div>
        </section>

        {/* Error */}
        {error && (
          <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* All Tips */}
        <section>
          <div className="mb-4">
            <h2 className="text-xl font-bold text-gray-900">
              Health & Nutrition Tips
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Browse educational tips to support healthy habits.
            </p>
          </div>

          {loading ? (
            <div className="grid gap-4 md:grid-cols-2">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="h-40 animate-pulse rounded-2xl bg-gray-100"
                />
              ))}
            </div>
          ) : tips.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-10 text-center">
              <Lightbulb
                size={38}
                className="mx-auto text-gray-300"
              />

              <p className="mt-3 font-medium text-gray-600">
                No health tips found.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {tips.map((tip) => (
                <article
                  key={tip.id}
                  onClick={() =>
                    navigate(`/nutrition/tips/${tip.id}`)
                  }
                  className="group cursor-pointer rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-md"
                >
                  <div className="flex gap-4">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-yellow-50 text-yellow-600">
                      <Lightbulb size={21} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold text-gray-900">
                        {tip.title}
                      </h3>

                      <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-500">
                        {tip.content ||
                          tip.description ||
                          "Health education tip"}
                      </p>

                      <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-green-600">
                        Read more
                        <ArrowRight
                          size={16}
                          className="transition group-hover:translate-x-1"
                        />
                      </div>
                    </div>

                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Disclaimer */}
        <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4 text-xs leading-5 text-amber-800">
          These tips are for general health education and are not
          personalised medical advice. Consult a qualified healthcare
          professional for individual health concerns.
        </div>

      </div>
    </MainLayout>
  );
}

export default HealthTips;