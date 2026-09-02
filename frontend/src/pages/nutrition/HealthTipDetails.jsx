import { useEffect, useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  Lightbulb,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import { getHealthTipById } from "../../services/nutrition.api";

function HealthTipDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [tip, setTip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadTip = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getHealthTipById(id);

        setTip(response?.data || null);
      } catch (err) {
        console.error("Health tip loading failed:", err);

        setError(
          err?.response?.data?.message ||
            "Failed to load health tip"
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadTip();
    }
  }, [id]);

  if (loading) {
    return (
      <MainLayout>
        <div className="mx-auto max-w-4xl animate-pulse space-y-5">
          <div className="h-8 w-32 rounded bg-gray-200" />
          <div className="h-72 rounded-3xl bg-gray-200" />
          <div className="h-56 rounded-2xl bg-gray-200" />
        </div>
      </MainLayout>
    );
  }

  if (error || !tip) {
    return (
      <MainLayout>
        <div className="mx-auto max-w-4xl">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm font-semibold text-green-600"
          >
            <ArrowLeft size={18} />
            Back to Health Tips
          </button>

          <div className="mt-6 rounded-2xl bg-red-50 p-6 text-red-600">
            {error || "Health tip not found"}
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="mx-auto max-w-4xl space-y-6">

        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-semibold text-green-600 hover:text-green-700"
        >
          <ArrowLeft size={18} />
          Back to Health Tips
        </button>

        {/* Article */}
        <article className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">

          {/* Header */}
          <div className="flex min-h-64 items-center justify-center bg-gradient-to-r from-yellow-50 to-green-50 p-8">
            {tip.image ? (
              <img
                src={tip.image}
                alt={tip.title}
                className="max-h-64 w-full rounded-2xl object-cover"
              />
            ) : (
              <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white text-yellow-500 shadow-sm">
                <Lightbulb size={48} />
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-6 md:p-10">

            <div className="flex items-center gap-2 text-sm font-semibold text-green-600">
              <Lightbulb size={17} />
              Health & Nutrition Education
            </div>

            <h1 className="mt-3 text-3xl font-bold leading-tight text-gray-900">
              {tip.title}
            </h1>

            {tip.category && (
              <span className="mt-4 inline-block rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                {tip.category}
              </span>
            )}

            {tip.createdAt && (
              <div className="mt-4 flex items-center gap-2 text-xs text-gray-400">
                <CalendarDays size={15} />
                {new Date(tip.createdAt).toLocaleDateString()}
              </div>
            )}

            <div className="my-7 border-t" />

            {/* Main content */}
            <div className="prose max-w-none">
              <p className="whitespace-pre-line text-base leading-8 text-gray-700">
                {tip.content ||
                  tip.description ||
                  "No detailed content available."}
              </p>
            </div>

            {/* Additional information */}
            {tip.keyPoints && (
              <section className="mt-8 rounded-2xl bg-green-50 p-6">
                <h2 className="text-lg font-bold text-gray-900">
                  Key Points
                </h2>

                <div className="mt-4 space-y-3">
                  {(Array.isArray(tip.keyPoints)
                    ? tip.keyPoints
                    : [tip.keyPoints]
                  ).map((point, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 text-sm leading-6 text-gray-700"
                    >
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-green-600" />

                      <span>
                        {typeof point === "string"
                          ? point
                          : point.text ||
                            point.description}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Disclaimer */}
            <div className="mt-8 rounded-2xl border border-amber-100 bg-amber-50 p-5 text-xs leading-5 text-amber-800">
              This content is provided for general health education
              and awareness. It is not a diagnosis or personalised
              medical advice. Consult a qualified healthcare
              professional for individual health concerns.
            </div>

          </div>
        </article>

      </div>
    </MainLayout>
  );
}

export default HealthTipDetails;