import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock3,
  Hospital,
  Stethoscope,
  XCircle,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import MainLayout from "../../components/layout/MainLayout";
import {
  getAppointments,
  cancelAppointment,
} from "../../services/appointment.api";

function Appointments() {
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState({
    upcoming: [],
    completed: [],
    cancelled: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

  // =========================================================
  // LOAD APPOINTMENTS
  // =========================================================

  useEffect(() => {
    let cancelled = false;

    const loadData = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAppointments();

        console.log("APPOINTMENTS RESPONSE:", response);

        if (cancelled) return;

        const data = response?.data;

        setAppointments({
          upcoming: Array.isArray(data?.upcoming)
            ? data.upcoming
            : [],

          completed: Array.isArray(data?.completed)
            ? data.completed
            : [],

          cancelled: Array.isArray(data?.cancelled)
            ? data.cancelled
            : [],
        });
      } catch (err) {
        if (cancelled) return;

        console.error(
          "APPOINTMENTS ERROR:",
          err
        );

        setAppointments({
          upcoming: [],
          completed: [],
          cancelled: [],
        });

        setError(
          err?.response?.data?.message ||
            "Failed to load appointments"
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      cancelled = true;
    };
  }, []);

  // =========================================================
  // CANCEL APPOINTMENT
  // =========================================================

  const handleCancel = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmed) return;

    try {
      setCancellingId(id);
      setError("");

      await cancelAppointment(id);

      /*
       * Move appointment from upcoming
       * to cancelled locally.
       */

      setAppointments((previous) => {
        const appointment =
          previous.upcoming.find(
            (item) =>
              (item.id || item.appointmentId) === id
          );

        if (!appointment) {
          return previous;
        }

        return {
          upcoming: previous.upcoming.filter(
            (item) =>
              (item.id || item.appointmentId) !== id
          ),

          completed: previous.completed,

          cancelled: [
            ...previous.cancelled,
            {
              ...appointment,
              status: "CANCELLED",
            },
          ],
        };
      });
    } catch (err) {
      console.error(
        "CANCEL APPOINTMENT ERROR:",
        err
      );

      setError(
        err?.response?.data?.message ||
          "Failed to cancel appointment"
      );
    } finally {
      setCancellingId(null);
    }
  };

  // =========================================================
  // VIEW APPOINTMENT
  // =========================================================

  const handleView = (appointment) => {
    const id =
      appointment.id ||
      appointment.appointmentId;

    if (!id) {
      setError("Appointment ID not found");
      return;
    }

    navigate(`/appointments/${id}`);
  };

  // =========================================================
  // PAST APPOINTMENTS
  // =========================================================

  const pastAppointments = [
    ...appointments.completed,
    ...appointments.cancelled,
  ];

  // =========================================================
  // PAGE
  // =========================================================

  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl space-y-6">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Appointments
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage your doctor appointments
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              navigate("/appointments/book")
            }
            className="rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
          >
            Book Appointment
          </button>

        </div>

        {/* =================================================
            ERROR
        ================================================= */}

        {error && (
          <div className="flex items-center justify-between rounded-xl bg-red-50 p-4 text-sm text-red-600">

            <span>{error}</span>

            <button
              type="button"
              onClick={() => setError("")}
              className="font-semibold"
            >
              ×
            </button>

          </div>
        )}

        {/* =================================================
            LOADING
        ================================================= */}

        {loading ? (
          <div className="grid gap-5 md:grid-cols-2">

            {Array.from({ length: 4 }).map(
              (_, index) => (
                <div
                  key={index}
                  className="h-64 animate-pulse rounded-2xl bg-gray-100"
                />
              )
            )}

          </div>
        ) : (
          <>
            {/* =================================================
                UPCOMING APPOINTMENTS
            ================================================= */}

            <section>

              <div className="mb-4 flex items-center justify-between">

                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Upcoming Appointments
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Your scheduled healthcare visits
                  </p>
                </div>

                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                  {appointments.upcoming.length}
                </span>

              </div>

              {appointments.upcoming.length ===
              0 ? (
                <EmptyState
                  title="No upcoming appointments"
                  description="You don't have any scheduled appointments."
                  onClick={() =>
                    navigate(
                      "/appointments/book"
                    )
                  }
                />
              ) : (
                <div className="grid gap-5 md:grid-cols-2">

                  {appointments.upcoming.map(
                    (appointment) => (
                      <AppointmentCard
                        key={
                          appointment.id ||
                          appointment.appointmentId
                        }
                        appointment={appointment}
                        onCancel={handleCancel}
                        cancellingId={
                          cancellingId
                        }
                        onView={() =>
                          handleView(
                            appointment
                          )
                        }
                      />
                    )
                  )}

                </div>
              )}

            </section>

            {/* =================================================
                PAST APPOINTMENTS
            ================================================= */}

            {pastAppointments.length > 0 && (
              <section>

                <div className="mb-4">

                  <h2 className="text-lg font-bold text-gray-900">
                    Past Appointments
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Completed and cancelled appointments
                  </p>

                </div>

                <div className="grid gap-5 md:grid-cols-2">

                  {pastAppointments.map(
                    (appointment) => (
                      <AppointmentCard
                        key={
                          appointment.id ||
                          appointment.appointmentId
                        }
                        appointment={appointment}
                        past
                        onView={() =>
                          handleView(
                            appointment
                          )
                        }
                      />
                    )
                  )}

                </div>

              </section>
            )}

          </>
        )}

      </div>
    </MainLayout>
  );
}

