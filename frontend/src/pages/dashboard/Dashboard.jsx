import {
  Activity,
  Apple,
  Bell,
  CalendarDays,
  Droplets,
  HeartPulse,
  Hospital,
  Landmark,
  Pill,
  Search,
  Siren,
  Sparkles,
  Stethoscope,
  BookOpen,
  UserRound,
  ArrowRight,
} from "lucide-react";

import { useEffect, useState } from "react";

import { getVitals, getWaterToday } from "../../services/health.api";

import MainLayout from "../../components/layout/MainLayout";

import { useNavigate } from "react-router-dom";

import { getAppointments } from "../../services/appointment.api";

import {
  getMedicineDashboard,
  getTodaysMedicines,
} from "../../services/medicine.api";

import {
  getFoods,
  getDietPlans,
  getHealthTips,
} from "../../services/nutrition.api";

/* -------------------------------------------------------------------------- */
/* Quick Actions                                                              */
/* -------------------------------------------------------------------------- */

const quickActions = [
  {
    title: "AI Assistant",
    icon: Sparkles,
    path: "/ai",
  },
  {
    title: "Find Doctor",
    icon: Stethoscope,
    path: "/doctors",
  },
  {
    title: "Hospitals",
    icon: Hospital,
    path: "/hospitals",
  },
  {
    title: "Medicines",
    icon: Pill,
    path: "/medicines",
  },
  {
    title: "Health Tracker",
    icon: HeartPulse,
    path: "/health",
  },
  {
    title: "Emergency SOS",
    icon: Siren,
    path: "/emergency",
  },
  {
    title: "Diet & Nutrition",
    icon: Apple,
    path: "/nutrition",
  },
  {
    title: "Govt Schemes",
    icon: Landmark,
    path: "/schemes",
  },
  {
    title: "Health Education",
    icon: BookOpen,
    path: "/education",
  },
  {
    title: "Appointments",
    icon: CalendarDays,
    path: "/appointments",
  },
];

/* -------------------------------------------------------------------------- */
/* Care Programs                                                              */
/* -------------------------------------------------------------------------- */

const carePrograms = [
  {
    key: "WOMENS_CARE",
    title: "Women's Care",
    emoji: "👩",
  },
  {
    key: "CHILD_CARE",
    title: "Child Care",
    emoji: "👶",
  },
  {
    key: "DIABETES_CARE",
    title: "Diabetes Care",
    emoji: "🩸",
  },
  {
    key: "HEART_CARE",
    title: "Heart Care",
    emoji: "❤️",
  },
  {
    key: "MENTAL_HEALTH",
    title: "Mental Health",
    emoji: "🧠",
  },
  {
    key: "FITNESS_LIFESTYLE",
    title: "Fitness & Lifestyle",
    emoji: "🏃",
  },
];

/* -------------------------------------------------------------------------- */
/* Stat Card                                                                  */
/* -------------------------------------------------------------------------- */

