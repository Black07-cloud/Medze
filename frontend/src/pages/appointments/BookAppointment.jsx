import { useEffect, useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Hospital,
  Stethoscope,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import MainLayout from "../../components/layout/MainLayout";

import { getHospitals } from "../../services/hospital.api";
import { getDoctors } from "../../services/doctor.api";
import { bookAppointment } from "../../services/appointment.api";

const TIME_SLOTS = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
];

function BookAppointment() {
  const navigate = useNavigate();

  const [hospitals, setHospitals] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [form, setForm] = useState({
    hospitalId: "",
    doctorId: "",
    appointmentDate: "",
    timeSlot: "",
    reason: "",
  });

  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // =========================================================
  // LOAD HOSPITALS + DOCTORS
  // =========================================================

  useEffect(() => {
    let cancelled = false;

    const loadData = async () => {
      try {
        setLoading(true);
        setError("");

        const [hospitalResponse, doctorResponse] =
          await Promise.all([
            getHospitals(),
            getDoctors(),
          ]);

        console.log(
          "HOSPITALS RESPONSE:",
          hospitalResponse
        );

        console.log(
          "DOCTORS RESPONSE:",
          doctorResponse
        );

        if (cancelled) return;

        setHospitals(
          Array.isArray(hospitalResponse?.data)
            ? hospitalResponse.data
            : []
        );

        setDoctors(
          Array.isArray(doctorResponse?.data)
            ? doctorResponse.data
            : []
        );
      } catch (err) {
        if (cancelled) return;

        console.error(
          "BOOKING DATA ERROR:",
          err
        );

        setError(
          err?.response?.data?.message ||
            "Failed to load hospitals and doctors"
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
  // INPUT CHANGE
  // =========================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  // =========================================================
  // HOSPITAL CHANGE
  // =========================================================

  const handleHospitalChange = (e) => {
    const hospitalId = e.target.value;

    setForm((previous) => ({
      ...previous,
      hospitalId,
      doctorId: "",
    }));

    setError("");
    setSuccess("");
  };

  // =========================================================
  // SELECTED HOSPITAL
  // =========================================================

  const selectedHospital = hospitals.find(
    (hospital) =>
      hospital.id === form.hospitalId
  );

  // =========================================================
  // SELECTED DOCTOR
  // =========================================================

  const selectedDoctor = doctors.find(
    (doctor) =>
      doctor.id === form.doctorId
  );

  // =========================================================
  // FILTER DOCTORS
  // =========================================================

  const filteredDoctors = form.hospitalId
    ? doctors.filter((doctor) => {
        /*
         * If API provides hospitalId,
         * filter doctors by selected hospital.
         *
         * If hospitalId is not present in doctor
         * response, temporarily show all doctors.
         */

        if (
          doctor.hospitalId === undefined
        ) {
          return true;
        }

        return (
          doctor.hospitalId ===
          form.hospitalId
        );
      })
    : [];

  // =========================================================
  // BOOK APPOINTMENT
  // =========================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Validation
    if (!form.hospitalId) {
      setError("Please select a hospital.");
      return;
    }

    if (!form.doctorId) {
      setError("Please select a doctor.");
      return;
    }

    if (!form.appointmentDate) {
      setError(
        "Please select an appointment date."
      );
      return;
    }

    if (!form.timeSlot) {
      setError("Please select a time slot.");
      return;
    }

    try {
      setBooking(true);

      const response = await bookAppointment({
        hospitalId: form.hospitalId,
        doctorId: form.doctorId,
        appointmentDate:
          form.appointmentDate,
        timeSlot: form.timeSlot,
        reason:
          form.reason.trim() || undefined,
      });

      console.log(
        "BOOK APPOINTMENT RESPONSE:",
        response
      );

      setSuccess(
        response?.message ||
          "Appointment booked successfully"
      );

      // Navigate after successful booking
      setTimeout(() => {
        navigate("/appointments");
      }, 1200);
    } catch (err) {
      console.error(
        "BOOK APPOINTMENT ERROR:",
        err
      );

      setError(
        err?.response?.data?.message ||
          "Failed to book appointment"
      );
    } finally {
      setBooking(false);
    }
  };

  // =========================================================
  // TODAY
  // =========================================================

  const today = new Date()
    .toISOString()
    .split("T")[0];

  // =========================================================
  // LOADING UI
  // =========================================================

  if (loading) {
    return (
      <MainLayout>
        <div className="mx-auto max-w-3xl">
          <div className="h-10 w-64 animate-pulse rounded-lg bg-gray-100" />

          <div className="mt-6 h-[500px] animate-pulse rounded-2xl bg-gray-100" />
        </div>
      </MainLayout>
    );
  }

  // =========================================================
  // PAGE
  // =========================================================

  return (
    <MainLayout>
      <div className="mx-auto max-w-3xl">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="mb-6">

          <button
            type="button"
            onClick={() =>
              navigate("/appointments")
            }
            className="mb-4 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-800"
          >
            <ArrowLeft size={17} />

            Back to Appointments
          </button>

          <h1 className="text-2xl font-bold text-gray-900">
            Book Appointment
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Schedule an appointment with your doctor
          </p>

        </div>

        {/* =================================================
            ERROR
        ================================================= */}

        {error && (
          <div className="mb-5 rounded-xl bg-red-50 p-4 text-sm font-medium text-red-600">
            {error}
          </div>
        )}

        {/* =================================================
            SUCCESS
        ================================================= */}

        {success && (
          <div className="mb-5 flex items-center gap-3 rounded-xl bg-green-50 p-4 text-sm font-medium text-green-700">
            <CheckCircle2 size={19} />

            {success}
          </div>
        )}

        {/* =================================================
            FORM
        ================================================= */}

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8"
        >

          {/* =================================================
              HOSPITAL
          ================================================= */}

          <div>

            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Hospital
            </label>

            <div className="relative">

              <Hospital
                size={19}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <select
                name="hospitalId"
                value={form.hospitalId}
                onChange={handleHospitalChange}
                className="w-full appearance-none rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-green-500"
                required
              >

                <option value="">
                  Select hospital
                </option>

                {hospitals.map(
                  (hospital) => (
                    <option
                      key={hospital.id}
                      value={hospital.id}
                    >
                      {hospital.name}
                    </option>
                  )
                )}

              </select>

            </div>

            {selectedHospital?.address && (
              <p className="mt-2 text-xs text-gray-400">
                {selectedHospital.address}
              </p>
            )}

          </div>

          {/* =================================================
              DOCTOR
          ================================================= */}

          <div className="mt-5">

            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Doctor
            </label>

            <div className="relative">

              <Stethoscope
                size={19}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <select
                name="doctorId"
                value={form.doctorId}
                onChange={handleChange}
                disabled={!form.hospitalId}
                className="w-full appearance-none rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-green-500 disabled:cursor-not-allowed disabled:bg-gray-50"
                required
              >

                <option value="">
                  {!form.hospitalId
                    ? "Select hospital first"
                    : filteredDoctors.length === 0
                    ? "No doctors available"
                    : "Select doctor"}
                </option>

                {filteredDoctors.map(
                  (doctor) => (
                    <option
                      key={doctor.id}
                      value={doctor.id}
                    >
                      {doctor.fullName}

                      {doctor.specialization
                        ? ` — ${doctor.specialization}`
                        : ""}
                    </option>
                  )
                )}

              </select>

            </div>

            {selectedDoctor?.specialization && (
              <p className="mt-2 text-xs text-green-600">
                {selectedDoctor.specialization}
              </p>
            )}

          </div>

          {/* =================================================
              DATE
          ================================================= */}

          <div className="mt-5">

            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Appointment Date
            </label>

            <div className="relative">

              <CalendarDays
                size={19}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="date"
                name="appointmentDate"
                value={form.appointmentDate}
                min={today}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-green-500"
                required
              />

            </div>

          </div>

          {/* =================================================
              TIME SLOTS
          ================================================= */}

          <div className="mt-5">

            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Time Slot
            </label>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">

              {TIME_SLOTS.map(
                (slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() =>
                      setForm(
                        (previous) => ({
                          ...previous,
                          timeSlot: slot,
                        })
                      )
                    }
                    className={`flex items-center justify-center gap-2 rounded-xl border py-3 text-sm font-medium transition ${
                      form.timeSlot === slot
                        ? "border-green-500 bg-green-50 text-green-700"
                        : "border-gray-200 text-gray-600 hover:border-green-200 hover:bg-green-50"
                    }`}
                  >

                    <Clock3 size={16} />

                    {slot}

                  </button>
                )
              )}

            </div>

          </div>

          {/* =================================================
              REASON
          ================================================= */}

          <div className="mt-5">

            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Reason for Visit

              <span className="ml-1 font-normal text-gray-400">
                (Optional)
              </span>
            </label>

            <textarea
              name="reason"
              value={form.reason}
              onChange={handleChange}
              rows={4}
              placeholder="Briefly describe the reason for your visit..."
              className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-green-500"
            />

          </div>

          {/* =================================================
              SUMMARY
          ================================================= */}

          {(selectedHospital ||
            selectedDoctor ||
            form.appointmentDate ||
            form.timeSlot) && (

            <div className="mt-6 rounded-2xl bg-green-50 p-5">

              <h3 className="font-bold text-gray-900">
                Appointment Summary
              </h3>

              <div className="mt-4 space-y-2 text-sm">

                {selectedHospital && (
                  <p className="text-gray-600">

                    <span className="font-semibold">
                      Hospital:
                    </span>{" "}

                    {selectedHospital.name}

                  </p>
                )}

                {selectedDoctor && (
                  <p className="text-gray-600">

                    <span className="font-semibold">
                      Doctor:
                    </span>{" "}

                    {selectedDoctor.fullName}

                  </p>
                )}

                {selectedDoctor?.specialization && (
                  <p className="text-gray-600">

                    <span className="font-semibold">
                      Specialization:
                    </span>{" "}

                    {selectedDoctor.specialization}

                  </p>
                )}

                {form.appointmentDate && (
                  <p className="text-gray-600">

                    <span className="font-semibold">
                      Date:
                    </span>{" "}

                    {new Date(
                      `${form.appointmentDate}T00:00:00`
                    ).toLocaleDateString(
                      "en-IN",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      }
                    )}

                  </p>
                )}

                {form.timeSlot && (
                  <p className="text-gray-600">

                    <span className="font-semibold">
                      Time:
                    </span>{" "}

                    {form.timeSlot}

                  </p>
                )}

              </div>

            </div>
          )}

          {/* =================================================
              SUBMIT
          ================================================= */}

          <button
            type="submit"
            disabled={booking}
            className="mt-6 w-full rounded-xl bg-green-600 py-3.5 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {booking
              ? "Booking Appointment..."
              : "Book Appointment"}
          </button>

        </form>
      </div>
    </MainLayout>
  );
}

export default BookAppointment;