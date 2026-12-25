import { Link } from "react-router-dom";
import { useState } from "react";
import {
  FaArrowLeft,
  FaSearch,
  FaCheck,
  FaTimes,
  FaEye,
  FaClock,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import {
  useGetAdminUsersQuery,
  useApproveMemberMutation,
  useRejectMemberMutation,
} from "../../features/admin/adminApi";

import ApproveMembershipModal from "../../components/admin/ApproveMembershipModal";

export default function PendingMembers() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selectedMember, setSelectedMember] = useState(null);

  const limit = 10;

  const { data, isLoading, isFetching, isError } = useGetAdminUsersQuery({
    search,
    status: "pending",
    sort: "newest",
    page,
    limit,
  });

  const [approveMember, { isLoading: approving }] = useApproveMemberMutation();

  const [rejectMember, { isLoading: rejecting }] = useRejectMemberMutation();

  const members = data?.users ?? [];
  const pagination = data?.pagination ?? {};

  const totalPages = pagination.totalPages ?? 1;
  const totalMembers =
    pagination.totalUsers ?? pagination.total ?? data?.count ?? 0;

  // APPROVE MEMBER WITH MEMBERSHIP PLAN
  const handleApprove = async (approvalData) => {
    try {
      console.log("Received approval data:", approvalData);

      // Extract the actual MongoDB ID
      const rawId = approvalData?.id ?? approvalData?._id;

      const memberId =
        typeof rawId === "object"
          ? (rawId?._id?.toString?.() ?? rawId?.toString?.())
          : rawId;

      const plan = approvalData?.plan;
      const durationDays = approvalData?.durationDays;

      if (!memberId || typeof memberId !== "string") {
        console.error("Invalid member ID:", rawId);
        throw new Error("Invalid member ID. Please try again.");
      }

      if (!plan) {
        throw new Error("Please select a membership plan.");
      }

      const payload = {
        id: memberId,
        plan,
        ...(durationDays ? { durationDays } : {}),
      };

      console.log("Sending approval request:", payload);

      const response = await approveMember(payload).unwrap();

      console.log("Approval successful:", response);

      setSelectedMember(null);
      alert("Member approved and membership activated successfully.");
    } catch (error) {
      console.error("Approval error:", error);

      const message =
        error?.data?.message ||
        error?.data?.error ||
        error?.message ||
        "Unable to approve member.";

      alert(message);
    }
  };

  // REJECT MEMBER
  const handleReject = async (member) => {
    const confirmed = window.confirm(
      `Are you sure you want to reject ${member.fullName}'s application?`,
    );

    if (!confirmed) return;

    try {
      await rejectMember(member._id).unwrap();
      alert("Membership application rejected.");
    } catch (error) {
      console.error("Reject error:", error);

      alert(error?.data?.message || "Unable to reject member.");
    }
  };

  const updateSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-[#080808] px-4 py-6 text-white sm:px-6 lg:px-10 lg:py-10">
      {/* HEADER */}
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            to="/admin/dashboard"
            className="mb-5 inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-[#FF8A00]"
          >
            <FaArrowLeft size={12} />
            Back to dashboard
          </Link>

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-orange-500/10 p-3 text-orange-400">
              <FaClock size={22} />
            </div>

            <div>
              <h1 className="text-2xl font-bold sm:text-3xl">
                Pending Applications
              </h1>

              <p className="mt-1 text-sm text-white/40">
                Review and manage new membership requests.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-orange-500/20 bg-[#151515] px-5 py-3">
          <p className="text-xs text-white/40">Awaiting approval</p>

          <p className="mt-1 text-2xl font-bold text-orange-400">
            {totalMembers}
          </p>
        </div>
      </header>

      {/* SEARCH */}
      <section className="mb-6 rounded-2xl border border-white/10 bg-[#151515] p-4">
        <div className="relative">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />

          <input
            type="search"
            value={search}
            onChange={(e) => updateSearch(e.target.value)}
            placeholder="Search by name, email or mobile..."
            className="w-full rounded-xl border border-white/10 bg-[#0B0B0B] py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#FF8A00]"
          />
        </div>
      </section>

      {/* APPLICATIONS */}
      <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#151515]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-5">
          <div>
            <h2 className="font-semibold">Membership Requests</h2>

            <p className="mt-1 text-xs text-white/40">
              {totalMembers} applications awaiting review
            </p>
          </div>

          {isFetching && (
            <span className="text-xs text-[#FF8A00]">Updating...</span>
          )}
        </div>

        {isLoading ? (
          <div className="p-12 text-center text-white/50">
            Loading applications...
          </div>
        ) : isError ? (
          <div className="p-12 text-center text-red-400">
            Unable to load pending applications.
          </div>
        ) : members.length === 0 ? (
          <div className="p-14 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 text-green-400">
              <FaCheck size={25} />
            </div>

            <h3 className="text-lg font-semibold">All caught up!</h3>

            <p className="mt-2 text-sm text-white/40">
              There are no pending membership applications.
            </p>

            <Link
              to="/admin/members"
              className="mt-6 inline-flex rounded-full bg-[#FF8A00] px-6 py-3 text-sm font-semibold text-black transition hover:bg-white"
            >
              View all members
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="border-b border-white/10 bg-white/[0.03] text-xs uppercase text-white/40">
                <tr>
                  <th className="px-5 py-4">Applicant</th>
                  <th className="px-5 py-4">Contact</th>
                  <th className="px-5 py-4">Registered On</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>

              <tbody>
                {members.map((member) => (
                  <tr
                    key={member._id}
                    className="border-b border-white/5 transition hover:bg-white/[0.02]"
                  >
                    {/* APPLICANT */}
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FF8A00]/10 font-bold text-[#FF8A00]">
                          {member.fullName?.charAt(0)?.toUpperCase() || "M"}
                        </div>

                        <div>
                          <p className="font-semibold">{member.fullName}</p>

                          <p className="mt-1 text-xs text-white/35">
                            ID: {member._id}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* CONTACT */}
                    <td className="px-5 py-5">
                      <p>{member.email}</p>

                      <p className="mt-1 text-xs text-white/40">
                        {member.phone}
                      </p>
                    </td>

                    {/* REGISTERED DATE */}
                    <td className="px-5 py-5 text-white/50">
                      {member.createdAt
                        ? new Date(member.createdAt).toLocaleDateString("en-IN")
                        : "--"}
                    </td>

                    {/* STATUS */}
                    <td className="px-5 py-5">
                      <span className="rounded-full bg-orange-500/10 px-3 py-1.5 text-xs font-semibold capitalize text-orange-400">
                        {member.accountStatus}
                      </span>
                    </td>

                    {/* ACTIONS */}
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/admin/members/${member._id}`}
                          title="View details"
                          className="rounded-lg bg-cyan-500/10 p-2.5 text-cyan-400 transition hover:bg-cyan-500 hover:text-black"
                        >
                          <FaEye />
                        </Link>

                        {/* OPEN MEMBERSHIP MODAL */}
                        <button
                          type="button"
                          onClick={() => setSelectedMember(member)}
                          disabled={approving || rejecting}
                          title="Approve application"
                          className="rounded-lg bg-green-500/10 p-2.5 text-green-400 transition hover:bg-green-500 hover:text-black disabled:opacity-40"
                        >
                          <FaCheck />
                        </button>

                        {/* REJECT */}
                        <button
                          type="button"
                          onClick={() => handleReject(member)}
                          disabled={approving || rejecting}
                          title="Reject application"
                          className="rounded-lg bg-red-500/10 p-2.5 text-red-400 transition hover:bg-red-500 hover:text-white disabled:opacity-40"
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

        {/* PAGINATION */}
        {!isLoading && !isError && members.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-5 py-5">
            <p className="text-xs text-white/40">
              Page {page} of {totalPages}
            </p>

            <div className="flex items-center gap-2">
              <button
                disabled={page <= 1 || isFetching}
                onClick={() => setPage((current) => current - 1)}
                className="rounded-lg border border-white/10 p-3 text-white/60 hover:border-[#FF8A00] disabled:opacity-30"
              >
                <FaChevronLeft size={12} />
              </button>

              <span className="rounded-lg bg-[#FF8A00] px-4 py-2 text-sm font-bold text-black">
                {page}
              </span>

              <button
                disabled={page >= totalPages || isFetching}
                onClick={() => setPage((current) => current + 1)}
                className="rounded-lg border border-white/10 p-3 text-white/60 hover:border-[#FF8A00] disabled:opacity-30"
              >
                <FaChevronRight size={12} />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* MEMBERSHIP APPROVAL MODAL */}
      <ApproveMembershipModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
        onConfirm={handleApprove}
        isLoading={approving}
      />
    </div>
  );
}