function StatCard({ icon: Icon, title, value, unit, subtitle }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div className="rounded-xl bg-green-50 p-2 text-green-600">
          <Icon size={20} />
        </div>

        <span className="text-xs font-medium text-green-600">{subtitle}</span>
      </div>

      <p className="text-sm text-gray-500">{title}</p>

      <div className="mt-1 flex items-end gap-2">
        <span className="text-2xl font-bold text-gray-900">{value}</span>

        <span className="mb-1 text-sm text-gray-500">{unit}</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Dashboard                                                                  */
/* -------------------------------------------------------------------------- */

function Dashboard() {
  const navigate = useNavigate();

  /* ----------------------------- Health states ---------------------------- */

  const [vitals, setVitals] = useState(null);
  const [water, setWater] = useState(null);
  const [healthLoading, setHealthLoading] = useState(true);

  /* --------------------------- Nutrition states --------------------------- */

  const [nutritionLoading, setNutritionLoading] = useState(true);

  const [dailyFood, setDailyFood] = useState(null);
  const [dailyDietPlan, setDailyDietPlan] = useState(null);
  const [dailyTip, setDailyTip] = useState(null);

  /* -------------------------- Appointment states -------------------------- */

  const [upcomingAppointment, setUpcomingAppointment] = useState(null);

  /* ---------------------------- Medicine states --------------------------- */

  const [medicineDashboard, setMedicineDashboard] = useState(null);

  const [medicineLoading, setMedicineLoading] = useState(true);

  const [todayMedicines, setTodayMedicines] = useState([]);

  const [todayMedicineLoading, setTodayMedicineLoading] = useState(true);

  /* ------------------------------------------------------------------------ */
  /* Nutrition                                                                */
  /* ------------------------------------------------------------------------ */

  useEffect(() => {
    const loadNutritionData = async () => {
      try {
        const [foodsResponse, plansResponse, tipsResponse] = await Promise.all([
          getFoods({
            page: 1,
            limit: 100,
          }),

          getDietPlans({
            page: 1,
            limit: 100,
          }),

          getHealthTips({
            page: 1,
            limit: 100,
          }),
        ]);

        const foods = Array.isArray(foodsResponse?.data)
          ? foodsResponse.data
          : [];

        const plans = Array.isArray(plansResponse?.data)
          ? plansResponse.data
          : [];

        const tips = Array.isArray(tipsResponse?.data) ? tipsResponse.data : [];

        const today = new Date();

        const startOfYear = new Date(today.getFullYear(), 0, 0);

        const dayOfYear = Math.floor((today - startOfYear) / 86400000);

        if (foods.length > 0) {
          setDailyFood(foods[dayOfYear % foods.length]);
        }

        if (plans.length > 0) {
          setDailyDietPlan(plans[dayOfYear % plans.length]);
        }

        if (tips.length > 0) {
          setDailyTip(tips[dayOfYear % tips.length]);
        }
      } catch (error) {
        console.error("Nutrition data loading failed:", error);
      } finally {
        setNutritionLoading(false);
      }
    };

    loadNutritionData();
  }, []);

  /* ------------------------------------------------------------------------ */
  /* Health data                                                              */
  /* ------------------------------------------------------------------------ */

  useEffect(() => {
    const loadHealthData = async () => {
      try {
        const [vitalsResponse, waterResponse] = await Promise.all([
          getVitals(),
          getWaterToday(),
        ]);

        console.log("VITALS:", vitalsResponse);

        console.log("WATER:", waterResponse);

        const latestVital = Array.isArray(vitalsResponse?.data)
          ? vitalsResponse.data[0] || null
          : vitalsResponse?.data || null;

        setVitals(latestVital);

        setWater(waterResponse?.data || null);
      } catch (error) {
        console.error("Health data loading failed:", error);
      } finally {
        setHealthLoading(false);
      }
    };

    loadHealthData();
  }, []);

  /* ------------------------------------------------------------------------ */
  /* Appointment                                                              */
  /* ------------------------------------------------------------------------ */

  useEffect(() => {
    let cancelled = false;

    const loadAppointment = async () => {
      try {
        const response = await getAppointments();

        if (cancelled) return;

        const upcoming = Array.isArray(response?.data?.upcoming)
          ? response.data.upcoming
          : [];

        setUpcomingAppointment(upcoming.length > 0 ? upcoming[0] : null);
      } catch (error) {
        console.error("DASHBOARD APPOINTMENT ERROR:", error);

        if (!cancelled) {
          setUpcomingAppointment(null);
        }
      }
    };

    loadAppointment();

    return () => {
      cancelled = true;
    };
  }, []);

  /* ------------------------------------------------------------------------ */
  /* Medicine Dashboard                                                       */
  /* ------------------------------------------------------------------------ */

  useEffect(() => {
    let cancelled = false;

    const loadMedicineDashboard = async () => {
      try {
        setMedicineLoading(true);

        const response = await getMedicineDashboard();

        if (cancelled) return;

        setMedicineDashboard(response?.data || null);
      } catch (error) {
        console.error("DASHBOARD MEDICINE ERROR:", error);

        if (!cancelled) {
          setMedicineDashboard(null);
        }
      } finally {
        if (!cancelled) {
          setMedicineLoading(false);
        }
      }
    };

    loadMedicineDashboard();

    return () => {
      cancelled = true;
    };
  }, []);

  /* ------------------------------------------------------------------------ */
  /* Today's Medicines                                                        */
  /* ------------------------------------------------------------------------ */

  useEffect(() => {
    let cancelled = false;

    const loadTodayMedicines = async () => {
      try {
        setTodayMedicineLoading(true);

        const response = await getTodaysMedicines();

        if (cancelled) return;

        /*
         * Backend may return:
         *
         * data: [...]
         *
         * OR
         *
         * data: {
         *   medicines: [...]
         * }
         */

        let medicines = [];

        if (Array.isArray(response?.data)) {
          medicines = response.data;
        } else if (Array.isArray(response?.data?.medicines)) {
          medicines = response.data.medicines;
        }

        setTodayMedicines(medicines);
      } catch (error) {
        console.error("TODAY MEDICINES ERROR:", error);

        if (!cancelled) {
          setTodayMedicines([]);
        }
      } finally {
        if (!cancelled) {
          setTodayMedicineLoading(false);
        }
      }
    };

    loadTodayMedicines();

    return () => {
      cancelled = true;
    };
  }, []);

  /* ------------------------------------------------------------------------ */
  /* Helpers                                                                  */
  /* ------------------------------------------------------------------------ */

  const getMedicineName = (medicine) => {
    return (
      medicine?.medicine?.name ||
      medicine?.name ||
      medicine?.medicineName ||
      "Medicine"
    );
  };

  const getMedicineDosage = (medicine) => {
    return (
      medicine?.dosage || medicine?.dose || medicine?.medicine?.dosage || ""
    );
  };

  const getMedicineTime = (medicine) => {
    return (
      medicine?.time || medicine?.timeSlot || medicine?.scheduledTime || ""
    );
  };

  const getMedicineStatus = (medicine) => {
    return medicine?.status || medicine?.historyStatus || "PENDING";
  };

  const activeMedicineCount =
    medicineDashboard?.activeMedicines ??
    medicineDashboard?.activeCount ??
    medicineDashboard?.totalActive ??
    0;

  const todayMedicineCount =
    medicineDashboard?.todayMedicines ??
    medicineDashboard?.todayCount ??
    todayMedicines.length ??
    0;

  /* ------------------------------------------------------------------------ */
  /* JSX                                                                      */
  /* ------------------------------------------------------------------------ */

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl space-y-6">
        {/* ---------------------------------------------------------------- */}
        {/* Header                                                           */}
        {/* ---------------------------------------------------------------- */}

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Your Health Dashboard
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Here is your health overview for today
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-xl border bg-white px-4 py-2.5 md:flex">
              <Search size={18} className="text-gray-400" />

              <input
                type="text"
                placeholder="Search doctors, medicines, hospitals..."
                className="w-72 bg-transparent text-sm outline-none"
              />
            </div>

            <button
              type="button"
              className="rounded-xl border bg-white p-3 hover:bg-gray-50"
            >
              <Bell size={20} />
            </button>
          </div>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Hero                                                             */}
        {/* ---------------------------------------------------------------- */}

        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-green-50 to-emerald-100 p-6 lg:p-8">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <p className="mb-2 text-sm font-medium text-green-700">
                Your health companion
              </p>

              <h2 className="max-w-xl text-3xl font-bold text-gray-900">
                Take care of your health,
                <br />
                one day at a time.
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-6 text-gray-600">
                Track your health, manage medicines, find doctors and discover
                useful healthcare information with Medze.
              </p>

              <button
                type="button"
                onClick={() => navigate("/health/vitals")}
                className="mt-5 flex w-fit items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
              >
                Explore Health
                <ArrowRight size={17} />
              </button>
            </div>

            <div className="flex items-center justify-center">
              <div className="flex h-44 w-44 items-center justify-center rounded-full bg-white/70 shadow-inner">
                <HeartPulse size={80} className="text-green-600" />
              </div>
            </div>
          </div>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Today's Health                                                   */}
        {/* ---------------------------------------------------------------- */}

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">Today's Health</h2>

            <button
              type="button"
              onClick={() => navigate("/health")}
              className="text-sm font-medium text-green-600"
            >
              View all
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              icon={Activity}
              title="BMI"
              value={healthLoading ? "..." : (vitals?.bmi ?? "--")}
              unit=""
              subtitle={vitals ? "Latest" : "No record"}
            />

            <StatCard
              icon={HeartPulse}
              title="Heart Rate"
              value={healthLoading ? "..." : (vitals?.heartRate ?? "--")}
              unit={vitals?.heartRate ? "bpm" : ""}
              subtitle={vitals ? "Latest" : "No record"}
            />

            <StatCard
              icon={Activity}
              title="Blood Pressure"
              value={healthLoading ? "..." : (vitals?.bloodPressure ?? "--")}
              unit=""
              subtitle={vitals ? "Latest" : "No record"}
            />

            <StatCard
              icon={HeartPulse}
              title="Oxygen Level"
              value={healthLoading ? "..." : (vitals?.oxygenLevel ?? "--")}
              unit={vitals?.oxygenLevel ? "%" : ""}
              subtitle={vitals ? "Latest" : "No record"}
            />
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Today's Wellness                                                 */}
        {/* ---------------------------------------------------------------- */}

        <section>
          <div className="mb-4">
            <h2 className="text-xl font-bold text-gray-900">
              Today's Wellness
            </h2>

            <p className="text-sm text-gray-500">
              A little health inspiration for today.
            </p>
          </div>

          {nutritionLoading ? (
            <div className="grid gap-4 md:grid-cols-3">
              <div className="h-40 animate-pulse rounded-2xl bg-gray-100" />

              <div className="h-40 animate-pulse rounded-2xl bg-gray-100" />

              <div className="h-40 animate-pulse rounded-2xl bg-gray-100" />
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-3">
              {/* Food */}

              <div
                onClick={() =>
                  dailyFood && navigate(`/nutrition/${dailyFood.id}`)
                }
                className="cursor-pointer rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <span className="text-3xl">🥗</span>

                <p className="mt-3 text-xs font-semibold uppercase text-green-600">
                  Food of the Day
                </p>

                <h3 className="mt-1 font-bold text-gray-900">
                  {dailyFood?.name || "No food available"}
                </h3>

                {dailyFood && (
                  <p className="mt-1 text-sm text-gray-500">
                    {dailyFood.calories ?? "--"} kcal
                  </p>
                )}

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate("/nutrition");
                  }}
                  className="mt-4 text-sm font-semibold text-green-600 hover:text-green-700"
                >
                  View all foods →
                </button>
              </div>

              {/* Diet Plan */}

              <div
                onClick={() =>
                  dailyDietPlan &&
                  navigate(`/nutrition/diet-plans/${dailyDietPlan.id}`)
                }
                className="cursor-pointer rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <span className="text-3xl">🍽️</span>

                <p className="mt-3 text-xs font-semibold uppercase text-blue-600">
                  Diet Plan of the Day
                </p>

                <h3 className="mt-1 font-bold text-gray-900">
                  {dailyDietPlan?.name || "No plan available"}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {dailyDietPlan?.goal?.replaceAll("_", " ") ||
                    "General wellness"}
                </p>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate("/nutrition/diet-plans");
                  }}
                  className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  View all diet plans →
                </button>
              </div>

              {/* Health Tip */}

              <div
                onClick={() =>
                  dailyTip && navigate(`/nutrition/tips/${dailyTip.id}`)
                }
                className="cursor-pointer rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <span className="text-3xl">💡</span>

                <p className="mt-3 text-xs font-semibold uppercase text-yellow-600">
                  Health Tip of the Day
                </p>

                <h3 className="mt-1 font-bold text-gray-900">
                  {dailyTip?.title || "Stay healthy today"}
                </h3>

                <p className="mt-1 line-clamp-2 text-sm text-gray-500">
                  {dailyTip?.content ||
                    dailyTip?.description ||
                    "Explore today's health tip."}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Quick Actions                                                    */}
        {/* ---------------------------------------------------------------- */}

        <section>
          <h2 className="mb-4 text-lg font-bold text-gray-900">
            What would you like to do today?
          </h2>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10">
            {quickActions.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  type="button"
                  key={item.title}
                  onClick={() => navigate(item.path)}
                  className="group flex min-h-28 flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white p-3 text-center shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-md"
                >
                  <div className="mb-2 rounded-xl bg-green-50 p-3 text-green-600 transition group-hover:bg-green-100">
                    <Icon size={23} />
                  </div>

                  <span className="text-xs font-medium text-gray-700">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Main Cards                                                       */}
        {/* ---------------------------------------------------------------- */}

        <div className="grid gap-6 lg:grid-cols-3">
          {/* ---------------------------------------------------------------- */}
          {/* My Medicines                                                    */}
          {/* ---------------------------------------------------------------- */}

          <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
                  <Pill size={21} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    My Medicines
                  </h2>

                  <p className="text-sm text-gray-500">
                    Your medicine overview
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate("/medicines/my")}
                className="flex items-center gap-1 text-sm font-semibold text-green-600 hover:text-green-700"
              >
                View all
              </button>
            </div>

            {medicineLoading ? (
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="h-20 animate-pulse rounded-xl bg-gray-100" />

                <div className="h-20 animate-pulse rounded-xl bg-gray-100" />
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-green-50 p-4">
                  <p className="text-xs font-medium text-gray-500">
                    Active Medicines
                  </p>

                  <p className="mt-1 text-2xl font-bold text-gray-900">
                    {activeMedicineCount}
                  </p>
                </div>

                <div className="rounded-xl bg-blue-50 p-4">
                  <p className="text-xs font-medium text-gray-500">
                    Today's Medicines
                  </p>

                  <p className="mt-1 text-2xl font-bold text-gray-900">
                    {todayMedicineCount}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate("/medicines/my")}
                  className="mt-4 rounded-xl bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
                >
                  Add Medicines
                </button>
              </div>
            )}

            {todayMedicineLoading ? (
              <div className="space-y-3">
                <div className="h-16 animate-pulse rounded-xl bg-gray-100" />

                <div className="h-16 animate-pulse rounded-xl bg-gray-100" />

                <div className="h-16 animate-pulse rounded-xl bg-gray-100" />
              </div>
            ) : todayMedicines.length === 0 ? (
              <div className="rounded-xl bg-gray-50 p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-600">
                  <Pill size={22} />
                </div>

                <p className="mt-3 text-sm font-semibold text-gray-700">
                  No medicines scheduled for today
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Add a medicine and create a reminder to see it here.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {todayMedicines.slice(0, 5).map((medicine, index) => {
                  const name = getMedicineName(medicine);

                  const dosage = getMedicineDosage(medicine);

                  const time = getMedicineTime(medicine);

                  const status = getMedicineStatus(medicine);

                  const key = medicine?.id || `${name}-${time}-${index}`;

                  return (
                    <div
                      key={key}
                      className="flex items-center justify-between rounded-xl border border-gray-100 p-4"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-50 text-green-600">
                          <Pill size={19} />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-gray-800">
                            {name}
                          </p>

                          {dosage && (
                            <p className="text-xs text-gray-500">{dosage}</p>
                          )}
                        </div>
                      </div>

                      <div className="ml-3 shrink-0 text-right">
                        {time && (
                          <p className="text-xs font-medium text-gray-500">
                            {time}
                          </p>
                        )}

                        <span
                          className={`mt-1 inline-block rounded-full px-2 py-1 text-[10px] font-bold ${
                            status === "TAKEN"
                              ? "bg-green-50 text-green-700"
                              : status === "MISSED"
                                ? "bg-red-50 text-red-700"
                                : "bg-yellow-50 text-yellow-700"
                          }`}
                        >
                          {status}
                        </span>
                      </div>
                    </div>
                  );
                })}

                {todayMedicines.length > 5 && (
                  <button
                    type="button"
                    onClick={() => navigate("/medicines/my")}
                    className="w-full pt-2 text-center text-sm font-semibold text-green-600"
                  >
                    +{todayMedicines.length - 5} more medicines
                  </button>
                )}
              </div>
            )}
            
          </section>

          {/* ---------------------------------------------------------------- */}
          {/* Appointment                                                     */}
          {/* ---------------------------------------------------------------- */}

          <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Upcoming Appointment
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Your next scheduled appointment
                </p>
              </div>

              <CalendarDays size={22} className="text-green-600" />
            </div>

            {upcomingAppointment ? (
              <div className="mt-5 rounded-xl bg-green-50 p-4">
                <p className="font-bold text-gray-900">
                  {upcomingAppointment.doctor?.fullName || "Doctor"}
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  {upcomingAppointment.doctor?.specialization || "Specialist"}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-gray-400">Date</p>

                    <p className="mt-1 text-sm font-semibold text-gray-700">
                      {new Date(
                        upcomingAppointment.appointmentDate,
                      ).toLocaleDateString("en-IN")}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Time</p>

                    <p className="mt-1 text-sm font-semibold text-gray-700">
                      {upcomingAppointment.timeSlot}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-sm text-gray-600">
                  {upcomingAppointment.hospital?.name || "Hospital"}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      `/appointments/${
                        upcomingAppointment.id ||
                        upcomingAppointment.appointmentId
                      }`,
                    )
                  }
                  className="mt-4 w-full rounded-xl bg-green-600 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
                >
                  View Appointment
                </button>
              </div>
            ) : (
              <div className="mt-5 rounded-xl bg-gray-50 p-6 text-center">
                <p className="text-sm text-gray-500">
                  No upcoming appointments
                </p>

                <button
                  type="button"
                  onClick={() => navigate("/appointments/book")}
                  className="mt-3 text-sm font-semibold text-green-600"
                >
                  Book an Appointment
                </button>
              </div>
            )}
          </section>

          {/* ---------------------------------------------------------------- */}
          {/* Water Tracker                                                    */}
          {/* ---------------------------------------------------------------- */}

          <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-gray-900">Water Tracker</h3>

                <p className="mt-1 text-xs text-gray-500">Today's hydration</p>
              </div>

              <div className="rounded-xl bg-blue-50 p-2 text-blue-500">
                <Droplets size={20} />
              </div>
            </div>

            {healthLoading ? (
              <div className="mt-5 text-sm text-gray-500">
                Loading water data...
              </div>
            ) : (
              <div className="mt-5">
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-gray-500">Today's progress</span>

                  <span className="font-semibold text-gray-700">
                    {water?.consumedMl ?? 0} / {water?.goalMl ?? 0} ml
                  </span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-blue-400 transition-all"
                    style={{
                      width: `${Math.min(
                        water?.completionPercentage ?? 0,
                        100,
                      )}%`,
                    }}
                  />
                </div>

                <p className="mt-3 text-xs text-gray-500">
                  {water?.remainingMl ?? 0} ml remaining today
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => navigate("/health/water")}
              className="mt-4 flex w-full items-center justify-between text-sm font-semibold text-green-600"
            >
              Track water
              <ArrowRight size={16} />
            </button>
          </section>
        </div>

     

        {/* ---------------------------------------------------------------- */}
        {/* Care Programs                                                    */}
        {/* ---------------------------------------------------------------- */}

        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Health Programs & Care
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Explore health education and care topics
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/education")}
              className="hidden items-center gap-1 text-sm font-semibold text-green-600 sm:flex"
            >
              View all
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {carePrograms.map((program) => (
              <button
                key={program.key}
                type="button"
                onClick={() => navigate(`/education?category=${program.key}`)}
                className="rounded-xl border border-gray-100 p-4 text-center transition hover:border-green-200 hover:bg-green-50"
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-2xl">
                  {program.emoji}
                </div>

                <p className="text-sm font-semibold text-gray-800">
                  {program.title}
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Emergency                                                        */}
        {/* ---------------------------------------------------------------- */}

        <section className="overflow-hidden rounded-2xl border border-red-100 bg-red-50 p-6">
          <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
            <div>
              <div className="mb-2 flex items-center justify-center gap-2 sm:justify-start">
                <Siren size={22} className="text-red-600" />

                <h2 className="text-lg font-bold text-red-700">
                  Emergency Help
                </h2>
              </div>

              <p className="text-sm text-gray-600">
                Access your emergency contacts and SOS options.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/emergency")}
              className="flex items-center gap-2 rounded-full bg-red-600 px-7 py-3 font-bold text-white shadow-md transition hover:bg-red-700"
            >
              <Siren size={19} />
              Emergency SOS
            </button>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Footer                                                           */}
        {/* ---------------------------------------------------------------- */}

        <div className="flex flex-col items-center justify-between gap-2 border-t pt-5 text-xs text-gray-400 sm:flex-row">
          <p>© 2026 Medze Healthcare</p>

          <div className="flex items-center gap-2">
            <UserRound size={14} />

            <span>AI Healthcare for Every Family</span>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default Dashboard;
