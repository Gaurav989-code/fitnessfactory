
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  FaArrowLeft,
  FaSearch,
  FaTrash,
  FaChevronLeft,
  FaChevronRight,
  FaUsers,
  FaEye,
  FaCalendarAlt,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

import {
  useGetAdminUsersQuery,
  useDeleteMemberMutation,
} from "../../features/admin/adminApi";

const statusStyles = {
  approved: "bg-green-500/10 text-green-400 border-green-500/20",
  pending: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  rejected: "bg-red-500/10 text-red-400 border-red-500/20",
};

export default function Members() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  const limit = 10;

  const { data, isLoading, isFetching, isError } = useGetAdminUsersQuery({
    search,
    status,
    sort,
    page,
    limit,
  });

  const [deleteMember, { isLoading: deleting }] = useDeleteMemberMutation();

  const members = data?.users ?? [];
  const pagination = data?.pagination ?? {};

  const totalPages = pagination.totalPages ?? 1;
  const totalMembers = pagination.total ?? data?.count ?? 0;

  // DELETE MEMBER
  const handleDelete = async (member) => {
    const confirmed = window.confirm(
      `Permanently delete ${member.fullName}'s account? This action cannot be undone.`,
    );

    if (!confirmed) return;

    try {
      await deleteMember(member._id).unwrap();
      alert("Member deleted successfully.");
    } catch (error) {
      console.error("Delete member error:", error);
      alert(error?.data?.message || "Unable to delete member.");
    }
  };

  // UPDATE FILTERS
  const updateFilter = (setter, value) => {
    setter(value);
    setPage(1);
  };

  // FORMAT DATE
  const formatDate = (date) => {
    if (!date) return "--";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // STATUS BADGE
  const StatusBadge = ({ value }) => (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1.5 text-[11px] font-bold capitalize ${
        statusStyles[value] || "border-white/10 bg-white/10 text-white/60"
      }`}
    >
      <span className="mr-2 h-1.5 w-1.5 rounded-full bg-current" />
      {value || "Unknown"}
    </span>
  );

  // MEMBER ACTIONS
  const MemberActions = ({ member }) => (
    <div className="flex items-center gap-2">
      <Link
        to={`/admin/members/${member._id}`}
        title="View member details"
        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-cyan-500/10 px-3 py-2.5 text-xs font-bold text-cyan-400 transition hover:bg-cyan-500 hover:text-black"
      >
        <FaEye />
        View Details
      </Link>

      <button
        type="button"
        onClick={() => handleDelete(member)}
        disabled={deleting}
        title="Delete member"
        className="flex items-center justify-center rounded-lg border border-red-500/10 bg-red-500/5 p-3 text-red-400 transition hover:bg-red-500 hover:text-white disabled:opacity-40"
      >
        <FaTrash size={13} />
      </button>
    </div>
  );

  return (
    <div className="min-h-screen w-full min-w-0 max-w-full overflow-hidden bg-[#080808] px-0 py-4 text-white sm:py-6 lg:py-10">

      {/* HEADER */}
      <header className="mb-6 flex min-w-0 flex-col gap-5 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">

        <div className="min-w-0">
          <Link
            to="/admin/dashboard"
            className="mb-4 inline-flex items-center gap-2 text-xs text-white/50 transition hover:text-[#FF8A00] sm:text-sm"
          >
            <FaArrowLeft size={12} />
            Back to dashboard
          </Link>

          <div className="flex items-center gap-3">
            <div className="shrink-0 rounded-xl bg-[#FF8A00]/10 p-3 text-[#FF8A00]">
              <FaUsers size={22} />
            </div>

            <div className="min-w-0">
              <h1 className="text-xl font-bold sm:text-3xl">
                Members Management
              </h1>

              <p className="mt-1 text-xs leading-relaxed text-white/40 sm:text-sm">
                Manage gym registrations and membership accounts.
              </p>
            </div>
          </div>
        </div>

        {/* TOTAL MEMBERS */}
        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#151515] px-5 py-3 sm:block sm:min-w-[130px]">
          <p className="text-xs text-white/40">Total members</p>

          <p className="text-2xl font-bold text-[#FF8A00]">
            {totalMembers}
          </p>
        </div>
      </header>

      {/* FILTERS */}
      <section className="mb-6 rounded-2xl border border-white/10 bg-[#151515] p-3 sm:p-5">
        <div className="grid min-w-0 gap-3 md:grid-cols-3">

          {/* SEARCH */}
          <div className="relative min-w-0">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />

            <input
              type="search"
              value={search}
              onChange={(e) => updateFilter(setSearch, e.target.value)}
              placeholder="Search name, email or phone..."
              className="w-full min-w-0 rounded-xl border border-white/10 bg-[#0B0B0B] py-3 pl-11 pr-3 text-sm outline-none transition placeholder:text-white/30 focus:border-[#FF8A00] sm:pr-4"
            />
          </div>

          {/* STATUS */}
          <select
            value={status}
            onChange={(e) => updateFilter(setStatus, e.target.value)}
            className="w-full min-w-0 rounded-xl border border-white/10 bg-[#0B0B0B] px-4 py-3 text-sm text-white outline-none focus:border-[#FF8A00]"
          >
            <option value="all">All members</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>

          {/* SORT */}
          <select
            value={sort}
            onChange={(e) => updateFilter(setSort, e.target.value)}
            className="w-full min-w-0 rounded-xl border border-white/10 bg-[#0B0B0B] px-4 py-3 text-sm text-white outline-none focus:border-[#FF8A00]"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>
      </section>

      {/* REGISTERED MEMBERS */}
      <section className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#151515]">

        {/* SECTION HEADER */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-5 sm:px-5">
          <div>
            <h2 className="font-semibold">Registered Members</h2>

            <p className="mt-1 text-xs text-white/40">
              {totalMembers} matching accounts
            </p>
          </div>

          {isFetching && (
            <span className="shrink-0 text-[10px] font-semibold text-[#FF8A00] sm:text-xs">
              Updating...
            </span>
          )}
        </div>

        {/* LOADING */}
        {isLoading ? (
          <div className="p-12 text-center text-sm text-white/50">
            Loading members...
          </div>
        ) : isError ? (
          <div className="p-12 text-center text-sm text-red-400">
            Unable to load members. Please try again.
          </div>
        ) : members.length === 0 ? (
          <div className="p-12 text-center">
            <FaUsers className="mx-auto mb-4 text-3xl text-white/20" />

            <p className="font-medium">No members found</p>

            <p className="mt-2 text-sm text-white/40">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <>
            {/* =====================================
                MOBILE MEMBER CARDS
            ====================================== */}
            <div className="space-y-3 p-3 md:hidden">
              {members.map((member) => (
                <article
                  key={member._id}
                  className="min-w-0 overflow-hidden rounded-xl border border-white/10 bg-[#101010] p-4"
                >
                  {/* MEMBER NAME + STATUS */}
                  <div className="flex min-w-0 items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#FF8A00]/20 bg-[#FF8A00]/10 text-lg font-bold uppercase text-[#FF8A00]">
                        {member.fullName?.charAt(0) || "M"}
                      </div>

                      <div className="min-w-0">
                        <h3 className="break-words text-sm font-bold text-white">
                          {member.fullName}
                        </h3>

                        <p className="mt-1 truncate text-[10px] text-white/30">
                          ID: {member._id}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0">
                      <StatusBadge value={member.accountStatus} />
                    </div>
                  </div>

                  {/* DIVIDER */}
                  <div className="my-4 border-t border-white/5" />

                  {/* MEMBER DETAILS */}
                  <div className="space-y-3">

                    {/* EMAIL */}
                    <div className="flex min-w-0 items-start gap-3">
                      <FaEnvelope className="mt-1 shrink-0 text-xs text-[#00C8FF]" />

                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-wider text-white/30">
                          Email Address
                        </p>

                        <p className="mt-1 break-all text-xs text-white/80">
                          {member.email || "--"}
                        </p>
                      </div>
                    </div>

                    {/* PHONE */}
                    <div className="flex items-start gap-3">
                      <FaPhone className="mt-1 shrink-0 text-xs text-[#00C8FF]" />

                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-white/30">
                          Phone Number
                        </p>

                        <p className="mt-1 text-xs text-white/80">
                          {member.phone || "--"}
                        </p>
                      </div>
                    </div>

                    {/* REGISTRATION DATE */}
                    <div className="flex items-start gap-3">
                      <FaCalendarAlt className="mt-1 shrink-0 text-xs text-[#00C8FF]" />

                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-white/30">
                          Registration Date
                        </p>

                        <p className="mt-1 text-xs text-white/80">
                          {formatDate(member.createdAt)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="mt-5 border-t border-white/5 pt-4">
                    <MemberActions member={member} />
                  </div>
                </article>
              ))}
            </div>

            {/* =====================================
                DESKTOP TABLE
            ====================================== */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="border-b border-white/10 bg-white/[0.03] text-xs uppercase text-white/40">
                  <tr>
                    <th className="px-5 py-4">Member</th>
                    <th className="px-5 py-4">Contact</th>
                    <th className="px-5 py-4">Registration</th>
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
                      <td className="px-5 py-5">
                        <p className="font-semibold">{member.fullName}</p>

                        <p className="mt-1 text-xs text-white/35">
                          {member._id}
                        </p>
                      </td>

                      <td className="px-5 py-5">
                        <p>{member.email}</p>

                        <p className="mt-1 text-xs text-white/40">
                          {member.phone}
                        </p>
                      </td>

                      <td className="px-5 py-5 text-white/50">
                        {formatDate(member.createdAt)}
                      </td>

                      <td className="px-5 py-5">
                        <StatusBadge value={member.accountStatus} />
                      </td>

                      <td className="px-5 py-5">
                        <MemberActions member={member} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* PAGINATION */}
        {!isLoading && !isError && members.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-5 sm:px-5">
            <p className="text-[11px] text-white/40 sm:text-xs">
              Page {page} of {totalPages}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1 || isFetching}
                onClick={() => setPage((current) => current - 1)}
                className="rounded-lg border border-white/10 p-3 text-white/60 transition hover:border-[#FF8A00] hover:text-[#FF8A00] disabled:opacity-30"
                aria-label="Previous page"
              >
                <FaChevronLeft size={12} />
              </button>

              <span className="rounded-lg bg-[#FF8A00] px-4 py-2 text-sm font-bold text-black">
                {page}
              </span>

              <button
                type="button"
                disabled={page >= totalPages || isFetching}
                onClick={() => setPage((current) => current + 1)}
                className="rounded-lg border border-white/10 p-3 text-white/60 transition hover:border-[#FF8A00] hover:text-[#FF8A00] disabled:opacity-30"
                aria-label="Next page"
              >
                <FaChevronRight size={12} />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
