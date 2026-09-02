import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  MapPin,
  Phone,
  MessageSquare,
  Hospital,
  Navigation,
  ShieldAlert,
  UserRound,
  XCircle,
  CheckCircle2,
  Plus,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import MainLayout from "../../components/layout/MainLayout";

import {
  getEmergencyContacts,
  triggerSOS,
  cancelSOS,
} from "../../services/emergency.api";

function Emergency() {
  const navigate = useNavigate();

  const [primaryContact, setPrimaryContact] =
    useState(null);

  const [location, setLocation] = useState(null);

  const [loading, setLoading] = useState(true);
  const [locationLoading, setLocationLoading] =
    useState(true);

  const [sosLoading, setSosLoading] =
    useState(false);

  const [activeSOS, setActiveSOS] =
    useState(null);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // =========================================================
  // LOAD EMERGENCY CONTACTS
  // =========================================================

  useEffect(() => {
    let cancelled = false;

    const loadContacts = async () => {
      try {
        setLoading(true);

        const response =
          await getEmergencyContacts();

        if (cancelled) return;

        const data = Array.isArray(
          response?.data
        )
          ? response.data
          : [];

        const primary =
          data.find(
            (contact) => contact.isPrimary
          ) || data[0] || null;

        setPrimaryContact(primary);
      } catch (err) {
        if (cancelled) return;

        console.error(
          "EMERGENCY CONTACT ERROR:",
          err
        );

        setError(
          err?.response?.data?.message ||
            "Failed to load emergency contacts"
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadContacts();

    return () => {
      cancelled = true;
    };
  }, []);

  // =========================================================
  // GET CURRENT LOCATION
  // =========================================================

  useEffect(() => {
    if (!navigator.geolocation) {
      const handleUnsupportedLocation = () => {
        setLocationLoading(false);
        setError(
          "Geolocation is not supported by this browser."
        );
      };

      const timer = window.setTimeout(
        handleUnsupportedLocation,
        0
      );

      return () => window.clearTimeout(timer);
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });

        setLocationLoading(false);
      },
      (error) => {
        console.error(
          "LOCATION ERROR:",
          error
        );

        setLocationLoading(false);

        setError(
          "Unable to get your current location. Please allow location access."
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 30000,
      }
    );
  }, []);

  // =========================================================
  // GET LOCATION AGAIN
  // =========================================================

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError(
        "Geolocation is not supported by this browser."
      );
      return;
    }

    setLocationLoading(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });

        setLocationLoading(false);
      },
      () => {
        setLocationLoading(false);

        setError(
          "Unable to get your current location."
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  // =========================================================
  // TRIGGER SOS
  // =========================================================

  const handleSOS = async () => {
    if (sosLoading) return;

    if (!location) {
      setError(
        "Current location is required for SOS."
      );

      getCurrentLocation();
      return;
    }

    try {
      setSosLoading(true);
      setError("");
      setMessage("");

      const response = await triggerSOS({
        latitude: location.latitude,
        longitude: location.longitude,
        address: "",
        message:
          "Emergency SOS triggered from Medze.",
      });

      console.log(
        "SOS RESPONSE:",
        response
      );

      if (response?.success) {
        setActiveSOS(
          response.data || null
        );

        setMessage(
          response.message ||
            "SOS triggered successfully."
        );
      }
    } catch (err) {
      console.error(
        "SOS ERROR:",
        err
      );

      setError(
        err?.response?.data?.message ||
          "Failed to trigger SOS."
      );
    } finally {
      setSosLoading(false);
    }
  };

  // =========================================================
  // CANCEL SOS
  // =========================================================

  const handleCancelSOS = async () => {
    if (!activeSOS?.sosId) return;

    try {
      setSosLoading(true);
      setError("");

      await cancelSOS(
        activeSOS.sosId
      );

      setActiveSOS(null);

      setMessage(
        "SOS cancelled successfully."
      );
    } catch (err) {
      console.error(
        "CANCEL SOS ERROR:",
        err
      );

      setError(
        err?.response?.data?.message ||
          "Failed to cancel SOS."
      );
    } finally {
      setSosLoading(false);
    }
  };

  // =========================================================
  // CALL CONTACT
  // =========================================================

  const handleCall = () => {
    if (!primaryContact?.phoneNumber) {
      setError(
        "Primary emergency contact phone number not available."
      );
      return;
    }

    window.location.href = `tel:${primaryContact.phoneNumber}`;
  };

  // =========================================================
  // SMS CONTACT
  // =========================================================

  const handleSMS = () => {
    if (!primaryContact?.phoneNumber) {
      setError(
        "Primary emergency contact phone number not available."
      );
      return;
    }

    const smsMessage =
      "Emergency! I need help. Please check my location.";

    window.location.href =
      `sms:${primaryContact.phoneNumber}?body=${encodeURIComponent(
        smsMessage
      )}`;
  };

  // =========================================================
  // WHATSAPP
  // =========================================================

  const handleWhatsApp = () => {
    if (!primaryContact?.phoneNumber) {
      setError(
        "Primary emergency contact phone number not available."
      );
      return;
    }

    const phone =
      primaryContact.phoneNumber.replace(
        /\D/g,
        ""
      );

    const whatsappMessage =
      "Emergency! I need help. Please check my location.";

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(
        whatsappMessage
      )}`,
      "_blank"
    );
  };

  // =========================================================
  // GOOGLE MAPS
  // =========================================================

  const openMaps = () => {
    if (!location) {
      setError(
        "Current location is not available."
      );
      return;
    }

    const url =
      `https://www.google.com/maps/search/?api=1&query=` +
      `${location.latitude},${location.longitude}`;

    window.open(url, "_blank");
  };

  // =========================================================
  // UI
  // =========================================================

  return (
    <MainLayout>
      <div className="mx-auto max-w-4xl">

        {/* =================================================
            HEADER
        ================================================= */}

        <button
          type="button"
          onClick={() => navigate("/")}
          className="mb-5 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-800"
        >
          <ArrowLeft size={17} />

          Back to Dashboard
        </button>

        <div className="mb-6">

          <div className="flex items-center gap-3">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <ShieldAlert size={26} />
            </div>

            <div>

              <h1 className="text-2xl font-bold text-gray-900">
                Emergency SOS
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Get immediate help during an emergency
              </p>

            </div>

          </div>

        </div>

        {/* =================================================
            ERROR
        ================================================= */}

        {error && (
          <div className="mb-5 flex items-start gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700">

            <AlertTriangle
              size={18}
              className="mt-0.5 shrink-0"
            />

            <span>{error}</span>

          </div>
        )}

        {/* =================================================
            SUCCESS
        ================================================= */}

        {message && (
          <div className="mb-5 flex items-start gap-3 rounded-xl bg-green-50 p-4 text-sm text-green-700">

            <CheckCircle2
              size={18}
              className="mt-0.5 shrink-0"
            />

            <span>{message}</span>

          </div>
        )}

        {/* =================================================
            ACTIVE SOS
        ================================================= */}

        {activeSOS ? (
          <section className="rounded-2xl border border-red-200 bg-red-50 p-6">

            <div className="text-center">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-100 text-red-600">

                <ShieldAlert size={40} />

              </div>

              <h2 className="mt-4 text-xl font-bold text-red-700">
                SOS Activated
              </h2>

              <p className="mt-2 text-sm text-red-600">
                Your emergency request has been recorded.
              </p>

            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">

              <button
                type="button"
                onClick={handleCall}
                className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700"
              >
                <Phone size={18} />
                Call
              </button>

              <button
                type="button"
                onClick={handleSMS}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <MessageSquare size={18} />
                SMS
              </button>

              <button
                type="button"
                onClick={handleWhatsApp}
                className="flex items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-3 text-sm font-semibold text-white hover:bg-green-800"
              >
                WhatsApp
              </button>

            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">

              <button
                type="button"
                onClick={openMaps}
                className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                <Navigation size={18} />

                Open My Location
              </button>

              <button
                type="button"
                onClick={handleCancelSOS}
                disabled={sosLoading}
                className="flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
              >
                <XCircle size={18} />

                {sosLoading
                  ? "Cancelling..."
                  : "Cancel SOS"}
              </button>

            </div>

          </section>
        ) : (
          /* =================================================
             SOS BUTTON
          ================================================= */

          <section className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm">

            <div className="text-center">

              <button
                type="button"
                onClick={handleSOS}
                disabled={sosLoading}
                className="mx-auto flex h-48 w-48 flex-col items-center justify-center rounded-full bg-red-600 text-white shadow-lg transition hover:scale-105 hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >

                <AlertTriangle size={48} />

                <span className="mt-2 text-2xl font-black">
                  {sosLoading
                    ? "SENDING..."
                    : "SOS"}
                </span>

                <span className="mt-1 text-xs font-medium opacity-90">
                  Tap for emergency
                </span>

              </button>

              <p className="mx-auto mt-5 max-w-md text-sm text-gray-500">
                Use SOS only during a genuine emergency.
                Your current location will be included.
              </p>

            </div>

          </section>
        )}

        {/* =================================================
            CURRENT LOCATION
        ================================================= */}

        <section className="mt-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <MapPin size={22} />
              </div>

              <div>

                <h2 className="font-bold text-gray-900">
                  Current Location
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  {locationLoading
                    ? "Detecting location..."
                    : location
                    ? "Location detected"
                    : "Location unavailable"}
                </p>

              </div>

            </div>

            <button
              type="button"
              onClick={getCurrentLocation}
              className="text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Refresh
            </button>

          </div>

          {location && (
            <div className="mt-4 rounded-xl bg-gray-50 p-3 text-xs text-gray-500">

              Latitude:{" "}
              <span className="font-semibold">
                {location.latitude.toFixed(6)}
              </span>

              <br />

              Longitude:{" "}
              <span className="font-semibold">
                {location.longitude.toFixed(6)}
              </span>

            </div>
          )}

        </section>

        {/* =================================================
            PRIMARY CONTACT
        ================================================= */}

        <section className="mt-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>

              <h2 className="font-bold text-gray-900">
                Emergency Contact
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Primary contact for emergencies
              </p>

            </div>

            <button
              type="button"
              onClick={() =>
                navigate(
                  "/emergency/contacts"
                )
              }
              className="flex items-center gap-1 text-sm font-semibold text-green-600"
            >
              Manage
            </button>

          </div>

          {loading ? (
            <div className="mt-4 h-20 animate-pulse rounded-xl bg-gray-100" />
          ) : primaryContact ? (
            <div className="mt-4 flex flex-col gap-4 rounded-xl bg-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <UserRound size={21} />
                </div>

                <div>

                  <p className="font-semibold text-gray-900">
                    {primaryContact.name}
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    {primaryContact.phoneNumber}
                  </p>

                </div>

              </div>

              <button
                type="button"
                onClick={handleCall}
                className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
              >
                <Phone size={17} />

                Call
              </button>

            </div>
          ) : (
            <div className="mt-4 rounded-xl bg-gray-50 p-5 text-center">

              <UserRound
                size={30}
                className="mx-auto text-gray-300"
              />

              <p className="mt-2 text-sm text-gray-500">
                No emergency contact added
              </p>

              <button
                type="button"
                onClick={() =>
                  navigate(
                    "/emergency/contacts"
                  )
                }
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-green-600"
              >
                <Plus size={16} />

                Add Emergency Contact
              </button>

            </div>
          )}

        </section>

        {/* =================================================
            QUICK ACTIONS
        ================================================= */}

        <section className="mt-5 grid gap-3 sm:grid-cols-2">

          <button
            type="button"
            onClick={openMaps}
            className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 text-left shadow-sm transition hover:border-green-200 hover:bg-green-50"
          >

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-600">
              <Navigation size={21} />
            </div>

            <div>

              <p className="font-semibold text-gray-900">
                Open My Location
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Share your location using Maps
              </p>

            </div>

          </button>

          <button
            type="button"
            onClick={() =>
              navigate("/hospitals?emergency=true")
            }
            className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 text-left shadow-sm transition hover:border-green-200 hover:bg-green-50"
          >

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <Hospital size={21} />
            </div>

            <div>

              <p className="font-semibold text-gray-900">
                Nearby Hospitals
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Find emergency hospitals
              </p>

            </div>

          </button>

        </section>

        {/* =================================================
            SOS HISTORY
        ================================================= */}

        <button
          type="button"
          onClick={() =>
            navigate("/emergency/history")
          }
          className="mt-5 w-full rounded-2xl border border-gray-100 bg-white p-4 text-center text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50"
        >
          View SOS History
        </button>

      </div>
    </MainLayout>
  );
}

export default Emergency;