// =========================================================
// APPOINTMENT CARD
// =========================================================

function AppointmentCard({
  appointment,
  onCancel,
  cancellingId,
  onView,
  past = false,
}) {
  const appointmentId =
    appointment.id ||
    appointment.appointmentId;

  const doctor =
    appointment.doctor?.fullName ||
    appointment.doctor ||
    "Doctor";

  const specialization =
    appointment.doctor?.specialization ||
    appointment.specialization ||
    "Healthcare";

  const hospital =
    appointment.hospital?.name ||
    appointment.hospital ||
    "Hospital";

  const hospitalAddress =
    appointment.hospital?.address || "";

  const date = appointment.appointmentDate
    ? new Date(
        appointment.appointmentDate
      ).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "Date not available";

  const status =
    appointment.status || "PENDING";

  return (
    <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md">

      {/* =================================================
          DOCTOR HEADER
      ================================================= */}

      <div className="flex items-start justify-between gap-4">

        <div className="flex min-w-0 items-center gap-3">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-green-50 text-green-600">

            {appointment.doctor?.profileImage ? (
              <img
                src={
                  appointment.doctor
                    .profileImage
                }
                alt={doctor}
                className="h-full w-full object-cover"
              />
            ) : (
              <Stethoscope size={23} />
            )}

          </div>

          <div className="min-w-0">

            <h3 className="truncate font-bold text-gray-900">
              {doctor}
            </h3>

            <p className="truncate text-sm text-gray-500">
              {specialization}
            </p>

          </div>

        </div>

        <StatusBadge status={status} />

      </div>

      {/* =================================================
          APPOINTMENT INFORMATION
      ================================================= */}

      <div className="mt-5 space-y-3">

        {/* DATE */}

        <div className="flex items-center gap-3 text-sm text-gray-600">

          <CalendarDays
            size={18}
            className="shrink-0 text-gray-400"
          />

          <span>{date}</span>

        </div>

        {/* TIME */}

        <div className="flex items-center gap-3 text-sm text-gray-600">

          <Clock3
            size={18}
            className="shrink-0 text-gray-400"
          />

          <span>
            {appointment.timeSlot ||
              "Time not available"}
          </span>

        </div>

        {/* HOSPITAL */}

        <div className="flex items-start gap-3 text-sm text-gray-600">

          <Hospital
            size={18}
            className="mt-0.5 shrink-0 text-gray-400"
          />

          <div>

            <p>{hospital}</p>

            {hospitalAddress && (
              <p className="mt-0.5 text-xs text-gray-400">
                {hospitalAddress}
              </p>
            )}

          </div>

        </div>

      </div>

      {/* =================================================
          REASON
      ================================================= */}

      {appointment.reason && (
        <div className="mt-4 rounded-xl bg-gray-50 p-3">

          <p className="text-xs font-medium text-gray-400">
            Reason for visit
          </p>

          <p className="mt-1 text-sm text-gray-600">
            {appointment.reason}
          </p>

        </div>
      )}

      {/* =================================================
          ACTIONS
      ================================================= */}

      <div className="mt-5 flex gap-2 border-t pt-4">

        {/* VIEW DETAILS */}

        <button
          type="button"
          onClick={onView}
          className="flex flex-1 items-center justify-center gap-1 rounded-xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
        >
          View Details

          <ChevronRight size={16} />
        </button>

        {/* CANCEL */}

        {!past &&
          status !== "CANCELLED" &&
          status !== "COMPLETED" && (
            <button
              type="button"
              disabled={
                cancellingId ===
                appointmentId
              }
              onClick={() =>
                onCancel(appointmentId)
              }
              className="flex items-center justify-center gap-1 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
            >

              <XCircle size={16} />

              {cancellingId ===
              appointmentId
                ? "Cancelling..."
                : "Cancel"}

            </button>
          )}

      </div>

    </article>
  );
}

// =========================================================
// STATUS BADGE
// =========================================================

function StatusBadge({ status }) {
  const statusConfig = {
    PENDING:
      "bg-yellow-50 text-yellow-700",

    CONFIRMED:
      "bg-green-50 text-green-700",

    COMPLETED:
      "bg-blue-50 text-blue-700",

    CANCELLED:
      "bg-red-50 text-red-700",
  };

  const className =
    statusConfig[status] ||
    "bg-gray-100 text-gray-600";

  return (
    <span
      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${className}`}
    >
      {String(status).replaceAll(
        "_",
        " "
      )}
    </span>
  );
}

// =========================================================
// EMPTY STATE
// =========================================================

function EmptyState({
  title,
  description,
  onClick,
}) {
  return (
    <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-10 text-center">

      <CalendarDays
        size={42}
        className="mx-auto text-gray-300"
      />

      <h3 className="mt-4 font-semibold text-gray-700">
        {title}
      </h3>

      <p className="mt-1 text-sm text-gray-500">
        {description}
      </p>

      <button
        type="button"
        onClick={onClick}
        className="mt-5 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
      >
        Book Appointment
      </button>

    </div>
  );
}

export default Appointments;