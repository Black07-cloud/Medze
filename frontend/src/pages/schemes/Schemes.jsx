import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Filter,
  MapPin,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Loader2,
  AlertCircle,
  X,
} from "lucide-react";

import MainLayout from "../../components/layout/MainLayout";
import {
  getSchemes,
  searchSchemes,
  filterSchemes,
} from "../../services/schemes.api";

const CATEGORIES = [
  { value: "", label: "All Categories" },
  { value: "HEALTH", label: "Health" },
  { value: "INSURANCE", label: "Insurance" },
  { value: "MATERNITY", label: "Maternity" },
  { value: "CHILDCARE", label: "Childcare" },
  { value: "SENIOR_CITIZEN", label: "Senior Citizen" },
  { value: "DISABILITY", label: "Disability" },
  { value: "MENTAL_HEALTH", label: "Mental Health" },
  { value: "OTHER", label: "Other" },
];

const Schemes = () => {
  const navigate = useNavigate();

  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [state, setState] = useState("");

  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 9,
    totalPages: 1,
  });

  const [showFilters, setShowFilters] = useState(false);

  const limit = 9;

  const loadSchemes = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      let response;

      /*
       * Search + filter combination
       *
       * Backend currently has separate:
       * /schemes
       * /schemes/search
       * /schemes/filter
       *
       * So search takes priority.
       */
      if (search.trim()) {
        response = await searchSchemes({
          query: search.trim(),
          page,
          limit,
          sort: "name_asc",
        });
      } else if (category || state) {
        response = await filterSchemes({
          category: category || undefined,
          state: state.trim() || undefined,
          page,
          limit,
          sort: "name_asc",
        });
      } else {
        response = await getSchemes({
          page,
          limit,
          sort: "name_asc",
        });
      }

      /*
       * API response:
       *
       * {
       *   success: true,
       *   data: [...],
       *   pagination: {...}
       * }
       */
      if (response?.success) {
        setSchemes(Array.isArray(response.data) ? response.data : []);

        setPagination(
          response.pagination || {
            total: 0,
            page,
            limit,
            totalPages: 1,
          },
        );
      } else {
        setSchemes([]);
        setError(response?.message || "Unable to load schemes");
      }
    } catch (err) {
      console.error("SCHEMES ERROR:", err);

      setSchemes([]);

      setError(
        err?.response?.data?.message || "Unable to load government schemes",
      );
    } finally {
      setLoading(false);
    }
  }, [category, page, search, state]);

  useEffect(() => {
    void Promise.resolve().then(loadSchemes);
  }, [loadSchemes]);

  const handleSearch = (event) => {
    setSearch(event.target.value);
    setPage(1);
  };

  const handleCategoryChange = (event) => {
    setCategory(event.target.value);
    setPage(1);
  };

  const handleStateChange = (event) => {
    setState(event.target.value);
    setPage(1);
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setState("");
    setPage(1);
  };

  const hasFilters =
    search.trim() !== "" || category !== "" || state.trim() !== "";

  const getCategoryLabel = (value) => {
    const categoryItem = CATEGORIES.find((item) => item.value === value);

    return categoryItem?.label || value?.replaceAll("_", " ");
  };

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Government Health Schemes
              </h1>

              <p className="mt-2 text-gray-600">
                Discover government healthcare schemes and benefits available to
                you.
              </p>
            </div>

            <div className="text-sm text-gray-500">
              {pagination.total} schemes available
            </div>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="bg-white border rounded-2xl shadow-sm p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

              <input
                type="text"
                value={search}
                onChange={handleSearch}
                placeholder="Search government schemes..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />

              {search && (
                <button
                  onClick={() => {
                    setSearch("");
                    setPage(1);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Category */}
            <select
              value={category}
              onChange={handleCategoryChange}
              className="w-full lg:w-56 px-4 py-3 border border-gray-300 rounded-xl bg-white outline-none focus:ring-2 focus:ring-blue-500"
            >
              {CATEGORIES.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>

            {/* Filter button */}
            <button
              onClick={() => setShowFilters((value) => !value)}
              className={`flex items-center justify-center gap-2 px-5 py-3 rounded-xl border transition ${
                showFilters || state
                  ? "bg-blue-50 border-blue-300 text-blue-700"
                  : "border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Filter className="w-5 h-5" />
              Filters
            </button>
          </div>

          {/* Extra Filters */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t">
              <div className="flex flex-col md:flex-row gap-3">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    State
                  </label>

                  <input
                    type="text"
                    value={state}
                    onChange={handleStateChange}
                    placeholder="Enter state"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {hasFilters && (
                  <div className="flex items-end">
                    <button
                      onClick={clearFilters}
                      className="px-5 py-3 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 transition"
                    >
                      Clear Filters
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Active filters */}
          {hasFilters && (
            <div className="flex flex-wrap items-center gap-2 mt-4">
              <span className="text-sm text-gray-500">Active:</span>

              {search && (
                <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm">
                  Search: {search}
                </span>
              )}

              {category && (
                <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">
                  {getCategoryLabel(category)}
                </span>
              )}

              {state && (
                <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-sm">
                  {state}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 shrink-0" />

            <div>
              <p className="font-medium text-red-800">Unable to load schemes</p>

              <p className="text-sm text-red-700 mt-1">{error}</p>

              <button
                onClick={loadSchemes}
                className="mt-3 text-sm font-medium text-red-700 underline"
              >
                Try again
              </button>
            </div>
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="min-h-[400px] flex items-center justify-center">
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />

              <p className="text-gray-500">Loading government schemes...</p>
            </div>
          </div>
        ) : schemes.length === 0 ? (
          /* Empty State */
          <div className="bg-white border rounded-2xl p-10 text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-gray-100 flex items-center justify-center">
              <Search className="w-7 h-7 text-gray-400" />
            </div>

            <h2 className="mt-4 text-xl font-semibold text-gray-900">
              No schemes found
            </h2>

            <p className="mt-2 text-gray-500">
              Try changing your search or filters.
            </p>

            {hasFilters && (
              <button
                onClick={clearFilters}
                className="mt-5 px-5 py-2.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
              >
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Scheme Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {schemes.map((scheme) => (
                <div
                  key={scheme.id}
                  className="bg-white border rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition group"
                >
                  {/* Image */}
                  {scheme.image ? (
                    <div className="h-44 bg-gray-100 overflow-hidden">
                      <img
                        src={scheme.image}
                        alt={scheme.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    </div>
                  ) : (
                    <div className="h-44 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
                      <div className="text-blue-600 text-4xl font-bold">+</div>
                    </div>
                  )}

                  {/* Content */}
                  <div className="p-5">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-3">
                      {scheme.category && (
                        <span className="px-2.5 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-medium">
                          {getCategoryLabel(scheme.category)}
                        </span>
                      )}

                      {scheme.state && (
                        <span className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 text-xs flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {scheme.state}
                        </span>
                      )}
                    </div>

                    {/* Name */}
                    <h2 className="text-lg font-semibold text-gray-900 line-clamp-2 min-h-[56px]">
                      {scheme.name}
                    </h2>

                    {/* Description */}
                    <p className="mt-3 text-sm text-gray-600 leading-6 line-clamp-3 min-h-[72px]">
                      {scheme.description ||
                        "Government healthcare scheme providing health-related benefits."}
                    </p>

                    {/* Benefits preview */}
                    {Array.isArray(scheme.benefits) &&
                      scheme.benefits.length > 0 && (
                        <div className="mt-4">
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                            Key Benefit
                          </p>

                          <p className="mt-1 text-sm text-gray-700 line-clamp-2">
                            {scheme.benefits[0]}
                          </p>
                        </div>
                      )}

                    {/* Actions */}
                    <div className="flex gap-2 mt-5">
                      <button
                        onClick={() => navigate(`/schemes/${scheme.id}`)}
                        className="flex-1 px-4 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition"
                      >
                        View Details
                      </button>

                      {scheme.website && (
                        <a
                          href={scheme.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(event) => event.stopPropagation()}
                          className="px-3 py-2.5 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 transition"
                          title="Official Website"
                        >
                          <ExternalLink className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 bg-white border rounded-2xl p-4">
                <p className="text-sm text-gray-500">
                  Page {pagination.page} of {pagination.totalPages}
                </p>

                <div className="flex items-center gap-2">
                  <button
                    disabled={page <= 1}
                    onClick={() =>
                      setPage((current) => Math.max(current - 1, 1))
                    }
                    className="p-2.5 rounded-lg border border-gray-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 transition"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <div className="px-4 py-2 text-sm font-medium text-gray-700">
                    {page}
                  </div>

                  <button
                    disabled={page >= pagination.totalPages}
                    onClick={() =>
                      setPage((current) =>
                        Math.min(current + 1, pagination.totalPages),
                      )
                    }
                    className="p-2.5 rounded-lg border border-gray-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 transition"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </MainLayout>
  );
};

export default Schemes;
