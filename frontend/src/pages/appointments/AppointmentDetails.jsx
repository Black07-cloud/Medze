import { useEffect, useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Hospital,
  MapPin,
  Phone,
  Stethoscope,
  XCircle,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import MainLayout from "../../components/layout/MainLayout";
import {
  getAppointmentById,
  cancelAppointment,
} from "../../services/appointment.api";

function AppointmentDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [appointment, setAppointment] =
    useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancelling, setCancelling] =
    useState(false);

  useEffect(() => {
    let cancelled = false;

    const loadAppointment = async () => {
      try {
        setLoading(true);
        setError("");

        const response =
          await getAppointmentById(id);

        if (cancelled) return;

        setAppointment(response?.data || null);
      } catch (err) {
        if (cancelled) return;

        console.error(
          "APPOINTMENT DETAILS ERROR:",
          err
        );

        setError(
          err?.response?.data?.message ||
            "Failed to load appointment"
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    if (id) {
      loadAppointment();
    }

    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleCancel = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmed) return;

    try {
      setCancelling(true);
      setError("");

      const response =
        await cancelAppointment(id);

      setAppointment((previous) => ({
        ...previous,
        status:
          response?.data?.status ||
          "CANCELLED",
      }));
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
      setCancelling(false);
    }
  };

  const formatDate = (value) => {
    if (!value) return "Not available";

    return new Date(value).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }
    );
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "CONFIRMED":
        return "bg-green-50 text-green-700";

      case "PENDING":
        return "bg-yellow-50 text-yellow-700";

      case "COMPLETED":
        return "bg-blue-50 text-blue-700";

      case "CANCELLED":
        return "bg-red-50 text-red-700";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  if (!id) {
    return (
      <MainLayout>
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl bg-red-50 p-6 text-center text-red-600">
            Appointment ID is missing.
          </div>
        </div>
      </MainLayout>
    );
  }

  if (loading) {
    return (
      <MainLayout>
        <div className="mx-auto max-w-4xl">
          <div className="h-8 w-56 animate-pulse rounded bg-gray-100" />

          <div className="mt-6 h-96 animate-pulse rounded-2xl bg-gray-100" />
        </div>
      </MainLayout>
    );
  }

  if (error && !appointment) {
    return (
      <MainLayout>
        <div className="mx-auto max-w-4xl">

          <button
            type="button"
            onClick={() =>
              navigate("/appointments")
            }
            className="mb-5 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-800"
          >
            <ArrowLeft size={17} />
            Back to Appointments
          </button>

          <div className="rounded-2xl bg-red-50 p-6 text-center text-red-600">
            {error}
          </div>

        </div>
      </MainLayout>
    );
  }

  if (!appointment) {
    return (
      <MainLayout>
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl bg-gray-50 p-10 text-center">
            <p className="text-gray-500">
              Appointment not found.
            </p>

            <button
              type="button"
              onClick={() =>
                navigate("/appointments")
              }
              className="mt-4 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white"
            >
              Back to Appointments
            </button>
          </div>
        </div>
      </MainLayout>
    );
  }

  const doctor =
    appointment.doctor || {};

  const hospital =
    appointment.hospital || {};

  const status =
    appointment.status || "PENDING";

  const canCancel =
    status !== "CANCELLED" &&
    status !== "COMPLETED";

  return (
    <MainLayout>
      <div className="mx-auto max-w-4xl">

        {/* Header */}

        <button
          type="button"
          onClick={() =>
            navigate("/appointments")
          }
          className="mb-5 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-800"
        >
          <ArrowLeft size={17} />
          Back to Appointments
        </button>

        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Appointment Details
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              View your appointment information
            </p>
          </div>

          <span
            className={`w-fit rounded-full px-4 py-2 text-xs font-bold ${getStatusClass(
              status
            )}`}
          >
            {String(status).replaceAll(
              "_",
              " "
            )}
          </span>

        </div>

        {/* Error */}

        {error && (
          <div className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Main Card */}

        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

          {/* Doctor */}

          <div className="border-b border-gray-100 p-6">

            <div className="flex items-center gap-4">

              <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-green-50 text-green-600">

                {doctor.profileImage ? (
                  <img
                    src={doctor.profileImage}
                    alt={
                      doctor.fullName ||
                      "Doctor"
                    }
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Stethoscope size={30} />
                )}

              </div>

              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {doctor.fullName ||
                    "Doctor"}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {doctor.specialization ||
                    "Healthcare Specialist"}
                </p>
              </div>

            </div>

          </div>

          {/* Appointment Information */}

          <div className="grid gap-4 p-6 sm:grid-cols-2">

            <InfoCard
              icon={CalendarDays}
              label="Appointment Date"
              value={formatDate(
                appointment.appointmentDate
              )}
            />

            <InfoCard
              icon={Clock3}
              label="Time Slot"
              value={
                appointment.timeSlot ||
                "Not available"
              }
            />

            <InfoCard
              icon={Hospital}
              label="Hospital"
              value={
                hospital.name ||
                "Hospital"
              }
            />

            <InfoCard
              icon={MapPin}
              label="Address"
              value={
                hospital.address ||
                "Address not available"
              }
            />

            {hospital.phone && (
              <InfoCard
                icon={Phone}
                label="Hospital Phone"
                value={hospital.phone}
              />
            )}

          </div>

          {/* Reason */}

          {appointment.reason && (
            <div className="border-t border-gray-100 p-6">

              <h3 className="text-sm font-bold text-gray-900">
                Reason for Visit
              </h3>

              <p className="mt-2 rounded-xl bg-gray-50 p-4 text-sm leading-6 text-gray-600">
                {appointment.reason}
              </p>

            </div>
          )}

          {/* Actions */}

          <div className="flex flex-col gap-3 border-t border-gray-100 p-6 sm:flex-row">

            {canCancel && (
              <button
                type="button"
                onClick={handleCancel}
                disabled={cancelling}
                className="flex items-center justify-center gap-2 rounded-xl bg-red-50 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <XCircle size={18} />

                {cancelling
                  ? "Cancelling..."
                  : "Cancel Appointment"}
              </button>
            )}

            <button
              type="button"
              onClick={() =>
                navigate("/appointments")
              }
              className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              Back to Appointments
            </button>

          </div>

        </div>
      </div>
    </MainLayout>
  );
}

/* =================================================
   INFO CARD
================================================= */

function InfoCard({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="rounded-xl bg-gray-50 p-4">

      <div className="flex items-start gap-3">

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-green-600 shadow-sm">
          <Icon size={19} />
        </div>

        <div className="min-w-0">

          <p className="text-xs font-medium text-gray-400">
            {label}
          </p>

          <p className="mt-1 break-words text-sm font-semibold text-gray-700">
            {value}
          </p>

        </div>

      </div>

    </div>
  );
}

export default AppointmentDetails;