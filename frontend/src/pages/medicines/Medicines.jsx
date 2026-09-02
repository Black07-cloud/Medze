import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Filter,
  Pill,
  Search,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import MainLayout from "../../components/layout/MainLayout";

import {
  getMedicines,
  searchMedicines,
  searchMedicinesByDisease,
  filterMedicines,
} from "../../services/medicine.api";

function Medicines() {
  const navigate = useNavigate();

  const [medicines, setMedicines] = useState([]);

  const [search, setSearch] = useState("");
  const [disease, setDisease] = useState("");

  const [activeSearch, setActiveSearch] = useState("");
  const [activeDisease, setActiveDisease] =
    useState("");

  const [filterOpen, setFilterOpen] =
    useState(false);

  const [category, setCategory] = useState("");

  const [page, setPage] = useState(1);

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 12,
    totalPages: 1,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================================================
  // LOAD MEDICINES
  // =========================================================

  useEffect(() => {
    let cancelled = false;

    const loadMedicines = async () => {
      try {
        setLoading(true);
        setError("");

        let response;

        if (activeDisease.trim()) {
          response =
            await searchMedicinesByDisease(
              activeDisease.trim(),
              {
                page,
                limit: 12,
              }
            );
        } else if (activeSearch.trim()) {
          response = await searchMedicines(
            activeSearch.trim(),
            {
              page,
              limit: 12,
            }
          );
        } else if (category) {
          response = await filterMedicines({
            category,
            page,
            limit: 12,
          });
        } else {
          response = await getMedicines({
            page,
            limit: 12,
          });
        }

        if (cancelled) return;

        const data = Array.isArray(
          response?.data
        )
          ? response.data
          : [];

        setMedicines(data);

        setPagination(
          response?.pagination || {
            total: data.length,
            page,
            limit: 12,
            totalPages: 1,
          }
        );
      } catch (err) {
        if (cancelled) return;

        console.error(
          "MEDICINES ERROR:",
          err
        );

        setError(
          err?.response?.data?.message ||
            "Failed to load medicines."
        );

        setMedicines([]);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadMedicines();

    return () => {
      cancelled = true;
    };
  }, [
    page,
    activeSearch,
    activeDisease,
    category,
  ]);

  // =========================================================
  // SEARCH
  // =========================================================

  const handleSearch = (event) => {
    event.preventDefault();

    setPage(1);
    setActiveDisease("");
    setDisease("");
    setCategory("");
    setActiveSearch(search.trim());
  };

  // =========================================================
  // DISEASE SEARCH
  // =========================================================

  const handleDiseaseSearch = (event) => {
    event.preventDefault();

    setPage(1);
    setActiveSearch("");
    setSearch("");
    setCategory("");
    setActiveDisease(disease.trim());
  };

  // =========================================================
  // CLEAR SEARCH
  // =========================================================

  const clearSearch = () => {
    setSearch("");
    setDisease("");
    setActiveSearch("");
    setActiveDisease("");
    setCategory("");
    setPage(1);
  };

  // =========================================================
  // CATEGORY FILTER
  // =========================================================

  const handleCategory = (value) => {
    setCategory(value);
    setActiveSearch("");
    setActiveDisease("");
    setSearch("");
    setDisease("");
    setPage(1);
    setFilterOpen(false);
  };

  // =========================================================
  // FORMAT MEDICINE DATA
  // =========================================================

  const getMedicineName = (medicine) =>
    medicine.name ||
    medicine.medicineName ||
    "Unknown Medicine";

  const getGenericName = (medicine) =>
    medicine.genericName ||
    medicine.generic ||
    "";

  const getCategory = (medicine) =>
    medicine.category ||
    medicine.type ||
    "Medicine";

  const getDescription = (medicine) =>
    medicine.shortDescription ||
    medicine.description ||
    medicine.uses ||
    "Medicine information available.";

  // =========================================================
  // UI
  // =========================================================

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="mb-6">

          <button
            type="button"
            onClick={() => navigate("/")}
            className="mb-5 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-800"
          >
            <ArrowLeft size={17} />

            Back to Dashboard
          </button>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
                <Pill size={26} />
              </div>

              <div>

                <h1 className="text-2xl font-bold text-gray-900">
                  Medicines
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                  Search and explore medicine information
                </p>

              </div>

            </div>

            <button
              type="button"
              onClick={() =>
                navigate("/medicines/my")
              }
              className="rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
            >
              My Medicines
            </button>

          </div>

        </div>

        {/* =================================================
            SEARCH
        ================================================= */}

        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

          <form
            onSubmit={handleSearch}
            className="flex flex-col gap-3 sm:flex-row"
          >

            <div className="relative flex-1">

              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search medicine..."
                className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-green-500"
              />

            </div>

            <button
              type="submit"
              className="rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white hover:bg-green-700"
            >
              Search
            </button>

            <button
              type="button"
              onClick={() =>
                setFilterOpen(
                  (value) => !value
                )
              }
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              <Filter size={17} />

              Filter
            </button>

          </form>

          {/* Disease search */}

          <form
            onSubmit={handleDiseaseSearch}
            className="mt-3 flex flex-col gap-3 sm:flex-row"
          >

            <input
              type="text"
              value={disease}
              onChange={(event) =>
                setDisease(event.target.value)
              }
              placeholder="Search medicines by disease..."
              className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
            />

            <button
              type="submit"
              className="rounded-xl border border-green-200 bg-green-50 px-5 py-3 text-sm font-semibold text-green-700 hover:bg-green-100"
            >
              Search Disease
            </button>

          </form>

          {/* Active search */}

          {(activeSearch ||
            activeDisease ||
            category) && (
            <div className="mt-4 flex flex-wrap items-center gap-2">

              <span className="text-xs text-gray-500">
                Active:
              </span>

              {activeSearch && (
                <span className="flex items-center gap-1 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                  {activeSearch}

                  <button
                    type="button"
                    onClick={clearSearch}
                  >
                    <X size={13} />
                  </button>
                </span>
              )}

              {activeDisease && (
                <span className="flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                  Disease:{" "}
                  {activeDisease}

                  <button
                    type="button"
                    onClick={clearSearch}
                  >
                    <X size={13} />
                  </button>
                </span>
              )}

              {category && (
                <span className="flex items-center gap-1 rounded-full bg-purple-50 px-3 py-1.5 text-xs font-semibold text-purple-700">
                  {category}

                  <button
                    type="button"
                    onClick={clearSearch}
                  >
                    <X size={13} />
                  </button>
                </span>
              )}

            </div>
          )}

        </section>

        {/* =================================================
            FILTER
        ================================================= */}

        {filterOpen && (
          <section className="mt-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

            <h2 className="mb-3 text-sm font-bold text-gray-800">
              Medicine Category
            </h2>

            <div className="flex flex-wrap gap-2">

              {[
                "TABLET",
                "CAPSULE",
                "SYRUP",
                "INJECTION",
                "CREAM",
                "DROPS",
              ].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() =>
                    handleCategory(item)
                  }
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                    category === item
                      ? "bg-green-600 text-white"
                      : "bg-gray-50 text-gray-700 hover:bg-green-50"
                  }`}
                >
                  {item}
                </button>
              ))}

              <button
                type="button"
                onClick={clearSearch}
                className="rounded-lg bg-gray-100 px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-200"
              >
                Clear
              </button>

            </div>

          </section>
        )}

        {/* =================================================
            ERROR
        ================================================= */}

        {error && (
          <div className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* =================================================
            RESULT HEADER
        ================================================= */}

        <div className="mb-4 mt-6 flex items-center justify-between">

          <div>

            <h2 className="font-bold text-gray-900">
              Medicine List
            </h2>

            {!loading && (
              <p className="mt-1 text-xs text-gray-500">
                {pagination.total} medicine
                {pagination.total === 1
                  ? ""
                  : "s"} found
              </p>
            )}

          </div>

        </div>

        {/* =================================================
            LOADING
        ================================================= */}

        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {Array.from({
              length: 8,
            }).map((_, index) => (
              <div
                key={index}
                className="h-56 animate-pulse rounded-2xl bg-gray-100"
              />
            ))}

          </div>
        ) : medicines.length === 0 ? (
          /* EMPTY */
          <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-12 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-50 text-gray-400">
              <Pill size={30} />
            </div>

            <h2 className="mt-4 font-bold text-gray-800">
              No medicines found
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Try another medicine name, disease, or filter.
            </p>

            <button
              type="button"
              onClick={clearSearch}
              className="mt-5 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
            >
              Clear Search
            </button>

          </div>
        ) : (
          /* =================================================
             CARDS
          ================================================= */

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {medicines.map((medicine) => (
              <article
                key={medicine.id}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-md"
              >

                {/* Image */}

                <div className="flex h-36 items-center justify-center bg-gray-50">

                  {medicine.image ? (
                    <img
                      src={medicine.image}
                      alt={getMedicineName(
                        medicine
                      )}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
                      <Pill size={30} />
                    </div>
                  )}

                </div>

                {/* Content */}

                <div className="p-4">

                  <span className="inline-block rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-bold text-green-700">
                    {getCategory(
                      medicine
                    )}
                  </span>

                  <h3 className="mt-3 line-clamp-1 font-bold text-gray-900">
                    {getMedicineName(
                      medicine
                    )}
                  </h3>

                  {getGenericName(
                    medicine
                  ) && (
                    <p className="mt-1 line-clamp-1 text-xs text-gray-500">
                      {getGenericName(
                        medicine
                      )}
                    </p>
                  )}

                  <p className="mt-3 line-clamp-2 text-xs leading-5 text-gray-500">
                    {getDescription(
                      medicine
                    )}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        `/medicines/${medicine.id}`
                      )
                    }
                    className="mt-4 w-full rounded-xl border border-green-200 py-2.5 text-xs font-bold text-green-700 transition hover:bg-green-50"
                  >
                    View Details
                  </button>

                </div>

              </article>
            ))}

          </div>
        )}

        {/* =================================================
            PAGINATION
        ================================================= */}

        {!loading &&
          medicines.length > 0 &&
          pagination.totalPages > 1 && (
            <div className="mt-6 flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">

              <button
                type="button"
                disabled={page <= 1}
                onClick={() =>
                  setPage((current) =>
                    Math.max(
                      1,
                      current - 1
                    )
                  )
                }
                className="flex items-center gap-1 rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={16} />

                Previous
              </button>

              <span className="text-sm text-gray-500">
                Page{" "}
                <strong className="text-gray-800">
                  {pagination.page}
                </strong>{" "}
                of{" "}
                <strong className="text-gray-800">
                  {pagination.totalPages}
                </strong>
              </span>

              <button
                type="button"
                disabled={
                  page >=
                  pagination.totalPages
                }
                onClick={() =>
                  setPage((current) =>
                    Math.min(
                      pagination.totalPages,
                      current + 1
                    )
                  )
                }
                className="flex items-center gap-1 rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next

                <ChevronRight size={16} />
              </button>

            </div>
          )}

      </div>
    </MainLayout>
  );
}

export default Medicines;