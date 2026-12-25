import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaArchive,
  FaSearch,
  FaPhone,
  FaUser,
  FaSyncAlt,
  FaChevronLeft,
  FaChevronRight,
  FaUsers,
} from "react-icons/fa";

import { useGetPreviousMembersQuery } from "../../features/admin/adminApi";

const formatDate = (date) => {
  if (!date) return "--";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "--";

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export default function PreviousMembers() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const limit = 10;

  const { data, isLoading, isFetching, isError, refetch } =
    useGetPreviousMembersQuery({
      search,
      page,
      limit,
    });

  const members = data?.members || [];
  const pagination = data?.pagination || {};

  const total = pagination.total ?? members.length;
  const totalPages = pagination.totalPages ?? 1;

  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  return (
    <div className="min-h-screen space-y-8 bg-[#080808] p-4 text-white sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-[#FF8A00]/10 p-4 text-[#FF8A00]">
            <FaArchive size={25} />
          </div>

          <div>
            <h1 className="text-3xl font-black sm:text-4xl">
              Previous Members
            </h1>
            <p className="mt-2 text-sm text-gray-400">
              Contact former gym members and reconnect with them.
            </p>
          </div>
        </div>

        <button
          onClick={refetch}
          disabled={isFetching}
          className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-gray-300 transition hover:border-[#FF8A00] hover:text-[#FF8A00] disabled:opacity-50"
        >
          <FaSyncAlt className={isFetching ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-[#151515] p-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">Previous Members</p>
            <div className="rounded-xl bg-[#FF8A00]/10 p-3 text-[#FF8A00]">
              <FaUsers size={20} />
            </div>
          </div>

          <h2 className="mt-4 text-3xl font-black">{total}</h2>
          <p className="mt-1 text-xs text-gray-500">Archived member contacts</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#151515] p-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">Contact Directory</p>
            <div className="rounded-xl bg-cyan-500/10 p-3 text-cyan-400">
              <FaPhone size={20} />
            </div>
          </div>

          <h2 className="mt-4 text-3xl font-black">Available</h2>
          <p className="mt-1 text-xs text-gray-500">
            Call former members directly
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="rounded-2xl border border-white/10 bg-[#151515] p-5">
        <div className="relative">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

          <input
            type="search"
            value={search}
            onChange={(event) => handleSearch(event.target.value)}
            placeholder="Search by member name or phone number..."
            className="w-full rounded-xl border border-white/10 bg-[#090909] py-4 pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#FF8A00]"
          />
        </div>
      </div>

      {/* Member List */}
      <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#151515]">
        <div className="border-b border-white/10 p-5">
          <h2 className="text-lg font-bold">Archived Member Contacts</h2>
          <p className="mt-1 text-sm text-gray-500">
            {total} previous member{total === 1 ? "" : "s"} found
          </p>
        </div>

        {isLoading ? (
          <div className="p-12 text-center text-gray-400">
            Loading previous members...
          </div>
        ) : isError ? (
          <div className="p-10 text-center">
            <p className="text-red-400">Unable to load previous members.</p>

            <button
              onClick={refetch}
              className="mt-4 rounded-full bg-[#FF8A00] px-5 py-2 text-sm font-bold text-black"
            >
              Try Again
            </button>
          </div>
        ) : members.length === 0 ? (
          <div className="p-12 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/5 text-gray-500">
              <FaArchive size={25} />
            </div>

            <h3 className="font-bold text-white">No previous members found</h3>

            <p className="mt-2 text-sm text-gray-500">
              {search
                ? "Try searching with another name or phone number."
                : "Deleted members will appear here with their retained contact information."}
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">
                <thead className="bg-white/[0.04] text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-6 py-4">Member</th>
                    <th className="px-6 py-4">Phone Number</th>
                    <th className="px-6 py-4">Archived Date</th>
                    <th className="px-6 py-4">Contact</th>
                  </tr>
                </thead>

                <tbody>
                  {members.map((member, index) => (
                    <motion.tr
                      key={member._id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.04 }}
                      className="border-t border-white/5 transition hover:bg-white/[0.02]"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF8A00]/10 text-[#FF8A00]">
                            <FaUser />
                          </div>

                          <div>
                            <p className="font-semibold text-white">
                              {member.fullName}
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                              Previous Member
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-5 text-sm text-gray-300">
                        {member.phone}
                      </td>

                      <td className="px-6 py-5 text-sm text-gray-400">
                        {formatDate(member.createdAt)}
                      </td>

                      <td className="px-6 py-5">
                        <a
                          href={`tel:${member.phone}`}
                          className="inline-flex items-center gap-2 rounded-lg bg-green-500/10 px-4 py-2 text-sm font-semibold text-green-400 transition hover:bg-green-500 hover:text-black"
                        >
                          <FaPhone size={12} />
                          Call
                        </a>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 p-5">
              <p className="text-sm text-gray-500">
                Page {page} of {Math.max(totalPages, 1)}
                {isFetching && " · Updating..."}
              </p>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                  disabled={page <= 1 || isFetching}
                  className="rounded-lg border border-white/10 p-3 text-gray-400 hover:border-[#FF8A00] disabled:opacity-30"
                  aria-label="Previous page"
                >
                  <FaChevronLeft />
                </button>

                <span className="rounded-lg bg-[#FF8A00] px-5 py-2.5 font-bold text-black">
                  {page}
                </span>

                <button
                  onClick={() =>
                    setPage((current) =>
                      Math.min(Math.max(totalPages, 1), current + 1),
                    )
                  }
                  disabled={page >= totalPages || isFetching}
                  className="rounded-lg border border-white/10 p-3 text-gray-400 hover:border-[#FF8A00] disabled:opacity-30"
                  aria-label="Next page"
                >
                  <FaChevronRight />
                </button>
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
