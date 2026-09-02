import { useEffect, useState } from "react";
import {
  ArrowLeft,
  AlertTriangle,
  CheckCircle2,
  Info,
  Pill,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import MainLayout from "../../components/layout/MainLayout";
import { getMedicineById } from "../../services/medicine.api";

function MedicineDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [medicine, setMedicine] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadMedicine = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getMedicineById(id);

        if (!cancelled) {
          setMedicine(response?.data || null);
        }
      } catch (err) {
        if (!cancelled) {
          console.error("MEDICINE DETAILS ERROR:", err);

          setError(
            err?.response?.data?.message ||
              "Failed to load medicine details."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    if (id) {
      loadMedicine();
    }

    return () => {
      cancelled = true;
    };
  }, [id]);

  const getValue = (...values) => {
    return (
      values.find(
        (value) =>
          value !== undefined &&
          value !== null &&
          value !== ""
      ) || ""
    );
  };

  const getArray = (...values) => {
    const value = values.find(
      (item) => Array.isArray(item)
    );

    return value || [];
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="mx-auto max-w-5xl">
          <div className="h-8 w-32 animate-pulse rounded bg-gray-100" />

          <div className="mt-6 h-80 animate-pulse rounded-2xl bg-gray-100" />
        </div>
      </MainLayout>
    );
  }

  if (error || !medicine) {
    return (
      <MainLayout>
        <div className="mx-auto max-w-5xl">
          <button
            type="button"
            onClick={() => navigate("/medicines")}
            className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-800"
          >
            <ArrowLeft size={17} />
            Back to Medicines
          </button>

          <div className="mt-6 rounded-2xl border border-red-100 bg-red-50 p-8 text-center">
            <AlertTriangle
              className="mx-auto text-red-500"
              size={32}
            />

            <h2 className="mt-3 font-bold text-red-800">
              Medicine not found
            </h2>

            <p className="mt-1 text-sm text-red-600">
              {error || "The requested medicine could not be found."}
            </p>
          </div>
        </div>
      </MainLayout>
    );
  }

  const name = getValue(
    medicine.name,
    medicine.medicineName
  );

  const genericName = getValue(
    medicine.genericName,
    medicine.generic
  );

  const category = getValue(
    medicine.category,
    medicine.type
  );

  const description = getValue(
    medicine.shortDescription,
    medicine.description,
    medicine.overview
  );

  const uses = getArray(
    medicine.uses,
    medicine.indications
  );

  const sideEffects = getArray(
    medicine.sideEffects,
    medicine.commonSideEffects
  );

  const warnings = getArray(
    medicine.warnings,
    medicine.warningSigns,
    medicine.precautions
  );

  const dosage = getValue(
    medicine.dosage,
    medicine.dosageInformation
  );

  return (
    <MainLayout>
      <div className="mx-auto max-w-5xl">

        {/* Back */}
        <button
          type="button"
          onClick={() => navigate("/medicines")}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-800"
        >
          <ArrowLeft size={17} />
          Back to Medicines
        </button>

        {/* Main card */}
        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

          <div className="grid md:grid-cols-[280px_1fr]">

            {/* Image */}
            <div className="flex min-h-64 items-center justify-center bg-gray-50 p-8">

              {medicine.image ? (
                <img
                  src={medicine.image}
                  alt={name}
                  className="max-h-56 w-full rounded-xl object-contain"
                />
              ) : (
                <div className="flex h-28 w-28 items-center justify-center rounded-full bg-green-50 text-green-600">
                  <Pill size={52} />
                </div>
              )}

            </div>

            {/* Basic information */}
            <div className="p-6">

              <div className="flex flex-wrap items-center gap-2">
                {category && (
                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
                    {category}
                  </span>
                )}
              </div>

              <h1 className="mt-4 text-2xl font-bold text-gray-900">
                {name || "Medicine"}
              </h1>

              {genericName && (
                <p className="mt-2 text-sm text-gray-500">
                  Generic name:{" "}
                  <span className="font-semibold text-gray-700">
                    {genericName}
                  </span>
                </p>
              )}

              {description && (
                <p className="mt-5 leading-7 text-gray-600">
                  {description}
                </p>
              )}

              {/* Add to My Medicines */}
              <button
                type="button"
                onClick={() =>
                  navigate("/medicines/my")
                }
                className="mt-6 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
              >
                Manage in My Medicines
              </button>

            </div>
          </div>
        </section>

        {/* Uses */}
        {uses.length > 0 && (
          <section className="mt-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

            <div className="flex items-center gap-2">
              <CheckCircle2
                size={21}
                className="text-green-600"
              />

              <h2 className="text-lg font-bold text-gray-900">
                Uses
              </h2>
            </div>

            <ul className="mt-4 space-y-3">
              {uses.map((item, index) => (
                <li
                  key={index}
                  className="flex gap-3 text-sm leading-6 text-gray-600"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green-500" />
                  {item}
                </li>
              ))}
            </ul>

          </section>
        )}

        {/* Dosage */}
        {dosage && (
          <section className="mt-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

            <div className="flex items-center gap-2">
              <Info
                size={21}
                className="text-blue-600"
              />

              <h2 className="text-lg font-bold text-gray-900">
                Dosage Information
              </h2>
            </div>

            <p className="mt-4 whitespace-pre-line text-sm leading-7 text-gray-600">
              {dosage}
            </p>

          </section>
        )}

        {/* Side effects */}
        {sideEffects.length > 0 && (
          <section className="mt-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

            <div className="flex items-center gap-2">
              <AlertTriangle
                size={21}
                className="text-orange-500"
              />

              <h2 className="text-lg font-bold text-gray-900">
                Side Effects
              </h2>
            </div>

            <ul className="mt-4 space-y-3">
              {sideEffects.map((item, index) => (
                <li
                  key={index}
                  className="flex gap-3 text-sm leading-6 text-gray-600"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" />
                  {item}
                </li>
              ))}
            </ul>

          </section>
        )}

        {/* Warnings */}
        {warnings.length > 0 && (
          <section className="mt-5 rounded-2xl border border-red-100 bg-red-50 p-6">

            <div className="flex items-center gap-2">
              <AlertTriangle
                size={21}
                className="text-red-600"
              />

              <h2 className="text-lg font-bold text-red-900">
                Warnings & Precautions
              </h2>
            </div>

            <ul className="mt-4 space-y-3">
              {warnings.map((item, index) => (
                <li
                  key={index}
                  className="flex gap-3 text-sm leading-6 text-red-800"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                  {item}
                </li>
              ))}
            </ul>

          </section>
        )}

        {/* Safety notice */}
        <div className="mt-5 rounded-2xl border border-yellow-100 bg-yellow-50 p-5">
          <div className="flex gap-3">
            <Info
              size={20}
              className="mt-0.5 shrink-0 text-yellow-700"
            />

            <p className="text-sm leading-6 text-yellow-800">
              Medicine information is provided for educational
              purposes. Do not start, stop, or change a medicine
              without appropriate medical advice.
            </p>
          </div>
        </div>

      </div>
    </MainLayout>
  );
}

export default MedicineDetails;