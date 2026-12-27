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
} from "react-icons/fa";

import {
  useGetAdminUsersQuery,
  useDeleteMemberMutation,
} from "../../features/admin/adminApi";

const statusStyles = {
  approved: "bg-green-500/10 text-green-400",
  pending: "bg-orange-500/10 text-orange-400",
  rejected: "bg-red-500/10 text-red-400",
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
    return date ? new Date(date).toLocaleDateString("en-IN") : "--";
  };

  return (
    <div className="min-h-screen min-w-0 overflow-x-hidden bg-[#080808] px-4 py-6 text-white sm:px-6 lg:px-10 lg:py-10">
      {/* HEADER */}
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <Link
            to="/admin/dashboard"
            className="mb-4 inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-[#FF8A00]"
          >
            <FaArrowLeft size={12} />
            Back to dashboard
          </Link>

          <div className="flex items-center gap-3">
            <div className="shrink-0 rounded-xl bg-[#FF8A00]/10 p-3 text-[#FF8A00]">
              <FaUsers size={22} />
            </div>

            <div className="min-w-0">
              <h1 className="text-2xl font-bold sm:text-3xl">
                Members Management
              </h1>

              <p className="mt-1 text-sm text-white/40">
                Manage gym registrations and membership accounts.
              </p>
            </div>
          </div>
        </div>

        {/* TOTAL MEMBERS - ORIGINAL DESKTOP STYLE */}
        <div className="w-full rounded-xl border border-white/10 bg-[#151515] px-5 py-3 sm:w-auto">
          <div className="flex items-center justify-between gap-4 sm:block">
            <p className="text-xs text-white/40">Total members</p>

            <p className="mt-1 text-2xl font-bold text-[#FF8A00]">
              {totalMembers}
            </p>
          </div>
        </div>
      </header>

      {/* FILTERS */}
      <section className="mb-6 rounded-2xl border border-white/10 bg-[#151515] p-4 sm:p-5">
        <div className="grid min-w-0 gap-4 md:grid-cols-3">
          {/* SEARCH */}
          <div className="relative min-w-0">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />

            <input
              type="search"
              value={search}
              onChange={(e) => updateFilter(setSearch, e.target.value)}
              placeholder="Search name, email or phone..."
              className="w-full min-w-0 rounded-xl border border-white/10 bg-[#0B0B0B] py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#FF8A00]"
            />
          </div>

          {/* STATUS */}
          <select
            value={status}
            onChange={(e) => updateFilter(setStatus, e.target.value)}
            className="w-full min-w-0 rounded-xl border border-white/10 bg-[#0B0B0B] px-4 py-3 text-sm outline-none focus:border-[#FF8A00]"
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
            className="w-full min-w-0 rounded-xl border border-white/10 bg-[#0B0B0B] px-4 py-3 text-sm outline-none focus:border-[#FF8A00]"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>
      </section>

      {/* MEMBERS */}
      <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#151515]">
        {/* SECTION HEADER */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-5">
          <div>
            <h2 className="font-semibold">Registered Members</h2>

            <p className="mt-1 text-xs text-white/40">
              {totalMembers} matching accounts
            </p>
          </div>

          {isFetching && (
            <span className="text-xs text-[#FF8A00]">Updating...</span>
          )}
        </div>

        {/* LOADING */}
        {isLoading ? (
          <div className="p-12 text-center text-white/50">
            Loading members...
          </div>
        ) : isError ? (
          <div className="p-12 text-center text-red-400">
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
            {/* MOBILE MEMBER CARDS */}
            <div className="space-y-3 p-3 md:hidden">
              {members.map((member) => (
                <article
                  key={member._id}
                  className="rounded-xl border border-white/10 bg-[#151515] p-3"
                >
                  {/* MEMBER NAME */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="break-words text-sm font-semibold text-white">
                        {member.fullName}
                      </p>

                      <p className="mt-1 break-all text-[10px] text-white/35">
                        ID: {member._id}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-3 py-1.5 text-[10px] font-semibold capitalize ${
                        statusStyles[member.accountStatus] ||
                        "bg-white/10 text-white/60"
                      }`}
                    >
                      {member.accountStatus}
                    </span>
                  </div>

                  <div className="my-3 border-t border-white/5" />

                  {/* CONTACT */}
                  <div className="grid gap-3">
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase text-white/35">
                        Email
                      </p>

                      <p className="mt-1 break-all text-xs text-white/80">
                        {member.email || "--"}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] uppercase text-white/35">
                        Phone
                      </p>

                      <p className="mt-1 text-xs text-white/80">
                        {member.phone || "--"}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] uppercase text-white/35">
                        Registration
                      </p>

                      <p className="mt-1 text-xs text-white/80">
                        {formatDate(member.createdAt)}
                      </p>
                    </div>
                  </div>

                  {/* ACTIONS */}
                  <div className="mt-4 flex items-center gap-2 border-t border-white/5 pt-3">
                    <Link
                      to={`/admin/members/${member._id}`}
                      title="View member details"
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-cyan-500/10 px-3 py-2.5 text-xs font-semibold text-cyan-400 transition hover:bg-cyan-500 hover:text-black"
                    >
                      <FaEye />
                      View Details
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleDelete(member)}
                      disabled={deleting}
                      title="Delete member"
                      className="rounded-lg bg-white/5 p-2.5 text-white/50 transition hover:bg-red-500/10 hover:text-red-400 disabled:opacity-40"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* DESKTOP TABLE - ORIGINAL DESIGN */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[900px] text-left text-sm">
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
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                            statusStyles[member.accountStatus] ||
                            "bg-white/10 text-white/60"
                          }`}
                        >
                          {member.accountStatus}
                        </span>
                      </td>

                      <td className="px-5 py-5">
                        <div className="flex items-center gap-2">
                          <Link
                            to={`/admin/members/${member._id}`}
                            title="View member details"
                            className="rounded-lg bg-cyan-500/10 p-2.5 text-cyan-400 transition hover:bg-cyan-500 hover:text-black"
                          >
                            <FaEye />
                          </Link>

                          <button
                            type="button"
                            onClick={() => handleDelete(member)}
                            disabled={deleting}
                            title="Delete member"
                            className="rounded-lg bg-white/5 p-2.5 text-white/50 transition hover:bg-red-500/10 hover:text-red-400 disabled:opacity-40"
                          >
                            <FaTrash />
                          </button>
                        </div>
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
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-5 py-5">
            <p className="text-xs text-white/40">
              Page {page} of {totalPages}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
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
                type="button"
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
    </div>
  );
}
