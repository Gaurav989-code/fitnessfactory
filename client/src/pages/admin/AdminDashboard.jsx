import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  FaUsers,
  FaUserCheck,
  FaUserClock,
  FaUserTimes,
  FaArrowRight,
  FaCheck,
  FaTimes,
  FaEye,
  FaCalendarDay,
  FaCalendarAlt,
} from "react-icons/fa";

import {
  useGetAdminDashboardStatsQuery,
  useGetPendingUsersQuery,
} from "../../features/admin/adminApi";

const StatCard = ({ title, value, icon: Icon, color }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="rounded-2xl border border-white/10 bg-[#151515] p-5 transition duration-300 hover:border-white/20"
  >
    <div className="flex items-center justify-between gap-3">
      <div>
        <p className="text-sm text-white/50">{title}</p>
        <h2 className="mt-3 text-3xl font-bold text-white">{value ?? "--"}</h2>
      </div>

      <div className={`rounded-xl p-3 ${color}`}>
        <Icon size={21} />
      </div>
    </div>
  </motion.div>
);

export default function AdminDashboard() {
  const [actionMessage, setActionMessage] = useState("");

  const {
    data: statsResponse,
    isLoading: statsLoading,
    isError: statsError,
  } = useGetAdminDashboardStatsQuery(undefined, {
    pollingInterval: 30000,
    refetchOnMountOrArgChange: true,
  });

  const {
    data: pendingResponse,
    isLoading: pendingLoading,
    isError: pendingError,
  } = useGetPendingUsersQuery(undefined, {
    pollingInterval: 15000,
    refetchOnMountOrArgChange: true,
  });

  // BACKEND RESPONSE MAPPING
  const stats = statsResponse?.stats ?? {};

  const pendingUsers = (pendingResponse?.users ?? []).filter(
    (member) => member.accountStatus === "pending",
  );

  // Correct backend property: recentMembers
  const recentMembers = statsResponse?.recentMembers ?? [];

  // Correct backend property names
  const registrationsToday = stats.registrationsToday;
  const registrationsThisMonth = stats.registrationsThisMonth;

  return (
    <div className="min-h-screen bg-[#080808] px-4 py-6 text-white sm:px-6 lg:px-10 lg:py-10">
      {/* DASHBOARD HEADING */}
      <div className="mb-10">
        <p className="text-sm text-white/40">FITNESS FACTORY / ADMIN</p>

        <h1 className="mt-2 text-3xl font-bold md:text-4xl">
          Dashboard<span className="text-[#FF8A00]">.</span>
        </h1>

        <p className="mt-2 text-sm text-white/40">
          Manage your gym memberships and registrations.
        </p>
      </div>

      {/* FEEDBACK */}
      {actionMessage && (
        <div className="mb-6 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
          <span>{actionMessage}</span>

          <button
            type="button"
            onClick={() => setActionMessage("")}
            className="text-white/50 hover:text-white"
            aria-label="Dismiss message"
          >
            <FaTimes />
          </button>
        </div>
      )}

      {/* OVERVIEW */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Overview</h2>

          <span className="text-xs text-white/40">Member statistics</span>
        </div>

        {statsError ? (
          <p className="rounded-xl bg-red-500/10 p-4 text-sm text-red-400">
            Unable to load dashboard statistics.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Total Members"
              value={statsLoading ? "..." : stats.totalMembers}
              icon={FaUsers}
              color="bg-cyan-400/10 text-cyan-400"
            />

            <StatCard
              title="Approved Members"
              value={statsLoading ? "..." : stats.approvedMembers}
              icon={FaUserCheck}
              color="bg-green-400/10 text-green-400"
            />

            <StatCard
              title="Pending Requests"
              value={statsLoading ? "..." : stats.pendingMembers}
              icon={FaUserClock}
              color="bg-orange-400/10 text-orange-400"
            />

            <StatCard
              title="Rejected Members"
              value={statsLoading ? "..." : stats.rejectedMembers}
              icon={FaUserTimes}
              color="bg-red-400/10 text-red-400"
            />
          </div>
        )}
      </section>

      {/* REGISTRATION STATISTICS */}
      <section className="mt-8 grid gap-4 md:grid-cols-2">
        {/* TODAY */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-white/10 bg-[#151515] p-6"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm text-white/50">Registrations Today</p>

            <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-400">
              <FaCalendarDay size={20} />
            </div>
          </div>

          <h2 className="mt-3 text-3xl font-bold text-[#00C8FF]">
            {statsLoading ? "..." : (registrationsToday ?? 0)}
          </h2>

          <p className="mt-2 text-xs text-white/30">
            New member registrations today
          </p>
        </motion.div>

        {/* THIS MONTH */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-white/10 bg-[#151515] p-6"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm text-white/50">Registrations This Month</p>

            <div className="rounded-xl bg-orange-400/10 p-3 text-orange-400">
              <FaCalendarAlt size={20} />
            </div>
          </div>

          <h2 className="mt-3 text-3xl font-bold text-[#FF8A00]">
            {statsLoading ? "..." : (registrationsThisMonth ?? 0)}
          </h2>

          <p className="mt-2 text-xs text-white/30">
            New member registrations this month
          </p>
        </motion.div>
      </section>

      {/* PENDING APPLICATIONS */}
      <section className="mt-10">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">Pending Applications</h2>

            <p className="mt-1 text-sm text-white/40">
              Review new membership registrations.
            </p>
          </div>

          <Link
            to="/admin/pending-members"
            className="flex items-center gap-2 text-sm font-semibold text-[#FF8A00] transition hover:text-white"
          >
            View all <FaArrowRight size={12} />
          </Link>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#151515]">
          {pendingLoading ? (
            <p className="p-8 text-center text-white/50">
              Loading pending applications...
            </p>
          ) : pendingError ? (
            <p className="p-8 text-center text-red-400">
              Unable to load pending applications.
            </p>
          ) : pendingUsers.length === 0 ? (
            <div className="p-8 text-center text-white/40">
              <FaCheck className="mx-auto mb-3 text-2xl text-green-400" />
              No pending applications.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left text-sm">
                <thead className="border-b border-white/10 bg-white/[0.03] text-xs uppercase text-white/40">
                  <tr>
                    <th className="px-6 py-4">Member</th>
                    <th className="px-6 py-4">Email</th>
                    <th className="px-6 py-4">Phone</th>
                    <th className="px-6 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {pendingUsers.slice(0, 5).map((member) => (
                    <tr
                      key={member._id}
                      className="border-b border-white/5 last:border-0"
                    >
                      <td className="px-6 py-4 font-medium">
                        {member.fullName}
                      </td>

                      <td className="px-6 py-4 text-white/50">
                        {member.email}
                      </td>

                      <td className="px-6 py-4 text-white/50">
                        {member.phone}
                      </td>

                      <td className="px-6 py-4">
                        <Link
                          to={`/admin/members/${member._id}`}
                          title="View details"
                          className="inline-flex rounded-lg bg-cyan-500/10 p-2 text-cyan-400 transition hover:bg-cyan-500 hover:text-black"
                        >
                          <FaEye />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* RECENT REGISTRATIONS */}
      <section className="mt-10">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Recent Registrations</h2>

            <p className="mt-1 text-sm text-white/40">
              Latest registered gym members.
            </p>
          </div>

          <Link
            to="/admin/members"
            className="flex items-center gap-2 text-sm font-semibold text-[#FF8A00] transition hover:text-white"
          >
            View all <FaArrowRight size={12} />
          </Link>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#151515] p-6">
          {statsLoading ? (
            <p className="text-sm text-white/40">
              Loading recent registrations...
            </p>
          ) : recentMembers.length === 0 ? (
            <p className="text-sm text-white/40">
              No recent registration data available.
            </p>
          ) : (
            <div className="space-y-4">
              {recentMembers.map((member) => (
                <div
                  key={member._id}
                  className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 pb-4 last:border-0 last:pb-0"
                >
                  <div>
                    <p className="font-medium">{member.fullName}</p>

                    <p className="mt-1 text-xs text-white/40">{member.email}</p>

                    <p className="mt-1 text-xs text-white/30">
                      Registered:{" "}
                      {member.createdAt
                        ? new Date(member.createdAt).toLocaleDateString("en-IN")
                        : "--"}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs capitalize ${
                        member.accountStatus === "approved"
                          ? "bg-green-500/10 text-green-400"
                          : member.accountStatus === "pending"
                            ? "bg-orange-500/10 text-orange-400"
                            : "bg-red-500/10 text-red-400"
                      }`}
                    >
                      {member.accountStatus}
                    </span>

                    <Link
                      to={`/admin/members/${member._id}`}
                      title="View member"
                      className="rounded-lg bg-cyan-500/10 p-2 text-cyan-400 transition hover:bg-cyan-500 hover:text-black"
                    >
                      <FaEye />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
