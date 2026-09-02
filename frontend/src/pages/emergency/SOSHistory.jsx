import { useEffect, useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  ChevronRight,
  Clock3,
  MapPin,
  ShieldAlert,
  UserRound,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import MainLayout from "../../components/layout/MainLayout";
import { getSOSHistory } from "../../services/emergency.api";

const formatDate = (date) => {
  if (!date) return "Unknown date";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatTime = (date) => {
  if (!date) return "Unknown time";

  return new Date(date).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getStatusStyle = (status) => {
  switch (status) {
    case "TRIGGERED":
      return "bg-red-50 text-red-700";

    case "CANCELLED":
      return "bg-gray-100 text-gray-600";

    default:
      return "bg-yellow-50 text-yellow-700";
  }
};

function SOSHistory() {
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    pages: 1,
  });

  const loadHistory = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getSOSHistory({
        page,
        limit: 10,
        sort: "newest",
      });

      const data = Array.isArray(response?.data)
        ? response.data
        : [];

      setHistory(data);

      setPagination(
        response?.pagination || {
          total: data.length,
          page,
          limit: 10,
          pages: 1,
        }
      );
    } catch (err) {
      console.error("SOS HISTORY ERROR:", err);

      setError(
        err?.response?.data?.message ||
          "Failed to load SOS history."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    const fetchHistory = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getSOSHistory({
          page,
          limit: 10,
          sort: "newest",
        });

        if (cancelled) return;

        const data = Array.isArray(response?.data)
          ? response.data
          : [];

        setHistory(data);

        setPagination(
          response?.pagination || {
            total: data.length,
            page,
            limit: 10,
            pages: 1,
          }
        );
      } catch (err) {
        if (cancelled) return;

        console.error(
          "SOS HISTORY ERROR:",
          err
        );

        setError(
          err?.response?.data?.message ||
            "Failed to load SOS history."
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchHistory();

    return () => {
      cancelled = true;
    };
  }, [page]);

  return (
    <MainLayout>
      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <div className="mb-6">
          <button
            type="button"
            onClick={() => navigate("/emergency")}
            className="mb-5 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-800"
          >
            <ArrowLeft size={17} />
            Back to Emergency
          </button>

          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <ShieldAlert size={25} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                SOS History
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                View your previous emergency SOS activity
              </p>
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {error}

            <button
              type="button"
              onClick={loadHistory}
              className="ml-3 font-semibold underline"
            >
              Retry
            </button>
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 4 }).map(
              (_, index) => (
                <div
                  key={index}
                  className="h-32 animate-pulse rounded-2xl bg-gray-100"
                />
              )
            )}
          </div>
        ) : history.length === 0 ? (
          /* Empty state */
          <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-10 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
              <ShieldAlert size={30} />
            </div>

            <h2 className="mt-4 font-bold text-gray-800">
              No SOS history
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Your emergency SOS activity will appear here.
            </p>

            <button
              type="button"
              onClick={() => navigate("/emergency")}
              className="mt-5 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700"
            >
              Go to Emergency
            </button>
          </div>
        ) : (
          <>
            {/* History list */}
            <div className="space-y-4">
              {history.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                    {/* Left */}
                    <div className="flex min-w-0 gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
                        <ShieldAlert size={23} />
                      </div>

                      <div className="min-w-0">

                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="font-bold text-gray-900">
                            Emergency SOS
                          </h2>

                          <span
                            className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${getStatusStyle(
                              item.status
                            )}`}
                          >
                            {item.status}
                          </span>
                        </div>

                        {/* Date */}
                        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <CalendarDays size={13} />

                            {formatDate(
                              item.triggeredAt ||
                                item.createdAt
                            )}
                          </span>

                          <span className="flex items-center gap-1">
                            <Clock3 size={13} />

                            {formatTime(
                              item.triggeredAt ||
                                item.createdAt
                            )}
                          </span>
                        </div>

                        {/* Contact */}
                        {item.contact && (
                          <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                            <UserRound size={15} />

                            <span>
                              {item.contact.name}
                            </span>

                            {item.contact.phoneNumber && (
                              <span className="text-gray-400">
                                •{" "}
                                {
                                  item.contact
                                    .phoneNumber
                                }
                              </span>
                            )}
                          </div>
                        )}

                        {/* Location */}
                        {item.latitude != null &&
                          item.longitude != null && (
                            <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                              <MapPin size={14} />

                              <span>
                                {Number(
                                  item.latitude
                                ).toFixed(5)}
                                ,{" "}
                                {Number(
                                  item.longitude
                                ).toFixed(5)}
                              </span>
                            </div>
                          )}

                        {/* Message */}
                        {item.message && (
                          <p className="mt-3 rounded-lg bg-gray-50 p-3 text-xs text-gray-600">
                            {item.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Details */}
                    <button
                      type="button"
                      onClick={() =>
                        navigate(
                          `/emergency/history/${item.id}`
                        )
                      }
                      className="flex shrink-0 items-center justify-center gap-1 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                    >
                      Details
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="mt-6 flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">

                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() =>
                    setPage((current) =>
                      Math.max(1, current - 1)
                    )
                  }
                  className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>

                <span className="text-sm text-gray-500">
                  Page{" "}
                  <span className="font-semibold text-gray-800">
                    {pagination.page}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-gray-800">
                    {pagination.pages}
                  </span>
                </span>

                <button
                  type="button"
                  disabled={
                    page >= pagination.pages
                  }
                  onClick={() =>
                    setPage((current) =>
                      Math.min(
                        pagination.pages,
                        current + 1
                      )
                    )
                  }
                  className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>

              </div>
            )}
          </>
        )}
      </div>
    </MainLayout>
  );
}

export default SOSHistory;