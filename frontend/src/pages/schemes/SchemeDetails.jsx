import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  ExternalLink,
  Phone,
  MapPin,
  Loader2,
  AlertCircle,
} from "lucide-react";

import MainLayout from "../../components/layout/MainLayout";
import { getSchemeById } from "../../services/schemes.api";

const SchemeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [scheme, setScheme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadScheme = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getSchemeById(id);

        if (response?.success && response?.data) {
          setScheme(response.data);
        } else {
          setError("Scheme details not found");
        }
      } catch (err) {
        console.error("SCHEME DETAILS ERROR:", err);

        setError(
          err?.response?.data?.message ||
            "Unable to load scheme details"
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadScheme();
    }
  }, [id]);

  if (loading) {
    return (
      <MainLayout>
        <div className="min-h-[70vh] flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            <p className="text-gray-600">
              Loading scheme details...
            </p>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (error || !scheme) {
    return (
      <MainLayout>
        <div className="min-h-[70vh] flex items-center justify-center px-4">
          <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border p-8 text-center">
            <AlertCircle className="w-12 h-12 mx-auto text-red-500 mb-4" />

            <h2 className="text-xl font-semibold text-gray-900">
              Unable to load scheme
            </h2>

            <p className="text-gray-500 mt-2">
              {error || "Scheme details are unavailable."}
            </p>

            <button
              onClick={() => navigate("/schemes")}
              className="mt-6 px-5 py-2.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
            >
              Back to Schemes
            </button>
          </div>
        </div>
      </MainLayout>
    );
  }

  const benefits = Array.isArray(scheme.benefits)
    ? scheme.benefits
    : [];

  const eligibility = Array.isArray(scheme.eligibility)
    ? scheme.eligibility
    : [];

  const requiredDocuments = Array.isArray(scheme.requiredDocuments)
    ? scheme.requiredDocuments
    : [];

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Back */}
        <button
          onClick={() => navigate("/schemes")}
          className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Government Schemes
        </button>

        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
          {scheme.image && (
            <div className="w-full h-56 md:h-72 bg-gray-100">
              <img
                src={scheme.image}
                alt={scheme.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
          )}

          <div className="p-6 md:p-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {scheme.category && (
                <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium">
                  {scheme.category.replaceAll("_", " ")}
                </span>
              )}

              {scheme.state && (
                <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {scheme.state}
                </span>
              )}
            </div>

            <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
              {scheme.name}
            </h1>

            {scheme.description && (
              <p className="mt-4 text-gray-600 leading-7 text-base md:text-lg">
                {scheme.description}
              </p>
            )}

            {/* Website / Helpline */}
            <div className="flex flex-wrap gap-3 mt-6">
              {scheme.website && (
                <a
                  href={scheme.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
                >
                  Visit Official Website
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}

              {scheme.helpline && (
                <a
                  href={`tel:${scheme.helpline}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition"
                >
                  <Phone className="w-4 h-4" />
                  {scheme.helpline}
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Benefits */}
        {benefits.length > 0 && (
          <section className="mt-6 bg-white rounded-2xl shadow-sm border p-6 md:p-8">
            <div className="flex items-center gap-3 mb-5">
              <CheckCircle2 className="w-6 h-6 text-green-600" />

              <h2 className="text-xl md:text-2xl font-semibold text-gray-900">
                Benefits
              </h2>
            </div>

            <div className="space-y-3">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />

                  <p className="text-gray-700 leading-6">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Eligibility */}
        {eligibility.length > 0 && (
          <section className="mt-6 bg-white rounded-2xl shadow-sm border p-6 md:p-8">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-5">
              Eligibility
            </h2>

            <div className="space-y-3">
              {eligibility.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3"
                >
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-semibold shrink-0">
                    {index + 1}
                  </span>

                  <p className="text-gray-700 leading-6">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Required Documents */}
        {requiredDocuments.length > 0 && (
          <section className="mt-6 bg-white rounded-2xl shadow-sm border p-6 md:p-8">
            <div className="flex items-center gap-3 mb-5">
              <FileText className="w-6 h-6 text-orange-600" />

              <h2 className="text-xl md:text-2xl font-semibold text-gray-900">
                Required Documents
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {requiredDocuments.map((document, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border"
                >
                  <FileText className="w-5 h-5 text-gray-500 shrink-0" />

                  <span className="text-gray-700">
                    {document}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Application Process */}
        {scheme.applicationProcess && (
          <section className="mt-6 bg-white rounded-2xl shadow-sm border p-6 md:p-8">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-5">
              How to Apply
            </h2>

            <div className="bg-blue-50 rounded-xl p-5">
              <p className="text-gray-700 leading-7 whitespace-pre-line">
                {scheme.applicationProcess}
              </p>
            </div>
          </section>
        )}

        {/* Bottom CTA */}
        {scheme.website && (
          <div className="mt-6 bg-white rounded-2xl shadow-sm border p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-900">
              Ready to apply?
            </h3>

            <p className="text-gray-500 mt-1">
              Visit the official government website for the latest
              application information.
            </p>

            <a
              href={scheme.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 px-6 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
            >
              Apply / Learn More
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default SchemeDetails;