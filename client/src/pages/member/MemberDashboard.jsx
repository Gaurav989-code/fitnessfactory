import { useMemo } from "react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import {
  FaDumbbell,
  FaChartLine,
  FaClipboardCheck,
  FaArrowRight,
  FaBullseye,
  FaCheckCircle,
  FaClock,
  FaSyncAlt,
  FaCrown,
  FaCalendarAlt,
} from "react-icons/fa";
import { FaWeightScale } from "react-icons/fa6";
import { Link } from "react-router-dom";

import { useGetMyFitnessProfileQuery } from "../../features/fitness/fitnessApi";
import { useGetMyMeasurementsQuery } from "../../features/measurements/measurementApi";
import { useGetMeQuery } from "../../features/auth/authApi";

const quickActions = [
  {
    title: "Fitness Form",
    description: "View your fitness goals and health information.",
    icon: FaClipboardCheck,
    path: "/dashboard/fitness-form",
    color: "text-energy",
  },
  {
    title: "Add Measurements",
    description: "Record your weight and body measurements.",
    icon: FaWeightScale,
    path: "/dashboard/measurements",
    color: "text-cyan",
  },
  {
    title: "Track Your Progress",
    description: "View your fitness journey and progress photos.",
    icon: FaChartLine,
    path: "/dashboard/progress",
    color: "text-purple-400",
  },
];

