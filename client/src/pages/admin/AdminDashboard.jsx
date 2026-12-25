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
} from "react-icons/fa";

import {
  useGetAdminDashboardStatsQuery,
  useGetPendingUsersQuery,
  useApproveMemberMutation,
  useRejectMemberMutation,
} from "../../features/admin/adminApi";

import ApproveMembershipModal from "../../components/admin/ApproveMembershipModal";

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
  const [selectedMember, setSelectedMember] = useState(null);

  const {
    data: statsResponse,
    isLoading: statsLoading,
    isError: statsError,
  } = useGetAdminDashboardStatsQuery();

  const {
    data: pendingResponse,
    isLoading: pendingLoading,
    isError: pendingError,
  } = useGetPendingUsersQuery();

  const [approveMember, { isLoading: approving }] = useApproveMemberMutation();

  const [rejectMember, { isLoading: rejecting }] = useRejectMemberMutation();

  const stats = statsResponse?.stats ?? statsResponse ?? {};
  const pendingUsers = pendingResponse?.users ?? [];
  const recentUsers = statsResponse?.recentUsers ?? [];

  // Approve member with selected membership duration
  const handleApprove = async (payload) => {
    try {
      console.log("Approval payload received:", payload);

      const memberId =
        typeof payload === "string"
          ? payload
          : payload?.id?._id || payload?.id || payload?._id;

      const plan = payload?.plan;
      const durationDays = payload?.durationDays;

      if (!memberId || typeof memberId !== "string") {
        console.error("Invalid member ID:", memberId);
        throw new Error("Invalid member ID. Please try again.");
      }

      const response = await approveMember({
        id: memberId,
        plan,
        ...(durationDays ? { durationDays } : {}),
      }).unwrap();

      console.log("Approval successful:", response);

      setSelectedMember(null);
      setActionMessage("Member approved successfully.");
    } catch (error) {
      console.error("Approval error:", error);

      const message =
        error?.data?.message || error?.message || "Unable to approve member.";

      setActionMessage(message);
      window.alert(message);
    }
  };

  // Reject member
  const handleReject = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to reject this member?",
    );

    if (!confirmed) return;

    try {
      await rejectMember(id).unwrap();
      setActionMessage("Member rejected successfully.");
    } catch (error) {
      setActionMessage(error?.data?.message || "Unable to reject member.");
    }
  };

  return (
    <>
      <div className="min-h-screen bg-[#080808] px-4 py-6 text-white sm:px-6 lg:px-10 lg:py-10">
        {/* Dashboard heading */}
        <div className="mb-10">
          <p className="text-sm text-white/40">FITNESS FACTORY / ADMIN</p>

          <h1 className="mt-2 text-3xl font-bold md:text-4xl">
            Dashboard<span className="text-[#FF8A00]">.</span>
          </h1>

          <p className="mt-2 text-sm text-white/40">
            Manage your gym memberships and registrations.
          </p>
        </div>

        {/* Feedback */}
        {actionMessage && (
          <div className="mb-6 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
            <span>{actionMessage}</span>

            <button
              onClick={() => setActionMessage("")}
              className="text-white/50 hover:text-white"
              aria-label="Dismiss message"
            >
              <FaTimes />
            </button>
          </div>
        )}

        {/* Statistics */}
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

        {/* Registration statistics */}
        <section className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#151515] p-6">
            <p className="text-sm text-white/50">Registrations Today</p>

            <h2 className="mt-3 text-3xl font-bold text-[#00C8FF]">
              {statsLoading ? "..." : (stats.todayRegistrations ?? "--")}
            </h2>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#151515] p-6">
            <p className="text-sm text-white/50">Registrations This Month</p>

            <h2 className="mt-3 text-3xl font-bold text-[#FF8A00]">
              {statsLoading ? "..." : (stats.monthRegistrations ?? "--")}
            </h2>
          </div>
        </section>

        {/* Pending applications */}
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
                          <div className="flex gap-2">
                            <Link
                              to={`/admin/members/${member._id}`}
                              title="View details"
                              className="rounded-lg bg-cyan-500/10 p-2 text-cyan-400 transition hover:bg-cyan-500 hover:text-black"
                            >
                              <FaEye />
                            </Link>

                            <button
                              disabled={approving || rejecting}
                              onClick={() => setSelectedMember(member)}
                              className="rounded-lg bg-green-500/10 p-2 text-green-400 transition hover:bg-green-500 hover:text-black disabled:opacity-40"
                              title="Approve member"
                            >
                              <FaCheck />
                            </button>

                            <button
                              disabled={approving || rejecting}
                              onClick={() => handleReject(member._id)}
                              className="rounded-lg bg-red-500/10 p-2 text-red-400 transition hover:bg-red-500 hover:text-white disabled:opacity-40"
                              title="Reject member"
                            >
                              <FaTimes />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        {/* Recent registrations */}
        <section className="mt-10">
          <h2 className="mb-5 text-lg font-semibold">Recent Registrations</h2>

          <div className="rounded-2xl border border-white/10 bg-[#151515] p-6">
            {statsLoading ? (
              <p className="text-sm text-white/40">
                Loading recent registrations...
              </p>
            ) : recentUsers.length === 0 ? (
              <p className="text-sm text-white/40">
                No recent registration data available.
              </p>
            ) : (
              <div className="space-y-4">
                {recentUsers.map((member) => (
                  <div
                    key={member._id}
                    className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 pb-4 last:border-0 last:pb-0"
                  >
                    <div>
                      <p className="font-medium">{member.fullName}</p>

                      <p className="mt-1 text-xs text-white/40">
                        {member.email}
                      </p>
                    </div>

                    <span className="rounded-full bg-white/5 px-3 py-1 text-xs capitalize text-white/60">
                      {member.accountStatus}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Membership approval modal */}
      {selectedMember && (
        <ApproveMembershipModal
          member={selectedMember}
          onClose={() => setSelectedMember(null)}
          onConfirm={handleApprove}
          isLoading={approving}
        />
      )}
    </>
  );
}
