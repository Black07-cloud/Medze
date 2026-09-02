import { useEffect, useState } from "react";
import {
  Apple,
  ChevronLeft,
  ChevronRight,
  Filter,
  Search,
  Utensils,
  X,
} from "lucide-react";
import MainLayout from "../../components/layout/MainLayout";
import {
  getFoods,
  searchFoods,
  filterFoods,
} from "../../services/nutrition.api";
import { useNavigate } from "react-router-dom";

const categories = [
  { value: "", label: "All" },
  { value: "FRUITS", label: "Fruits" },
  { value: "VEGETABLES", label: "Vegetables" },
  { value: "GRAINS", label: "Grains" },
  { value: "PROTEIN", label: "Protein" },
  { value: "DAIRY", label: "Dairy" },
  { value: "BEVERAGES", label: "Beverages" },
  { value: "NUTS", label: "Nuts" },
  { value: "SEAFOOD", label: "Seafood" },
  { value: "FAST_FOOD", label: "Fast Food" },
  { value: "DESSERT", label: "Dessert" },
  { value: "OTHER", label: "Other" },
];

const categoryEmoji = {
  FRUITS: "🍎",
  VEGETABLES: "🥦",
  GRAINS: "🌾",
  PROTEIN: "🍗",
  DAIRY: "🥛",
  BEVERAGES: "🥤",
  NUTS: "🥜",
  SEAFOOD: "🐟",
  FAST_FOOD: "🍔",
  DESSERT: "🍰",
  OTHER: "🍽️",
};