const formatDate = (date) => {
  if (!date) return "Not assigned";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "Not assigned";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getPlanName = (plan) => {
  const plans = {
    "1-month": "1 Month",
    "3-months": "3 Months",
    "6-months": "6 Months",
    "12-months": "12 Months",
    custom: "Custom Plan",
  };

  return plans[plan] || plan || "No Plan Assigned";
};

const StatCard = ({
  title,
  value,
  unit,
  description,
  icon: Icon,
  color,
  loading,
  to,
}) => (
  <Link
    to={to}
    className="block rounded-2xl border border-white/10 bg-[#121212] p-5 transition duration-300 hover:-translate-y-1 hover:border-energy/30"
  >
    <div className="flex items-center justify-between">
      <div className="rounded-xl bg-white/[0.05] p-3">
        <Icon className={color} size={20} />
      </div>

      <FaArrowRight className="text-xs text-white/20" />
    </div>

    <p className="mt-6 text-xs font-medium text-white/40">{title}</p>

    <div className="mt-1 flex items-baseline gap-2">
      <span className="font-heading text-3xl font-bold text-white">
        {loading ? "..." : value}
      </span>

      {unit && <span className="text-xs text-white/40">{unit}</span>}
    </div>

    <p className="mt-2 text-[10px] text-white/30">{description}</p>
  </Link>
);

export default function MemberDashboard() {
  // Fallback user from Redux
  const reduxUser = useSelector((state) => state.auth.user);

  // Fetch latest member information from backend
  const {
    data: meData,
    isLoading: userLoading,
    isError: userError,
    refetch: refetchMe,
  } = useGetMeQuery(undefined, {
    refetchOnMountOrArgChange: true,
    refetchOnFocus: true,
  });

  const user = meData?.user || reduxUser;

  // Fitness profile
  const {
    data: fitnessData,
    isLoading: fitnessLoading,
    isError: fitnessError,
    refetch: refetchFitness,
  } = useGetMyFitnessProfileQuery();

  // Measurements
  const {
    data: measurementData,
    isLoading: measurementLoading,
    isError: measurementError,
    refetch: refetchMeasurements,
  } = useGetMyMeasurementsQuery();

  const firstName = user?.fullName?.split(" ")[0] || "Member";

  const fitnessProfile = fitnessData?.profile || null;

  const measurements = Array.isArray(measurementData?.measurements)
    ? measurementData.measurements
    : Array.isArray(measurementData)
      ? measurementData
      : [];

  const sortedMeasurements = useMemo(
    () =>
      [...measurements].sort(
        (a, b) =>
          new Date(b.measurementDate).getTime() -
          new Date(a.measurementDate).getTime(),
      ),
    [measurements],
  );

  const latestWeightRecord = sortedMeasurements.find(
    (record) => record.weight?.value != null,
  );

  const currentWeight = latestWeightRecord?.weight?.value;

  const fitnessSubmitted =
    Boolean(fitnessData?.exists) || Boolean(fitnessProfile);

  const isLoading = userLoading || fitnessLoading || measurementLoading;

  const hasError = userError || fitnessError || measurementError;

  // MEMBERSHIP INFORMATION
  const membershipEndDate = user?.membershipEndDate
    ? new Date(user.membershipEndDate)
    : null;

  const membershipStartDate = user?.membershipStartDate
    ? new Date(user.membershipStartDate)
    : null;

  const now = new Date();

  const validExpiry =
    membershipEndDate && !Number.isNaN(membershipEndDate.getTime());

  const remainingDays = validExpiry
    ? Math.max(
        0,
        Math.ceil((membershipEndDate.getTime() - now.getTime()) / 86400000),
      )
    : 0;

  const membershipStatus = user?.membershipStatus || "inactive";

  const isMembershipActive =
    membershipStatus === "active" && validExpiry && membershipEndDate > now;

  const displayStatus = isMembershipActive
    ? "Active"
    : membershipStatus === "expired" ||
        (validExpiry && membershipEndDate <= now)
      ? "Expired"
      : "Inactive";

  // REFRESH ALL DASHBOARD DATA
  const refreshDashboard = async () => {
    await Promise.allSettled([
      refetchMe(),
      refetchFitness(),
      refetchMeasurements(),
    ]);
  };

  const stats = [
    {
      title: "Current Weight",
      value: currentWeight != null ? Number(currentWeight).toFixed(1) : "--",
      unit: "kg",
      icon: FaWeightScale,
      color: "text-energy",
      description: latestWeightRecord
        ? `Last updated ${new Date(
            latestWeightRecord.measurementDate,
          ).toLocaleDateString("en-IN")}`
        : "Add your first measurement",
      path: "/dashboard/measurements",
    },
    {
      title: "Total Workouts",
      value: "--",
      unit: "",
      icon: FaDumbbell,
      color: "text-cyan",
      description: "Workout tracking coming soon",
      path: "/dashboard/progress",
    },
    {
      title: "Measurements",
      value: measurements.length,
      unit: "",
      icon: FaChartLine,
      color: "text-purple-400",
      description: "Total recorded measurement entries",
      path: "/dashboard/measurements",
    },
    {
      title: "Fitness Form",
      value: fitnessSubmitted ? "Submitted" : "Pending",
      unit: "",
      icon: FaClipboardCheck,
      color: fitnessSubmitted ? "text-green-400" : "text-yellow-400",
      description: fitnessSubmitted
        ? "Your fitness profile is saved"
        : "Complete your fitness profile",
      path: "/dashboard/fitness-form",
    },
  ];

  return (
    <div className="space-y-9">
      {/* Welcome Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#121212] p-7 sm:p-10"
      >
        <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-energy/10 blur-[100px]" />

        <div className="pointer-events-none absolute -bottom-28 right-1/3 h-64 w-64 rounded-full bg-cyan/10 blur-[100px]" />

        <div className="relative z-10 max-w-2xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-energy">
            MEMBER DASHBOARD
          </p>

          <h2 className="font-heading text-4xl font-bold uppercase leading-tight sm:text-5xl">
            Welcome Back,
            <span className="block text-energy">{firstName}!</span>
          </h2>

          <p className="mt-4 max-w-lg text-sm leading-7 text-white/50">
            Your fitness journey continues here. Stay consistent, track your
            progress and become stronger every day.
          </p>

          <Link
            to="/dashboard/measurements"
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-energy px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-black transition hover:bg-energy-light"
          >
            Track Your Fitness <FaArrowRight />
          </Link>
        </div>

        <div className="pointer-events-none absolute bottom-0 right-8 hidden opacity-10 lg:block">
          <FaDumbbell size={190} />
        </div>
      </motion.section>

      {/* Membership Overview */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-8"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-energy/10 blur-[80px]" />

        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[3px] text-energy">
                YOUR MEMBERSHIP
              </p>

              <h3 className="mt-2 font-heading text-2xl font-bold uppercase">
                Membership Overview
              </h3>
            </div>

            <span
              className={`rounded-full border px-4 py-2 text-xs font-bold ${
                isMembershipActive
                  ? "border-green-500/20 bg-green-500/10 text-green-400"
                  : displayStatus === "Expired"
                    ? "border-red-500/20 bg-red-500/10 text-red-400"
                    : "border-yellow-500/20 bg-yellow-500/10 text-yellow-400"
              }`}
            >
              {userLoading && !meData ? "Loading..." : displayStatus}
            </span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-energy/10">
              <FaCrown className="text-2xl text-energy" />
            </div>

            <div>
              <p className="text-xs text-white/40">Current Plan</p>
              <h4 className="mt-1 text-xl font-bold text-white">
                {getPlanName(user?.membershipPlan)}
              </h4>
            </div>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-white/5 bg-white/[0.03] p-5">
              <div className="flex items-center gap-2 text-xs text-white/40">
                <FaClock className="text-cyan" />
                Remaining Days
              </div>

              <p className="mt-3 font-heading text-3xl font-bold text-white">
                {isMembershipActive ? remainingDays : 0}
                <span className="ml-2 text-sm font-normal text-white/40">
                  days
                </span>
              </p>
            </div>

            <div className="rounded-xl border border-white/5 bg-white/[0.03] p-5">
              <div className="flex items-center gap-2 text-xs text-white/40">
                <FaCalendarAlt className="text-cyan" />
                Start Date
              </div>

              <p className="mt-3 text-lg font-bold text-white">
                {formatDate(membershipStartDate)}
              </p>
            </div>

            <div className="rounded-xl border border-white/5 bg-white/[0.03] p-5 sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2 text-xs text-white/40">
                <FaCalendarAlt className="text-cyan" />
                Expiry Date
              </div>

              <p className="mt-3 text-lg font-bold text-white">
                {formatDate(membershipEndDate)}
              </p>
            </div>
          </div>

          {isMembershipActive && remainingDays <= 7 && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4">
              <div>
                <p className="text-sm font-bold text-yellow-400">
                  Membership Expiring Soon!
                </p>
                <p className="mt-1 text-xs text-white/50">
                  Your membership expires in {remainingDays} days.
                </p>
              </div>

              <Link
                to="/member/renew-membership"
                className="rounded-full bg-energy px-5 py-3 text-xs font-bold uppercase text-black transition hover:bg-energy-light"
              >
                Renew Now <FaArrowRight className="ml-2 inline" />
              </Link>
            </div>
          )}

          {!isMembershipActive && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-energy/20 bg-energy/5 p-5">
              <div>
                <p className="font-bold text-energy">
                  {displayStatus === "Expired"
                    ? "Your Membership Has Expired"
                    : "No Active Membership"}
                </p>

                <p className="mt-1 text-xs leading-6 text-white/50">
                  Renew your membership to continue your fitness journey.
                </p>
              </div>

              <Link
                to="/member/renew-membership"
                className="inline-flex items-center gap-2 rounded-full bg-energy px-5 py-3 text-xs font-bold uppercase text-black transition hover:bg-energy-light"
              >
                Renew Membership <FaArrowRight />
              </Link>
            </div>
          )}
        </div>
      </motion.section>

      {/* Statistics */}
      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[3px] text-cyan">
              YOUR OVERVIEW
            </p>

            <h3 className="mt-2 font-heading text-2xl font-bold uppercase">
              Fitness Statistics
            </h3>
          </div>

          <button
            type="button"
            onClick={refreshDashboard}
            disabled={isLoading}
            className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-bold text-white/60 transition hover:border-energy hover:text-energy disabled:opacity-40"
          >
            <FaSyncAlt className={isLoading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {hasError && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4">
            <p className="text-xs text-red-300">
              Some dashboard information could not be loaded.
            </p>

            <button
              type="button"
              onClick={refreshDashboard}
              className="text-xs font-bold text-energy"
            >
              Try Again
            </button>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <StatCard {...stat} loading={isLoading} to={stat.path} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Fitness Profile Summary */}
      <section>
        <div className="mb-5">
          <p className="text-[10px] font-bold uppercase tracking-[3px] text-energy">
            YOUR FITNESS DETAILS
          </p>

          <h3 className="mt-2 font-heading text-2xl font-bold uppercase">
            Fitness Profile
          </h3>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#121212] p-6">
          {fitnessLoading ? (
            <p className="text-sm text-white/40">Loading fitness profile...</p>
          ) : fitnessSubmitted ? (
            <>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-xl text-green-400" />

                  <div>
                    <h4 className="font-bold text-white">
                      Fitness Form Submitted
                    </h4>

                    <p className="mt-1 text-xs text-white/40">
                      Your fitness information is saved.
                    </p>
                  </div>
                </div>

                <Link
                  to="/dashboard/fitness-form"
                  className="text-xs font-bold text-energy hover:text-energy-light"
                >
                  View Profile <FaArrowRight className="inline" />
                </Link>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    label: "Fitness Goal",
                    value: fitnessProfile?.fitnessGoal || "--",
                  },
                  {
                    label: "Fitness Level",
                    value: fitnessProfile?.fitnessLevel || "--",
                  },
                  {
                    label: "Weight",
                    value:
                      fitnessProfile?.weight != null
                        ? `${fitnessProfile.weight} kg`
                        : "--",
                  },
                  {
                    label: "Height",
                    value:
                      fitnessProfile?.height != null
                        ? `${fitnessProfile.height} cm`
                        : "--",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl bg-white/[0.03] p-4"
                  >
                    <p className="text-xs text-white/40">{item.label}</p>

                    <p className="mt-2 font-bold text-white">{item.value}</p>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <FaClock className="text-xl text-yellow-400" />

                <div>
                  <h4 className="font-bold text-white">
                    Fitness Form Not Submitted
                  </h4>

                  <p className="mt-1 text-xs text-white/40">
                    Submit your fitness profile to get started.
                  </p>
                </div>
              </div>

              <Link
                to="/dashboard/fitness-form"
                className="rounded-full bg-energy px-5 py-3 text-xs font-bold uppercase text-black hover:bg-energy-light"
              >
                Complete Form
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Quick Actions */}
      <section>
        <div className="mb-5">
          <p className="text-[10px] font-bold uppercase tracking-[3px] text-energy">
            KEEP MOVING FORWARD
          </p>

          <h3 className="mt-2 font-heading text-2xl font-bold uppercase">
            Quick Actions
          </h3>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {quickActions.map((action, index) => {
            const Icon = action.icon;

            return (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={action.path}
                  className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#121212] p-6 transition duration-300 hover:-translate-y-1 hover:border-energy/40"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.05]">
                    <Icon className={action.color} size={21} />
                  </div>

                  <h4 className="font-bold text-white">{action.title}</h4>

                  <p className="mt-2 flex-1 text-xs leading-6 text-white/40">
                    {action.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-energy">
                    Explore
                    <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Motivation */}
      <section className="flex flex-col gap-4 rounded-2xl border border-cyan/10 bg-cyan/[0.04] p-6 sm:flex-row sm:items-center">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan/10">
          <FaBullseye className="text-xl text-cyan" />
        </div>

        <div>
          <h4 className="font-bold text-white">
            Your goal. Your discipline. Your results.
          </h4>

          <p className="mt-1 text-xs leading-6 text-white/45">
            Small improvements every day lead to remarkable results. Keep
            showing up for yourself.
          </p>
        </div>
      </section>
    </div>
  );
}
