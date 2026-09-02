import { useEffect, useState } from "react";
import {
  Apple,
  ChevronLeft,
  ChevronRight,
  Search,
  Utensils,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import {
  getDietPlans,
  searchDietPlans,
  filterDietPlans,
} from "../../services/nutrition.api";

const goals = [
  { value: "", label: "All Plans" },
  { value: "WEIGHT_MANAGEMENT", label: "Weight Management" },
  { value: "HEART_HEALTH", label: "Heart Health" },
  { value: "DIABETES_FRIENDLY", label: "Diabetes Friendly" },
  { value: "HIGH_PROTEIN", label: "High Protein" },
  { value: "GENERAL_WELLNESS", label: "General Wellness" },
];

function DietPlans() {
  const navigate = useNavigate();

  const [plans, setPlans] = useState([]);
  const [search, setSearch] = useState("");
  const [activeGoal, setActiveGoal] = useState("");

  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 9,
    totalPages: 1,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const limit = 9;

  const loadPlans = async () => {
    try {
      setLoading(true);
      setError("");

      let response;

      if (search.trim()) {
        response = await searchDietPlans(search.trim());
      } else if (activeGoal) {
        response = await filterDietPlans({
          goal: activeGoal,
        });
      } else {
        response = await getDietPlans({
          page,
          limit,
        });
      }

      setPlans(response?.data || []);

      setPagination(
        response?.pagination || {
          total: response?.data?.length || 0,
          page,
          limit,
          totalPages: 1,
        }
      );
    } catch (err) {
      console.error("Diet plans loading failed:", err);

      setPlans([]);

      setError(
        err?.response?.data?.message ||
          "Failed to load diet plans"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadPlans();
    }, 300);

    return () => clearTimeout(timer);
  }, [search, activeGoal, page]);

  const handleGoal = (goal) => {
    setActiveGoal(goal);
    setSearch("");
    setPage(1);
  };

  const clearSearch = () => {
    setSearch("");
    setPage(1);
  };

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-green-50 p-3 text-green-600">
            <Apple size={28} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Diet Plans
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Explore general wellness meal plans.
            </p>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4 text-sm text-amber-800">
          These plans are for general health education. Individual
          nutritional needs vary. Consult a qualified healthcare
          professional for personalised dietary advice.
        </div>

        {/* Search */}
        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
          <div className="relative">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setActiveGoal("");
                setPage(1);
              }}
              placeholder="Search diet plans..."
              className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-10 text-sm outline-none focus:border-green-500"
            />

            {search && (
              <button
                type="button"
                onClick={clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400 hover:bg-gray-100"
              >
                <X size={17} />
              </button>
            )}
          </div>
        </div>

        {/* Goals */}
        <section>
          <h2 className="mb-3 text-lg font-bold text-gray-900">
            Plan Goals
          </h2>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {goals.map((goal) => (
              <button
                key={goal.value || "ALL"}
                type="button"
                onClick={() => handleGoal(goal.value)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
                  activeGoal === goal.value
                    ? "bg-green-600 text-white"
                    : "border border-gray-200 bg-white text-gray-600 hover:border-green-300 hover:text-green-600"
                }`}
              >
                {goal.label}
              </button>
            ))}
          </div>
        </section>

        {/* Result */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Available Plans
            </h2>

            {!loading && (
              <p className="mt-1 text-xs text-gray-500">
                {pagination.total ?? plans.length} plans
              </p>
            )}
          </div>

          {activeGoal && (
            <button
              type="button"
              onClick={() => handleGoal("")}
              className="text-sm font-semibold text-green-600"
            >
              Clear filter
            </button>
          )}
        </div>

        {/* Error */}
        {error && (
          <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-64 animate-pulse rounded-2xl bg-gray-100"
              />
            ))}
          </div>
        ) : plans.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-12 text-center">
            <Utensils
              size={40}
              className="mx-auto text-gray-300"
            />

            <h3 className="mt-4 font-semibold text-gray-700">
              No diet plans found
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Try another search or goal.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan) => (
              <article
                key={plan.id}
                onClick={() =>
                  navigate(`/nutrition/diet-plans/${plan.id}`)
                }
                className="group cursor-pointer overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-md"
              >
                {/* Image / Icon */}
                <div className="flex h-40 items-center justify-center bg-green-50">
                  {plan.image ? (
                    <img
                      src={plan.image}
                      alt={plan.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="text-6xl">
                      🥗
                    </div>
                  )}
                </div>

                <div className="p-5">

                  <p className="text-xs font-semibold uppercase tracking-wide text-green-600">
                    {plan.goal?.replaceAll("_", " ") ||
                      "GENERAL WELLNESS"}
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-gray-900">
                    {plan.name}
                  </h3>

                  {plan.shortDescription && (
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-500">
                      {plan.shortDescription}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-2">
                    {plan.durationDays && (
                      <span className="rounded-full bg-gray-50 px-3 py-1 text-xs font-medium text-gray-600">
                        {plan.durationDays} days
                      </span>
                    )}

                    {plan.mealsPerDay && (
                      <span className="rounded-full bg-gray-50 px-3 py-1 text-xs font-medium text-gray-600">
                        {plan.mealsPerDay} meals/day
                      </span>
                    )}

                    {plan.calorieTarget && (
                      <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-600">
                        {plan.calorieTarget} kcal
                      </span>
                    )}
                  </div>

                  <div className="mt-5 border-t pt-4">
                    <span className="text-sm font-semibold text-green-600">
                      View plan →
                    </span>
                  </div>

                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading &&
          plans.length > 0 &&
          !search &&
          !activeGoal &&
          pagination.totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 pt-2">

              <button
                type="button"
                disabled={page <= 1}
                onClick={() =>
                  setPage((current) => current - 1)
                }
                className="flex items-center gap-1 rounded-xl border bg-white px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={17} />
                Previous
              </button>

              <span className="text-sm text-gray-500">
                Page {pagination.page || page} of{" "}
                {pagination.totalPages}
              </span>

              <button
                type="button"
                disabled={page >= pagination.totalPages}
                onClick={() =>
                  setPage((current) => current + 1)
                }
                className="flex items-center gap-1 rounded-xl border bg-white px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <ChevronRight size={17} />
              </button>

            </div>
          )}

      </div>
    </MainLayout>
  );
}

export default DietPlans;