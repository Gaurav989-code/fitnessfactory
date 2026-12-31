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
    <div className="min-h-screen min-w-0 space-y-6 overflow-x-hidden bg-[#080808] p-4 text-white sm:space-y-8 sm:p-6 lg:p-8">
      {/* HEADER */}
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <div className="shrink-0 rounded-xl bg-[#FF8A00]/10 p-3 text-[#FF8A00] sm:rounded-2xl sm:p-4">
            <FaArchive size={22} />
          </div>

          <div className="min-w-0">
            <h1 className="text-2xl font-black sm:text-4xl">
              Previous Members
            </h1>

            <p className="mt-1 text-xs leading-relaxed text-gray-400 sm:mt-2 sm:text-sm">
              Contact former gym members and reconnect with them.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={refetch}
          disabled={isFetching}
          className="flex shrink-0 items-center gap-2 rounded-xl border border-white/10 px-3 py-2.5 text-xs text-gray-300 transition hover:border-[#FF8A00] hover:text-[#FF8A00] disabled:opacity-50 sm:px-4 sm:py-3 sm:text-sm"
        >
          <FaSyncAlt className={isFetching ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* SUMMARY */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-[#151515] p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">Previous Members</p>

            <div className="rounded-xl bg-[#FF8A00]/10 p-3 text-[#FF8A00]">
              <FaUsers size={20} />
            </div>
          </div>

          <h2 className="mt-3 text-3xl font-black">{total}</h2>

          <p className="mt-1 text-xs text-gray-500">Archived member contacts</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#151515] p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">Contact Directory</p>

            <div className="rounded-xl bg-cyan-500/10 p-3 text-cyan-400">
              <FaPhone size={20} />
            </div>
          </div>

          <h2 className="mt-3 text-2xl font-black sm:text-3xl">Available</h2>

          <p className="mt-1 text-xs text-gray-500">
            Call former members directly
          </p>
        </div>
      </div>

      {/* SEARCH */}
      <div className="rounded-2xl border border-white/10 bg-[#151515] p-3 sm:p-5">
        <div className="relative min-w-0">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

          <input
            type="search"
            value={search}
            onChange={(event) => handleSearch(event.target.value)}
            placeholder="Search by member name or phone number..."
            className="w-full min-w-0 rounded-xl border border-white/10 bg-[#090909] py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#FF8A00] sm:py-4"
          />
        </div>
      </div>

      {/* MEMBER LIST */}
      <section className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#151515]">
        {/* SECTION HEADER */}
        <div className="border-b border-white/10 p-4 sm:p-5">
          <h2 className="text-base font-bold sm:text-lg">
            Archived Member Contacts
          </h2>

          <p className="mt-1 text-xs text-gray-500 sm:text-sm">
            {total} previous member{total === 1 ? "" : "s"} found
          </p>
        </div>

        {/* LOADING */}
        {isLoading ? (
          <div className="divide-y divide-white/5">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="flex animate-pulse items-center gap-4 px-5 py-5"
              >
                <div className="h-10 w-10 rounded-lg bg-white/10" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-40 rounded bg-white/10" />
                  <div className="h-2 w-24 rounded bg-white/5" />
                </div>
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="p-8 text-center">
            <p className="text-sm text-red-400">
              Unable to load previous members.
            </p>

            <button
              type="button"
              onClick={refetch}
              className="mt-4 rounded-full bg-[#FF8A00] px-5 py-2 text-sm font-bold text-black"
            >
              Try Again
            </button>
          </div>
        ) : members.length === 0 ? (
          <div className="p-10 text-center">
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
            {/* MEMBER LIST - RESPONSIVE TABLE */}
            <div className="w-full">
              {/* DESKTOP TABLE HEADER */}
              <div className="hidden border-b border-white/10 bg-white/[0.04] px-5 py-4 text-xs uppercase text-gray-500 sm:grid sm:grid-cols-[1.5fr_1fr_1fr_auto] sm:items-center sm:gap-4 lg:px-6">
                <span>Member</span>
                <span>Phone Number</span>
                <span>Archived Date</span>
                <span>Contact</span>
              </div>

              {/* MEMBER ROWS */}
              <div className="divide-y divide-white/5">
                {members.map((member, index) => (
                  <div
                    key={member._id}
                    className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-4 transition hover:bg-white/[0.02] sm:grid-cols-[1.5fr_1fr_1fr_auto] sm:gap-4 sm:px-5 sm:py-5 lg:px-6"
                  >
                    {/* MEMBER */}
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FF8A00]/10 text-[#FF8A00] sm:h-10 sm:w-10">
                        <FaUser size={14} />
                      </div>

                      <div className="min-w-0">
                        <p className="break-words text-sm font-semibold text-white">
                          {member.fullName}
                        </p>

                        <p className="mt-1 text-[10px] text-gray-500 sm:text-xs">
                          Previous Member
                        </p>
                      </div>
                    </div>

                    {/* PHONE */}
                    <div className="min-w-0 sm:block">
                      <p className="mb-1 text-[10px] uppercase text-gray-500 sm:hidden">
                        Phone Number
                      </p>

                      <p className="break-all text-xs text-gray-300 sm:text-sm">
                        {member.phone || "--"}
                      </p>
                    </div>

                    {/* ARCHIVED DATE */}
                    <div className="hidden min-w-0 sm:block">
                      <p className="text-sm text-gray-400">
                        {formatDate(member.createdAt)}
                      </p>
                    </div>

                    {/* CONTACT */}
                    <div className="col-span-2 flex items-center justify-between gap-3 border-t border-white/5 pt-3 sm:col-span-1 sm:justify-end sm:border-0 sm:pt-0">
                      <p className="text-xs text-gray-500 sm:hidden">
                        Archived: {formatDate(member.createdAt)}
                      </p>

                      <a
                        href={`tel:${member.phone}`}
                        className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-green-500/10 px-3 py-2 text-xs font-semibold text-green-400 transition hover:bg-green-500 hover:text-black sm:px-4 sm:py-2"
                      >
                        <FaPhone size={11} />
                        Call
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* PAGINATION */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 p-4 sm:gap-4 sm:p-5">
              <p className="text-xs text-gray-500">
                Page {page} of {Math.max(totalPages, 1)}
                {isFetching && " · Updating..."}
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                  disabled={page <= 1 || isFetching}
                  className="rounded-lg border border-white/10 p-3 text-gray-400 transition hover:border-[#FF8A00] disabled:opacity-30"
                  aria-label="Previous page"
                >
                  <FaChevronLeft size={12} />
                </button>

                <span className="rounded-lg bg-[#FF8A00] px-4 py-2.5 text-sm font-bold text-black">
                  {page}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setPage((current) =>
                      Math.min(Math.max(totalPages, 1), current + 1),
                    )
                  }
                  disabled={page >= totalPages || isFetching}
                  className="rounded-lg border border-white/10 p-3 text-gray-400 transition hover:border-[#FF8A00] disabled:opacity-30"
                  aria-label="Next page"
                >
                  <FaChevronRight size={12} />
                </button>
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
