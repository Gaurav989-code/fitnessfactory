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

  const { data, isLoading, isError, refetch } = useGetRenewalRequestsQuery(
    undefined,
    {
      pollingInterval: 30000,
    },
  );

  const [approveRenewal] = useApproveRenewalRequestMutation();
  const [rejectRenewal] = useRejectRenewalRequestMutation();

  const requests = data?.requests || [];

  const filteredRequests = requests.filter(
    (request) => request.status === filter,
  );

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

      setNotes((prev) => ({ ...prev, [id]: "" }));
    } catch (error) {
      alert(error?.data?.message || "Something went wrong.");
    } finally {
      setProcessingId(null);
    }
  };

  const counts = {
    pending: requests.filter((r) => r.status === "pending").length,
    approved: requests.filter((r) => r.status === "approved").length,
    rejected: requests.filter((r) => r.status === "rejected").length,
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-white">
        <FaSyncAlt className="animate-spin text-2xl text-[#FF8A00]" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6 text-center text-white">
        Unable to load renewal requests.
        <button onClick={refetch} className="ml-3 text-[#00C8FF] underline">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] px-4 py-7 text-white sm:px-6 lg:px-10 lg:py-10">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-[#FF8A00]">
            Membership Management
          </p>
          <h1 className="text-3xl font-black md:text-4xl">
            Renewal <span className="text-[#FF8A00]">Requests</span>
          </h1>
          <p className="mt-2 text-sm text-gray-400">
            Manage member membership renewal applications.
          </p>
        </div>

        <button
          onClick={refetch}
          className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm hover:border-[#FF8A00]"
        >
          <FaSyncAlt /> Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            label: "Pending",
            value: counts.pending,
            icon: FaClock,
            color: "text-yellow-400",
          },
          {
            label: "Approved",
            value: counts.approved,
            icon: FaCheckCircle,
            color: "text-green-400",
          },
          {
            label: "Rejected",
            value: counts.rejected,
            icon: FaTimesCircle,
            color: "text-red-400",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-white/10 bg-[#151515] p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-400">{item.label}</p>
              <item.icon className={item.color} />
            </div>
            <p className="mt-3 text-3xl font-black">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {["pending", "approved", "rejected"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`rounded-full px-5 py-2.5 text-sm font-bold capitalize transition ${
              filter === status
                ? "bg-[#FF8A00] text-black"
                : "border border-white/10 bg-white/5 text-gray-400 hover:text-white"
            }`}
          >
            {status} ({counts[status]})
          </button>
        ))}
      </div>

      {/* Requests */}
      <div className="space-y-4">
        {filteredRequests.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 bg-[#151515] p-12 text-center">
            <FaCrown className="mx-auto mb-4 text-3xl text-gray-600" />
            <h3 className="font-bold">No {filter} requests</h3>
            <p className="mt-2 text-sm text-gray-500">
              Renewal requests will appear here.
            </p>
          </div>
        ) : (
          filteredRequests.map((request) => {
            const member = request.user;
            const isPending = request.status === "pending";

            return (
              <motion.div
                key={request._id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-white/10 bg-[#151515] p-5 md:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF8A00]/10 text-[#FF8A00]">
                        <FaUser />
                      </div>
                      <div>
                        <h3 className="font-bold">
                          {member?.fullName || "Unknown Member"}
                        </h3>
                        <p className="text-xs text-gray-500">
                          Requested {formatDate(request.createdAt)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-5 text-sm text-gray-400">
                      <span className="flex items-center gap-2">
                        <FaPhone className="text-[#00C8FF]" />
                        {member?.phone || "No phone"}
                      </span>
                      <span className="flex items-center gap-2">
                        <FaCalendarAlt className="text-[#00C8FF]" />
                        {request.durationDays} days
                      </span>
                    </div>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-bold capitalize ${
                      request.status === "pending"
                        ? "bg-yellow-500/10 text-yellow-400"
                        : request.status === "approved"
                          ? "bg-green-500/10 text-green-400"
                          : "bg-red-500/10 text-red-400"
                    }`}
                  >
                    {request.status}
                  </span>
                </div>

                <div className="mt-5 grid gap-3 rounded-xl border border-white/5 bg-black/30 p-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-gray-500">Selected Plan</p>
                    <p className="mt-1 font-bold text-[#FF8A00]">
                      {planLabel(request.plan)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Current Membership Expiry
                    </p>
                    <p className="mt-1 font-bold">
                      {formatDate(member?.membershipEndDate)}
                    </p>
                  </div>
                </div>

                {isPending ? (
                  <div className="mt-5 space-y-4">
                    <textarea
                      value={notes[request._id] || ""}
                      onChange={(e) =>
                        setNotes((prev) => ({
                          ...prev,
                          [request._id]: e.target.value,
                        }))
                      }
                      placeholder="Optional admin note..."
                      maxLength={500}
                      className="w-full resize-none rounded-xl border border-white/10 bg-black/30 p-4 text-sm outline-none focus:border-[#FF8A00]"
                      rows={2}
                    />

                    <div className="flex flex-wrap gap-3">
                      <button
                        disabled={processingId === request._id}
                        onClick={() => handleAction(request._id, "approve")}
                        className="flex items-center gap-2 rounded-xl bg-green-500 px-5 py-3 text-sm font-bold text-black transition hover:bg-green-400 disabled:opacity-50"
                      >
                        <FaCheckCircle />
                        {processingId === request._id
                          ? "Processing..."
                          : "Approve"}
                      </button>

                      <button
                        disabled={processingId === request._id}
                        onClick={() => handleAction(request._id, "reject")}
                        className="flex items-center gap-2 rounded-xl bg-red-500/10 px-5 py-3 text-sm font-bold text-red-400 transition hover:bg-red-500/20 disabled:opacity-50"
                      >
                        <FaTimesCircle /> Reject
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-5 border-t border-white/5 pt-4 text-sm text-gray-400">
                    <p>
                      Reviewed by: {request.reviewedBy?.fullName || "Admin"}
                    </p>
                    <p className="mt-1">
                      Reviewed on: {formatDate(request.reviewedAt)}
                    </p>
                    {request.adminNote && (
                      <p className="mt-2">Admin note: {request.adminNote}</p>
                    )}
                  </div>
                )}
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default RenewalRequests;