function Nutrition() {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("");

  const [sort, setSort] = useState("name_asc");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 12,
    totalPages: 1,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const limit = 12;

  const loadFoods = async () => {
    try {
      setLoading(true);
      setError("");

      let response;

      if (search.trim()) {
        response = await searchFoods(search.trim());
      } else if (activeCategory) {
        response = await filterFoods({
          category: activeCategory,
        });
      } else {
        response = await getFoods({
          page,
          limit,
          sort,
        });
      }

      setFoods(response?.data || []);

      setPagination(
        response?.pagination || {
          total: response?.data?.length || 0,
          page,
          limit,
          totalPages: 1,
        },
      );
    } catch (err) {
      console.error("Nutrition loading failed:", err);

      setFoods([]);

      setError(err?.response?.data?.message || "Failed to load nutrition data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadFoods();
    }, 300);

    return () => clearTimeout(timer);
  }, [search, activeCategory, page, sort]);

  const handleCategory = (category) => {
    setActiveCategory(category);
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

        <div className="flex flex-wrap gap-2">
  <button
    onClick={() => navigate("/nutrition")}
    className="rounded-xl bg-green-600 px-4 py-2 text-sm font-semibold text-white"
  >
    Foods
  </button>

  <button
    onClick={() => navigate("/nutrition/diet-plans")}
    className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:border-green-300 hover:text-green-600"
  >
    Diet Plans
  </button>

  <button
    onClick={() => navigate("/nutrition/tips")}
    className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:border-green-300 hover:text-green-600"
  >
    Health Tips
  </button>
</div>
        <div>
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-green-50 p-3 text-green-600">
              <Apple size={28} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Diet & Nutrition
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Explore foods and their approximate nutrition information.
              </p>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4 text-sm text-amber-800">
          Nutrition values are educational approximations for general wellness.
          They are not a replacement for product labels or professional dietary
          advice.
        </div>

        {/* Search + Sort */}
        <div className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm md:flex-row">
          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setActiveCategory("");
                setPage(1);
              }}
              placeholder="Search foods..."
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

          <div className="flex items-center gap-2 rounded-xl border border-gray-200 px-3">
            <Filter size={17} className="text-gray-400" />

            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setPage(1);
              }}
              className="bg-transparent py-3 text-sm outline-none"
              disabled={Boolean(search || activeCategory)}
            >
              <option value="name_asc">A → Z</option>
              <option value="calories_low">Calories: Low</option>
              <option value="calories_high">Calories: High</option>
            </select>
          </div>
        </div>

        {/* Categories */}
        <section>
          <h2 className="mb-3 text-lg font-bold text-gray-900">Categories</h2>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category.value || "ALL"}
                type="button"
                onClick={() => handleCategory(category.value)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
                  activeCategory === category.value
                    ? "bg-green-600 text-white"
                    : "border border-gray-200 bg-white text-gray-600 hover:border-green-300 hover:text-green-600"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </section>

        {/* Result info */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Foods</h2>

            {!loading && (
              <p className="mt-1 text-xs text-gray-500">
                {pagination.total ?? foods.length} food items
              </p>
            )}
          </div>

          {activeCategory && (
            <button
              type="button"
              onClick={() => handleCategory("")}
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
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="h-72 animate-pulse rounded-2xl bg-gray-100"
              />
            ))}
          </div>
        ) : foods.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-12 text-center">
            <Utensils size={40} className="mx-auto text-gray-300" />

            <h3 className="mt-4 font-semibold text-gray-700">No foods found</h3>

            <p className="mt-1 text-sm text-gray-500">
              Try another search or category.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {foods.map((food) => (
              <article
                key={food.id}
                onClick={() => navigate(`/nutrition/${food.id}`)}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-md"
              >
                <div className="flex h-32 items-center justify-center bg-green-50 text-6xl">
                  {categoryEmoji[food.category] || "🍽️"}
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-gray-900">{food.name}</h3>

                      <p className="mt-1 text-xs font-medium text-green-600">
                        {food.category?.replaceAll("_", " ")}
                      </p>
                    </div>

                    <div className="rounded-lg bg-orange-50 px-2 py-1 text-xs font-bold text-orange-600">
                      {food.calories ?? "--"} kcal
                    </div>
                  </div>

                  {food.description && (
                    <p className="mt-3 line-clamp-2 text-sm text-gray-500">
                      {food.description}
                    </p>
                  )}

                  <div className="mt-4 grid grid-cols-3 gap-2">
                    <div className="rounded-lg bg-gray-50 p-2 text-center">
                      <p className="text-xs text-gray-400">Protein</p>
                      <p className="mt-1 text-sm font-semibold text-gray-700">
                        {food.protein ?? "--"}g
                      </p>
                    </div>

                    <div className="rounded-lg bg-gray-50 p-2 text-center">
                      <p className="text-xs text-gray-400">Carbs</p>
                      <p className="mt-1 text-sm font-semibold text-gray-700">
                        {food.carbohydrates ?? "--"}g
                      </p>
                    </div>

                    <div className="rounded-lg bg-gray-50 p-2 text-center">
                      <p className="text-xs text-gray-400">Fat</p>
                      <p className="mt-1 text-sm font-semibold text-gray-700">
                        {food.fat ?? "--"}g
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 border-t pt-3">
                    <p className="text-xs text-gray-500">Serving size</p>

                    <p className="mt-1 text-sm font-medium text-gray-700">
                      {food.servingSize || "Not specified"}
                    </p>
                  </div>

                  {food.recommendedFor && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {(Array.isArray(food.recommendedFor)
                        ? food.recommendedFor
                        : [food.recommendedFor]
                      ).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-green-50 px-2 py-1 text-[11px] font-medium text-green-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading &&
          foods.length > 0 &&
          !search &&
          !activeCategory &&
          pagination.totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 pt-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((current) => current - 1)}
                className="flex items-center gap-1 rounded-xl border bg-white px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={17} />
                Previous
              </button>

              <span className="text-sm text-gray-500">
                Page {pagination.page || page} of {pagination.totalPages}
              </span>

              <button
                type="button"
                disabled={page >= pagination.totalPages}
                onClick={() => setPage((current) => current + 1)}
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

export default Nutrition;
