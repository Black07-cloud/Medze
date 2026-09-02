import { useEffect, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  HelpCircle,
  ShieldCheck,
  TriangleAlert,
  Utensils,
  Activity,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import { getEducationArticleById } from "../../services/education.api";

function EducationArticleDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadArticle = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getEducationArticleById(id);

        setArticle(response?.data || null);
      } catch (err) {
        console.error("EDUCATION ARTICLE ERROR:", err);

        setError(
          err?.response?.data?.message ||
            "Failed to load article"
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadArticle();
    }
  }, [id]);

  if (loading) {
    return (
      <MainLayout>
        <div className="mx-auto max-w-5xl animate-pulse space-y-5">
          <div className="h-8 w-40 rounded bg-gray-200" />
          <div className="h-72 rounded-3xl bg-gray-200" />
          <div className="h-96 rounded-2xl bg-gray-200" />
        </div>
      </MainLayout>
    );
  }

  if (error || !article) {
    return (
      <MainLayout>
        <div className="mx-auto max-w-5xl">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm font-semibold text-green-600"
          >
            <ArrowLeft size={18} />
            Back to Health Education
          </button>

          <div className="mt-6 rounded-2xl bg-red-50 p-6 text-red-600">
            {error || "Article not found"}
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="mx-auto max-w-5xl space-y-6">

        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-semibold text-green-600 hover:text-green-700"
        >
          <ArrowLeft size={18} />
          Back to Health Education
        </button>

        {/* Article Header */}
        <article className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">

          {/* Image */}
          <div className="flex min-h-64 items-center justify-center bg-green-50">
            {article.image ? (
              <img
                src={article.image}
                alt={article.title}
                className="h-72 w-full object-cover"
              />
            ) : (
              <BookOpen
                size={80}
                className="text-green-400"
              />
            )}
          </div>

          <div className="p-6 md:p-10">

            {/* Category */}
            <span className="inline-flex rounded-full bg-green-50 px-3 py-1 text-xs font-semibold uppercase text-green-700">
              {String(article.category).replaceAll(
                "_",
                " "
              )}
            </span>

            {/* Title */}
            <h1 className="mt-4 text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
              {article.title}
            </h1>

            {/* Meta */}
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-gray-500">

              {article.estimatedReadingTime && (
                <span className="flex items-center gap-1.5">
                  <Clock3 size={15} />
                  {article.estimatedReadingTime} min read
                </span>
              )}

              {article.createdAt && (
                <span className="flex items-center gap-1.5">
                  <CalendarDays size={15} />
                  {new Date(
                    article.createdAt
                  ).toLocaleDateString()}
                </span>
              )}

            </div>

            {/* Short Description */}
            {article.shortDescription && (
              <p className="mt-6 text-base leading-7 text-gray-600">
                {article.shortDescription}
              </p>
            )}

          </div>
        </article>

        {/* Overview */}
        {article.overview && (
          <Section
            title="Overview"
            icon={<BookOpen size={21} />}
          >
            <p className="whitespace-pre-line text-sm leading-7 text-gray-600">
              {article.overview}
            </p>
          </Section>
        )}

        {/* Main Content */}
        {article.content && (
          <Section
            title="About This Topic"
            icon={<BookOpen size={21} />}
          >
            <p className="whitespace-pre-line text-sm leading-7 text-gray-600">
              {article.content}
            </p>
          </Section>
        )}

        {/* Symptoms */}
        <ArraySection
          title="Symptoms"
          icon={<TriangleAlert size={21} />}
          items={article.symptoms}
        />

        {/* Risk Factors */}
        <ArraySection
          title="Risk Factors"
          icon={<TriangleAlert size={21} />}
          items={article.riskFactors}
        />

        {/* Prevention */}
        <ArraySection
          title="Prevention"
          icon={<ShieldCheck size={21} />}
          items={article.prevention}
        />

        {/* Healthy Diet */}
        <ArraySection
          title="Healthy Diet"
          icon={<Utensils size={21} />}
          items={article.healthyDiet}
        />

        {/* Lifestyle Tips */}
        <ArraySection
          title="Lifestyle Tips"
          icon={<Activity size={21} />}
          items={article.lifestyleTips}
        />

        {/* Warning Signs */}
        <ArraySection
          title="Warning Signs"
          icon={<TriangleAlert size={21} />}
          items={article.warningSigns}
          warning
        />

        {/* FAQs */}
        <ArraySection
          title="Frequently Asked Questions"
          icon={<HelpCircle size={21} />}
          items={article.faqs}
        />

        {/* Disclaimer */}
        <div className="rounded-2xl border border-amber-100 bg-amber-50 p-5 text-xs leading-6 text-amber-800">
          <p className="font-semibold">
            Health Education Disclaimer
          </p>

          <p className="mt-1">
            This content is provided for general health
            education and awareness. It is not intended to
            diagnose, treat, cure, or prevent any disease or
            medical condition. Consult a qualified healthcare
            professional for personalised medical advice.
          </p>
        </div>

      </div>
    </MainLayout>
  );
}

/* ---------------- Section ---------------- */

function Section({ title, icon, children }) {
  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-green-50 p-2.5 text-green-600">
          {icon}
        </div>

        <h2 className="text-xl font-bold text-gray-900">
          {title}
        </h2>
      </div>

      <div className="mt-5">
        {children}
      </div>

    </section>
  );
}

/* ---------------- Array Section ---------------- */

function ArraySection({
  title,
  icon,
  items,
  warning = false,
}) {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

      <div className="flex items-center gap-3">
        <div
          className={`rounded-xl p-2.5 ${
            warning
              ? "bg-red-50 text-red-600"
              : "bg-green-50 text-green-600"
          }`}
        >
          {icon}
        </div>

        <h2 className="text-xl font-bold text-gray-900">
          {title}
        </h2>
      </div>

      <div className="mt-5 space-y-3">
        {items.map((item, index) => (
          <div
            key={`${title}-${index}`}
            className="flex items-start gap-3 rounded-xl bg-gray-50 p-4"
          >
            <CheckCircle2
              size={18}
              className={`mt-0.5 shrink-0 ${
                warning
                  ? "text-red-500"
                  : "text-green-600"
              }`}
            />

            <p className="text-sm leading-6 text-gray-600">
              {item}
            </p>
          </div>
        ))}
      </div>

    </section>
  );
}

export default EducationArticleDetails;