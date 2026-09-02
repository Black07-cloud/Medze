import { useEffect, useState } from "react";
import {
  useNavigate,
  useSearchParams,
} from "react-router-dom";
const getCategoryEmoji = (category) => {
  const emojis = {
    WOMENS_CARE: "👩",
    CHILD_CARE: "👶",
    DIABETES_CARE: "🩸",
    HEART_CARE: "❤️",
    ELDER_CARE: "👴",
    MENTAL_HEALTH: "🧠",
    RESPIRATORY_CARE: "🫁",
    BONE_JOINT_CARE: "🦴",
    EYE_CARE: "👁️",
    DENTAL_CARE: "🦷",
    SKIN_CARE: "✨",
    IMMUNITY_CARE: "🛡️",
    FITNESS_LIFESTYLE: "🏃",
    SLEEP_CARE: "😴",
  };

  return emojis[category] || "📖";
};
import { BookOpen, ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import MainLayout from "../../components/layout/MainLayout";
import {
  getEducationCategories,
  getEducationArticles,
  searchEducationArticles,
  filterEducationArticles,
} from "../../services/education.api";

function HealthEducation() {
    
  const navigate = useNavigate();

  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
 

  const [page, setPage] = useState(1);
  const limit = 9;

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit,
    totalPages: 1,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
const [searchParams] = useSearchParams();

const initialCategory =
  searchParams.get("category") || "";

const [activeCategory, setActiveCategory] =
  useState(initialCategory);
  
  // Load categories
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const response = await getEducationCategories();

        setCategories(response?.data || []);
      } catch (err) {
        console.error("EDUCATION CATEGORIES ERROR:", err);
      }
    };

    loadCategories();
  }, []);

  // Load articles
  useEffect(() => {
    const loadArticles = async () => {
      try {
        setLoading(true);
        setError("");

        let response;

        if (search.trim()) {
          response = await searchEducationArticles(search.trim());
        } else if (activeCategory) {
          response = await filterEducationArticles(activeCategory);
        } else {
          response = await getEducationArticles({
            page,
            limit,
            sort: "newest",
          });
        }

        setArticles(response?.data || []);

        setPagination(
          response?.pagination || {
            total: response?.data?.length || 0,
            page,
            limit,
            totalPages: 1,
          },
        );
      } catch (err) {
        console.error("EDUCATION ARTICLES ERROR:", err);

        setArticles([]);

        setError(
          err?.response?.data?.message || "Failed to load health education",
        );
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(loadArticles, 300);

    return () => clearTimeout(timer);
  }, [search, activeCategory, page]);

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
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-green-50 p-3 text-green-600">
            <BookOpen size={28} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Health Education
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Learn about health, wellness and common health topics.
            </p>
          </div>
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
                setActiveCategory("");
                setPage(1);
              }}
              placeholder="Search health articles..."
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
        {/* Categories */}
        {categories.length > 0 && (
          <section>
            <h2 className="mb-3 text-lg font-bold text-gray-900">
              Browse by Category
            </h2>

            <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
              {/* All */}
              <button
                type="button"
                onClick={() => handleCategory("")}
                className={`rounded-2xl border p-4 text-left transition ${
                  !activeCategory
                    ? "border-green-500 bg-green-50 text-green-700 shadow-sm"
                    : "border-gray-100 bg-white text-gray-700 hover:border-green-200 hover:bg-green-50"
                }`}
              >
                <div className="text-2xl">📚</div>

                <p className="mt-2 text-sm font-semibold">All Topics</p>

                <p className="mt-1 text-xs text-gray-400">
                  All health articles
                </p>
              </button>

              {/* Categories */}
              {categories.map((category) => (
                <button
                  key={category.key}
                  type="button"
                  onClick={() => handleCategory(category.key)}
                  className={`rounded-2xl border p-4 text-left transition ${
                    activeCategory === category.key
                      ? "border-green-500 bg-green-50 text-green-700 shadow-sm"
                      : "border-gray-100 bg-white text-gray-700 hover:border-green-200 hover:bg-green-50"
                  }`}
                >
                  <div className="text-2xl">
                    {getCategoryEmoji(category.key)}
                  </div>

                  <p className="mt-2 text-sm font-semibold">{category.title}</p>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Heading */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Health Articles</h2>

            {!loading && (
              <p className="mt-1 text-xs text-gray-500">
                {pagination.total ?? articles.length} articles
              </p>
            )}
          </div>

          {(search || activeCategory) && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("");
                setPage(1);
              }}
              className="text-sm font-semibold text-green-600"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Error */}
        {error && (
          <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Articles */}
        {loading ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-64 animate-pulse rounded-2xl bg-gray-100"
              />
            ))}
          </div>
        ) : articles.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-12 text-center">
            <BookOpen size={40} className="mx-auto text-gray-300" />

            <h3 className="mt-4 font-semibold text-gray-700">
              No articles found
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Try another search or category.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <article
                key={article.id}
                onClick={() => navigate(`/education/${article.id}`)}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-md"
              >
                <div className="flex h-40 items-center justify-center bg-green-50">
                  {article.image ? (
                    <img
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <BookOpen size={56} className="text-green-400" />
                  )}
                </div>

                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-green-600">
                    {article.category?.replaceAll("_", " ") || "HEALTH"}
                  </p>

                  <h3 className="mt-2 line-clamp-2 text-lg font-bold text-gray-900">
                    {article.title}
                  </h3>

                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-500">
                    {article.shortDescription ||
                      article.overview ||
                      article.description ||
                      "Health education article"}
                  </p>

                  <div className="mt-5 border-t pt-4">
                    <span className="text-sm font-semibold text-green-600">
                      Read article →
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading &&
          articles.length > 0 &&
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

        {/* Disclaimer */}
        <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4 text-xs leading-5 text-amber-800">
          This content is provided for general health education and awareness.
          It is not a diagnosis or personalised medical advice. Consult a
          qualified healthcare professional for individual health concerns.
        </div>
      </div>
    </MainLayout>
  );
}

export default HealthEducation;
