import { useEffect, useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Utensils,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import { getDietPlanById } from "../../services/nutrition.api";

function DietPlanDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadPlan = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getDietPlanById(id);

        setPlan(response?.data || null);
      } catch (err) {
        console.error("Diet plan loading failed:", err);

        setError(
          err?.response?.data?.message ||
            "Failed to load diet plan"
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadPlan();
    }
  }, [id]);

  if (loading) {
    return (
      <MainLayout>
        <div className="mx-auto max-w-5xl animate-pulse space-y-5">
          <div className="h-8 w-32 rounded bg-gray-200" />
          <div className="h-72 rounded-3xl bg-gray-200" />
          <div className="h-48 rounded-2xl bg-gray-200" />
        </div>
      </MainLayout>
    );
  }

  if (error || !plan) {
    return (
      <MainLayout>
        <div className="mx-auto max-w-5xl">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm font-semibold text-green-600"
          >
            <ArrowLeft size={18} />
            Back to Diet Plans
          </button>

          <div className="mt-6 rounded-2xl bg-red-50 p-6 text-red-600">
            {error || "Diet plan not found"}
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="mx-auto max-w-5xl space-y-6">

        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-semibold text-green-600 hover:text-green-700"
        >
          <ArrowLeft size={18} />
          Back to Diet Plans
        </button>

        {/* Hero */}
        <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">

          <div className="flex h-64 items-center justify-center bg-green-50">
            {plan.image ? (
              <img
                src={plan.image}
                alt={plan.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-8xl">🥗</span>
            )}
          </div>

          <div className="p-6 md:p-8">

            <p className="text-sm font-semibold uppercase tracking-wide text-green-600">
              {plan.goal?.replaceAll("_", " ") ||
                "GENERAL WELLNESS"}
            </p>

            <h1 className="mt-2 text-3xl font-bold text-gray-900">
              {plan.name}
            </h1>

            {plan.description && (
              <p className="mt-4 max-w-3xl text-sm leading-7 text-gray-500">
                {plan.description}
              </p>
            )}

            {/* Quick information */}
            <div className="mt-6 grid gap-3 sm:grid-cols-3">

              <InfoCard
                icon={<CalendarDays size={19} />}
                label="Duration"
                value={
                  plan.durationDays
                    ? `${plan.durationDays} days`
                    : "Not specified"
                }
              />

              <InfoCard
                icon={<Utensils size={19} />}
                label="Meals / Day"
                value={
                  plan.mealsPerDay
                    ? plan.mealsPerDay
                    : "Not specified"
                }
              />

              <InfoCard
                icon={<Clock3 size={19} />}
                label="Calories"
                value={
                  plan.calorieTarget
                    ? `${plan.calorieTarget} kcal`
                    : "Not specified"
                }
              />

            </div>
          </div>
        </div>

        {/* Meals */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

          <h2 className="text-xl font-bold text-gray-900">
            Meal Plan
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Suggested meals included in this plan.
          </p>

          {Array.isArray(plan.meals) && plan.meals.length > 0 ? (
            <div className="mt-5 space-y-4">

              {plan.meals.map((meal, index) => (
                <div
                  key={meal.id || index}
                  className="rounded-2xl border border-gray-100 bg-gray-50 p-5"
                >
                  <div className="flex items-start gap-3">

                    <div className="rounded-xl bg-green-100 p-2 text-green-600">
                      <Utensils size={20} />
                    </div>

                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900">
                        {meal.name ||
                          meal.mealType ||
                          `Meal ${index + 1}`}
                      </h3>

                      {meal.description && (
                        <p className="mt-2 text-sm leading-6 text-gray-500">
                          {meal.description}
                        </p>
                      )}

                      {meal.foods && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {(Array.isArray(meal.foods)
                            ? meal.foods
                            : [meal.foods]
                          ).map((food, foodIndex) => (
                            <span
                              key={food.id || foodIndex}
                              className="rounded-full bg-white px-3 py-1 text-xs font-medium text-gray-600"
                            >
                              {typeof food === "string"
                                ? food
                                : food.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                  </div>
                </div>
              ))}

            </div>
          ) : (
            <div className="mt-5 rounded-xl bg-gray-50 p-6 text-center">
              <Utensils
                size={30}
                className="mx-auto text-gray-300"
              />

              <p className="mt-2 text-sm text-gray-500">
                Meal details are not available for this plan.
              </p>
            </div>
          )}

        </section>

        {/* Benefits */}
        {plan.benefits && (
          <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

            <h2 className="text-xl font-bold text-gray-900">
              General Benefits
            </h2>

            <div className="mt-4 space-y-3">
              {(Array.isArray(plan.benefits)
                ? plan.benefits
                : [plan.benefits]
              ).map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 text-sm text-gray-600"
                >
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-green-600"
                  />

                  <span>
                    {typeof benefit === "string"
                      ? benefit
                      : benefit.name || benefit.description}
                  </span>
                </div>
              ))}
            </div>

          </section>
        )}

        {/* Disclaimer */}
        <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4 text-xs leading-5 text-amber-800">
          This diet plan is provided for general health education and
          wellness awareness. It is not a personalised medical or
          nutritional prescription. Individual needs may vary.
          Consult a qualified healthcare professional or registered
          dietitian for personalised dietary guidance.
        </div>

      </div>
    </MainLayout>
  );
}

function InfoCard({ icon, label, value }) {
  return (
    <div className="rounded-2xl bg-gray-50 p-4">
      <div className="flex items-center gap-2 text-green-600">
        {icon}
        <span className="text-xs font-medium text-gray-500">
          {label}
        </span>
      </div>

      <p className="mt-2 font-bold text-gray-900">
        {value}
      </p>
    </div>
  );
}

export default DietPlanDetails;