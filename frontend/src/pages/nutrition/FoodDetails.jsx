import { useEffect, useState } from "react";
import { ArrowLeft, Apple, CheckCircle2 } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import { getFoodById } from "../../services/nutrition.api";

function FoodDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadFood = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getFoodById(id);

        setFood(response?.data || null);
      } catch (err) {
        console.error("Food details loading failed:", err);

        setError(
          err?.response?.data?.message ||
            "Failed to load food details"
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadFood();
    }
  }, [id]);

  if (loading) {
    return (
      <MainLayout>
        <div className="mx-auto max-w-4xl animate-pulse">
          <div className="h-10 w-32 rounded bg-gray-200" />
          <div className="mt-6 h-72 rounded-3xl bg-gray-200" />
        </div>
      </MainLayout>
    );
  }

  if (error || !food) {
    return (
      <MainLayout>
        <div className="mx-auto max-w-4xl">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm font-medium text-green-600"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <div className="mt-6 rounded-2xl bg-red-50 p-6 text-red-600">
            {error || "Food not found"}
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
          Back to Foods
        </button>

        {/* Main */}
        <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">

          <div className="flex h-64 items-center justify-center bg-green-50">
            {food.image ? (
              <img
                src={food.image}
                alt={food.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <Apple size={100} className="text-green-500" />
            )}
          </div>

          <div className="p-6 md:p-8">

            <div className="flex flex-col justify-between gap-4 sm:flex-row">
              <div>
                <p className="text-sm font-semibold text-green-600">
                  {food.category?.replaceAll("_", " ")}
                </p>

                <h1 className="mt-1 text-3xl font-bold text-gray-900">
                  {food.name}
                </h1>

                {food.description && (
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-500">
                    {food.description}
                  </p>
                )}
              </div>

              <div className="h-fit rounded-2xl bg-orange-50 px-5 py-4 text-center">
                <p className="text-3xl font-bold text-orange-600">
                  {food.calories ?? "--"}
                </p>

                <p className="text-xs text-orange-700">
                  kcal
                </p>
              </div>
            </div>

            {/* Serving */}
            <div className="mt-6 rounded-xl bg-gray-50 p-4">
              <p className="text-xs text-gray-500">
                Serving Size
              </p>

              <p className="mt-1 font-semibold text-gray-800">
                {food.servingSize || "Not specified"}
              </p>
            </div>

            {/* Nutrition */}
            <div className="mt-6">
              <h2 className="text-lg font-bold text-gray-900">
                Nutrition Information
              </h2>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <NutritionValue
                  label="Protein"
                  value={food.protein}
                  unit="g"
                />

                <NutritionValue
                  label="Carbohydrates"
                  value={food.carbohydrates}
                  unit="g"
                />

                <NutritionValue
                  label="Fat"
                  value={food.fat}
                  unit="g"
                />
              </div>
            </div>

            {/* Recommended */}
            {food.recommendedFor && (
              <div className="mt-7">
                <h2 className="text-lg font-bold text-gray-900">
                  General Wellness Tags
                </h2>

                <div className="mt-3 space-y-2">
                  {(Array.isArray(food.recommendedFor)
                    ? food.recommendedFor
                    : [food.recommendedFor]
                  ).map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-sm text-gray-600"
                    >
                      <CheckCircle2
                        size={17}
                        className="text-green-600"
                      />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-7 rounded-xl border border-amber-100 bg-amber-50 p-4 text-xs leading-5 text-amber-800">
              Nutrition values are approximate and intended for general
              health education. Always check product labels when applicable
              and consult a qualified healthcare professional for
              personalised dietary advice.
            </div>

          </div>
        </div>
      </div>
    </MainLayout>
  );
}

function NutritionValue({ label, value, unit }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <p className="text-sm text-gray-500">{label}</p>

      <p className="mt-2 text-2xl font-bold text-gray-900">
        {value ?? "--"}
        {value !== null && value !== undefined && (
          <span className="ml-1 text-sm font-medium text-gray-500">
            {unit}
          </span>
        )}
      </p>
    </div>
  );
}

export default FoodDetails;