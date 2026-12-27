import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
  FaSyncAlt,
  FaUser,
  FaPhone,
  FaCalendarAlt,
  FaCrown,
  FaInbox,
  FaArrowRight,
} from "react-icons/fa";

import {
  useGetRenewalRequestsQuery,
  useApproveRenewalRequestMutation,
  useRejectRenewalRequestMutation,
} from "../../features/admin/adminApi";

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const planLabel = (plan) => {
  const labels = {
    "1-month": "1 Month",
    "3-months": "3 Months",
    "6-months": "6 Months",
    "12-months": "12 Months",
    custom: "Custom Plan",
  };

  return labels[plan] || plan;
};

const RenewalRequests = () => {
  const [filter, setFilter] = useState("pending");
  const [notes, setNotes] = useState({});
  const [processingId, setProcessingId] = useState(null);

  const { data, isLoading, isFetching, isError, refetch } =
    useGetRenewalRequestsQuery(undefined, {
      pollingInterval: 30000,
      refetchOnMountOrArgChange: true,
    });

  const [approveRenewal] = useApproveRenewalRequestMutation();
  const [rejectRenewal] = useRejectRenewalRequestMutation();

  const requests = data?.requests || [];

  const counts = {
    pending: requests.filter((r) => r.status === "pending").length,
    approved: requests.filter((r) => r.status === "approved").length,
    rejected: requests.filter((r) => r.status === "rejected").length,
  };

  const filteredRequests = requests.filter(
    (request) => request.status === filter,
  );

  const handleRefresh = async () => {
    try {
      await refetch().unwrap();
    } catch (error) {
      console.error("Unable to refresh renewal requests:", error);
    }
  };

  const handleAction = async (id, action) => {
    const confirmed = window.confirm(
      action === "approve"
        ? "Approve this membership renewal?"
        : "Reject this membership renewal?",
    );

    if (!confirmed) return;

    setProcessingId(id);

    try {
      const payload = {
        id,
        adminNote: notes[id] || "",
      };

      if (action === "approve") {
        await approveRenewal(payload).unwrap();
      } else {
        await rejectRenewal(payload).unwrap();
      }

      setNotes((prev) => ({
        ...prev,
        [id]: "",
      }));

      // Refresh the request list after successful action.
      await refetch();
    } catch (error) {
      alert(error?.data?.message || "Something went wrong.");
    } finally {
      setProcessingId(null);
    }
  };

  const stats = [
    {
      label: "Pending Requests",
      value: counts.pending,
      icon: FaClock,
      color: "text-amber-400",
      bg: "bg-amber-400/10",
      border: "border-amber-400/15",
    },
    {
      label: "Approved Requests",
      value: counts.approved,
      icon: FaCheckCircle,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
      border: "border-emerald-400/15",
    },
    {
      label: "Rejected Requests",
      value: counts.rejected,
      icon: FaTimesCircle,
      color: "text-red-400",
      bg: "bg-red-400/10",
      border: "border-red-400/15",
    },
  ];

  if (isLoading) {
    return (
      <div className="flex min-h-[55vh] flex-col items-center justify-center gap-4 bg-[#080808] text-white">
        <FaSyncAlt className="animate-spin text-3xl text-[#FF8A00]" />
        <p className="text-sm text-gray-400">Loading renewal requests...</p>
      </div>
    );
  }

  if (isError && !data) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center bg-[#080808] px-4">
        <div className="w-full max-w-md rounded-2xl border border-red-500/20 bg-[#151515] p-8 text-center text-white">
          <FaTimesCircle className="mx-auto mb-4 text-3xl text-red-400" />

          <h2 className="text-lg font-bold">Unable to load requests</h2>

          <p className="mt-2 text-sm text-gray-400">
            Something went wrong while fetching renewal requests.
          </p>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={isFetching}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#FF8A00] px-5 py-3 font-bold text-black transition hover:bg-[#ffa733] disabled:opacity-50"
          >
            <FaSyncAlt className={isFetching ? "animate-spin" : ""} />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] px-4 py-6 text-white sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-[1600px] space-y-7">
        {/* HEADER */}
        <div className="flex flex-col justify-between gap-5 border-b border-white/[0.07] pb-6 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF8A00]" />
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#FF8A00]">
                Membership Management
              </p>
            </div>

            <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
              Renewal <span className="text-[#FF8A00]">Requests</span>
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Review and manage your members' renewal applications.
            </p>
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={isFetching}
            className="inline-flex w-fit items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-[#151515] px-5 py-3 text-sm font-semibold text-white transition hover:border-[#FF8A00]/50 hover:bg-[#1c1c1c] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <FaSyncAlt
              className={`text-[#FF8A00] ${isFetching ? "animate-spin" : ""}`}
            />
            {isFetching ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {/* STATISTICS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="rounded-2xl border border-white/[0.07] bg-[#111111] p-5 transition hover:border-white/15"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-400">
                  {item.label}
                </p>

                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.bg}`}
                >
                  <item.icon className={`${item.color} text-base`} />
                </div>
              </div>

              <div className="mt-4 flex items-end justify-between">
                <h2 className="text-3xl font-black tracking-tight">
                  {item.value}
                </h2>

                <span className={`text-xs font-semibold ${item.color}`}>
                  Total
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FILTER TABS */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {["pending", "approved", "rejected"].map((status) => {
              const active = filter === status;

              return (
                <button
                  type="button"
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold capitalize transition ${
                    active
                      ? "border-[#FF8A00] bg-[#FF8A00] text-black shadow-[0_4px_20px_rgba(255,138,0,0.12)]"
                      : "border-white/[0.07] bg-[#111111] text-gray-400 hover:border-white/20 hover:text-white"
                  }`}
                >
                  {status}

                  <span
                    className={`rounded-md px-1.5 py-0.5 text-xs ${
                      active
                        ? "bg-black/10 text-black"
                        : "bg-white/5 text-gray-400"
                    }`}
                  >
                    {counts[status]}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-xs text-gray-500">
            Showing {filteredRequests.length} {filter}{" "}
            {filteredRequests.length === 1 ? "request" : "requests"}
          </p>
        </div>

        {/* REQUEST LIST */}
        <div className="space-y-4">
          {filteredRequests.length === 0 ? (
            <div className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#111111] px-5 py-12 text-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/[0.06] bg-white/[0.03]">
                <FaInbox className="text-2xl text-gray-500" />
              </div>

              <h3 className="text-lg font-bold text-white">
                No {filter} requests
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                {filter === "pending"
                  ? "You're all caught up! New membership renewal applications will appear here."
                  : `There are currently no ${filter} renewal applications.`}
              </p>

              <button
                type="button"
                onClick={handleRefresh}
                disabled={isFetching}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#FF8A00] transition hover:text-[#ffa733] disabled:opacity-50"
              >
                <FaSyncAlt className={isFetching ? "animate-spin" : ""} />
                Check for new requests
              </button>
            </div>
          ) : (
            filteredRequests.map((request, index) => {
              const member = request.user;
              const isPending = request.status === "pending";
              const isProcessing = processingId === request._id;

              return (
                <motion.div
                  key={request._id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111111] transition hover:border-white/15"
                >
                  {/* MEMBER HEADER */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.06] p-5">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#FF8A00]/20 bg-[#FF8A00]/10 text-[#FF8A00]">
                        <FaUser />
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate font-bold text-white">
                          {member?.fullName || "Unknown Member"}
                        </h3>

                        <p className="mt-1 text-xs text-gray-500">
                          Requested on {formatDate(request.createdAt)}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold capitalize ${
                        request.status === "pending"
                          ? "border-amber-400/20 bg-amber-400/10 text-amber-400"
                          : request.status === "approved"
                            ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-400"
                            : "border-red-400/20 bg-red-400/10 text-red-400"
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      {request.status}
                    </span>
                  </div>

                  {/* MEMBER DETAILS */}
                  <div className="grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <p className="mb-2 text-xs text-gray-500">Phone Number</p>

                      <p className="flex items-center gap-2 text-sm font-semibold text-gray-200">
                        <FaPhone className="text-[#00C8FF]" />
                        {member?.phone || "No phone"}
                      </p>
                    </div>

                    <div>
                      <p className="mb-2 text-xs text-gray-500">
                        Requested Duration
                      </p>

                      <p className="flex items-center gap-2 text-sm font-semibold text-gray-200">
                        <FaCalendarAlt className="text-[#00C8FF]" />
                        {request.durationDays} days
                      </p>
                    </div>

                    <div>
                      <p className="mb-2 text-xs text-gray-500">
                        Selected Plan
                      </p>

                      <p className="flex items-center gap-2 text-sm font-semibold text-[#FF8A00]">
                        <FaCrown />
                        {planLabel(request.plan)}
                      </p>
                    </div>

                    <div>
                      <p className="mb-2 text-xs text-gray-500">
                        Current Membership Expiry
                      </p>

                      <p className="text-sm font-semibold text-gray-200">
                        {formatDate(member?.membershipEndDate)}
                      </p>
                    </div>
                  </div>

                  {/* ACTIONS */}
                  {isPending ? (
                    <div className="border-t border-white/[0.06] bg-black/20 p-5">
                      <label
                        htmlFor={`admin-note-${request._id}`}
                        className="mb-2 block text-xs font-semibold text-gray-400"
                      >
                        Admin Note
                        <span className="ml-1 font-normal text-gray-600">
                          (Optional)
                        </span>
                      </label>

                      <textarea
                        id={`admin-note-${request._id}`}
                        value={notes[request._id] || ""}
                        onChange={(e) =>
                          setNotes((prev) => ({
                            ...prev,
                            [request._id]: e.target.value,
                          }))
                        }
                        placeholder="Write an optional note for this member..."
                        maxLength={500}
                        rows={2}
                        disabled={isProcessing}
                        className="w-full resize-none rounded-xl border border-white/10 bg-[#0a0a0a] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#FF8A00]/60 disabled:opacity-50"
                      />

                      <div className="mt-4 flex flex-wrap gap-3">
                        <button
                          type="button"
                          disabled={isProcessing}
                          onClick={() => handleAction(request._id, "approve")}
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-black transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {isProcessing ? (
                            <FaSyncAlt className="animate-spin" />
                          ) : (
                            <FaCheckCircle />
                          )}

                          {isProcessing ? "Processing..." : "Approve Request"}
                        </button>

                        <button
                          type="button"
                          disabled={isProcessing}
                          onClick={() => handleAction(request._id, "reject")}
                          className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-5 py-3 text-sm font-bold text-red-400 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <FaTimesCircle />
                          Reject Request
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] bg-black/20 px-5 py-4 text-xs text-gray-500">
                      <div>
                        <p>
                          Reviewed by:{" "}
                          <span className="font-semibold text-gray-300">
                            {request.reviewedBy?.fullName || "Admin"}
                          </span>
                        </p>

                        <p className="mt-1">
                          Reviewed on: {formatDate(request.reviewedAt)}
                        </p>
                      </div>

                      {request.adminNote && (
                        <div className="max-w-md rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2">
                          <p className="text-gray-400">
                            Admin note: {request.adminNote}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              );
            })
          )}
        </div>

        {/* FOOTER */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-5">
          <p className="text-xs text-gray-600">
            Fitness Factory Gym · Membership Management
          </p>

          <button
            type="button"
            onClick={() => setFilter("pending")}
            className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 transition hover:text-[#FF8A00]"
          >
            View pending requests
            <FaArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RenewalRequests;
