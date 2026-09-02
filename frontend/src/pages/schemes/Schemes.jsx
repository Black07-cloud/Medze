import { useEffect, useState } from "react";
import {
  Search,
  Landmark,
  ArrowRight,
  ShieldCheck,
  Baby,
  HeartPulse,
  Accessibility,
  Brain,
  Users,
  X,
} from "lucide-react";

import {
  getSchemes,
  searchSchemes,
  filterSchemes,
} from "../../services/schemes.api";

const categories = [
  { value: "", label: "All", icon: Landmark },
  { value: "HEALTH", label: "Health", icon: HeartPulse },
  { value: "INSURANCE", label: "Insurance", icon: ShieldCheck },
  { value: "MATERNITY", label: "Maternity", icon: Baby },
  { value: "CHILDCARE", label: "Childcare", icon: Users },
  {
    value: "SENIOR_CITIZEN",
    label: "Senior Citizen",
    icon: Users,
  },
  {
    value: "DISABILITY",
    label: "Disability",
    icon: Accessibility,
  },
  {
    value: "MENTAL_HEALTH",
    label: "Mental Health",
    icon: Brain,
  },
  { value: "OTHER", label: "Other", icon: Landmark },
];

const Schemes = () => {
  const [schemes, setSchemes] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadSchemes = async () => {
    try {
      setLoading(true);
      setError("");

      let response;

      if (search.trim()) {
        response = await searchSchemes({
          query: search.trim(),
          page: 1,
          limit: 20,
        });
      } else if (category) {
        response = await filterSchemes({
          category,
          page: 1,
          limit: 20,
        });
      } else {
        response = await getSchemes({
          page: 1,
          limit: 20,
          sort: "name_asc",
        });
      }

      setSchemes(response?.data || []);
    } catch (err) {
      console.error("SCHEMES ERROR:", err);

      setError(
        err?.response?.data?.message || "Unable to load government schemes",
      );

      setSchemes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadSchemes();
    }, 300);

    return () => clearTimeout(timer);
  }, [search, category]);

  const handleCategory = (value) => {
    setCategory(value);
    setSearch("");
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-600">
              <Landmark size={25} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Government Schemes
              </h1>

              <p className="text-sm text-gray-500">
                Explore healthcare schemes and benefits
              </p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
          <div className="relative">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search government schemes..."
              className="w-full rounded-xl border border-gray-200 py-3 pl-12 pr-10 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>

        {/* Categories */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          {categories.map((item) => {
            const Icon = item.icon;
            const active = category === item.value;

            return (
              <button
                key={item.value}
                onClick={() => handleCategory(item.value)}
                className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-green-600 text-white"
                    : "border border-gray-200 bg-white text-gray-700 hover:border-green-300 hover:bg-green-50"
                }`}
              >
                <Icon size={16} />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="h-52 animate-pulse rounded-2xl bg-white shadow-sm"
              />
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-100 bg-red-50 p-6 text-center">
            <p className="font-medium text-red-600">{error}</p>

            <button
              onClick={loadSchemes}
              className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && schemes.length === 0 && (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
            <Landmark size={42} className="mx-auto mb-3 text-gray-300" />

            <h3 className="font-semibold text-gray-800">No schemes found</h3>

            <p className="mt-1 text-sm text-gray-500">
              Try another search or category.
            </p>
          </div>
        )}

        {/* Scheme Cards */}
        {!loading && !error && schemes.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {schemes.map((scheme) => (
              <div
                key={scheme.id}
                className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-md"
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600">
                    <Landmark size={21} />
                  </div>

                  {scheme.category && (
                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                      {scheme.category.replaceAll("_", " ")}
                    </span>
                  )}
                </div>

                <h2 className="line-clamp-2 text-lg font-bold text-gray-900">
                  {scheme.name}
                </h2>

                <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-500">
                  {scheme.description ||
                    "Healthcare government scheme and benefits information."}
                </p>

                {scheme.state && (
                  <p className="mt-3 text-xs font-medium text-gray-400">
                    Available in: {scheme.state}
                  </p>
                )}

                <button
                  onClick={() => {
                    window.location.href = `/schemes/${scheme.id}`;
                  }}
                  className="mt-5 flex items-center gap-1 text-sm font-semibold text-green-600 transition group-hover:gap-2"
                >
                  View details
                  <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Schemes;
