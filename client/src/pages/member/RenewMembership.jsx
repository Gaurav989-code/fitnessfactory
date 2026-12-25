import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaCrown,
  FaCheckCircle,
  FaClock,
  FaCalendarAlt,
  FaArrowRight,
  FaDumbbell,
  FaSyncAlt,
} from "react-icons/fa";

import {
  useGetMyRenewalRequestsQuery,
  useCreateRenewalRequestMutation,
} from "../../features/admin/adminApi";

const plans = [
  {
    id: "1-month",
    name: "1 Month",
    days: 30,
    description: "A great way to get started.",
  },
  {
    id: "3-months",
    name: "3 Months",
    days: 90,
    description: "Build consistency and momentum.",
    popular: true,
  },
  {
    id: "6-months",
    name: "6 Months",
    days: 180,
    description: "Commit to long-term progress.",
  },
  {
    id: "12-months",
    name: "12 Months",
    days: 365,
    description: "Make fitness a lifestyle.",
  },
  {
    id: "custom",
    name: "Custom Plan",
    days: null,
    description: "Choose your preferred duration.",
  },
];

const formatDate = (date) => {
  if (!date) return "Not available";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Not available";

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getStatusStyle = (status) => {
  if (status === "approved") {
    return "bg-green-500/10 text-green-400 border-green-500/20";
  }

  if (status === "rejected") {
    return "bg-red-500/10 text-red-400 border-red-500/20";
  }

  return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
};

export default function RenewMembership() {
  const [selectedPlan, setSelectedPlan] = useState("3-months");
  const [customDays, setCustomDays] = useState(45);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    data: requestData,
    isLoading: requestsLoading,
    isError: requestsError,
    refetch,
  } = useGetMyRenewalRequestsQuery();

  const [createRenewalRequest, { isLoading: submitting }] =
    useCreateRenewalRequestMutation();

  const requests = Array.isArray(requestData?.requests)
    ? requestData.requests
    : Array.isArray(requestData)
      ? requestData
      : [];

  const pendingRequest = requests.find(
    (request) => request.status === "pending",
  );

  const selectedPlanData = plans.find((plan) => plan.id === selectedPlan);

  const durationDays =
    selectedPlan === "custom" ? Number(customDays) : selectedPlanData?.days;

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSuccessMessage("");
    setErrorMessage("");

    if (!selectedPlanData) {
      setErrorMessage("Please select a membership plan.");
      return;
    }

    if (
      selectedPlan === "custom" &&
      (!Number.isInteger(durationDays) ||
        durationDays < 1 ||
        durationDays > 3650)
    ) {
      setErrorMessage("Please enter a duration between 1 and 3650 days.");
      return;
    }

    if (pendingRequest) {
      setErrorMessage("You already have a pending renewal request.");
      return;
    }

    try {
      const result = await createRenewalRequest({
        plan: selectedPlan,
        durationDays,
      }).unwrap();

      setSuccessMessage(
        result?.message ||
          "Your renewal request has been submitted successfully.",
      );

      await refetch();
    } catch (error) {
      setErrorMessage(
        error?.data?.message ||
          "Unable to submit your renewal request. Please try again.",
      );
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#121212] p-7 sm:p-10"
      >
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-energy/10 blur-[90px]" />

        <div className="relative z-10 max-w-2xl">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-energy/20 bg-energy/10">
            <FaCrown className="text-2xl text-energy" />
          </div>

          <p className="text-xs font-bold uppercase tracking-[3px] text-energy">
            STAY STRONG. STAY CONSISTENT.
          </p>

          <h1 className="mt-3 font-heading text-4xl font-bold uppercase sm:text-5xl">
            Renew Your
            <span className="block text-energy">Membership</span>
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-7 text-white/50">
            Your fitness journey doesn't stop here. Choose your membership
            duration and continue building a stronger, healthier version of
            yourself.
          </p>
        </div>

        <FaDumbbell className="pointer-events-none absolute bottom-5 right-8 hidden text-[150px] text-white/[0.04] lg:block" />
      </motion.section>

      {/* Request Status */}
      {pendingRequest && (
        <div className="rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-5">
          <div className="flex items-start gap-4">
            <FaClock className="mt-1 text-xl text-yellow-400" />

            <div>
              <h3 className="font-bold text-yellow-400">
                Renewal Request Pending
              </h3>

              <p className="mt-2 text-sm leading-6 text-white/50">
                Your renewal request is waiting for admin approval. You cannot
                submit another request until this one is reviewed.
              </p>
            </div>
          </div>
        </div>
      )}

      {successMessage && (
        <div className="rounded-xl border border-green-500/20 bg-green-500/5 p-4 text-sm text-green-400">
          <FaCheckCircle className="mr-2 inline" />
          {successMessage}
        </div>
      )}

      {errorMessage && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400">
          {errorMessage}
        </div>
      )}

      {/* Membership Plans */}
      <section>
        <div className="mb-6">
          <p className="text-[10px] font-bold uppercase tracking-[3px] text-cyan">
            CHOOSE YOUR PLAN
          </p>

          <h2 className="mt-2 font-heading text-2xl font-bold uppercase sm:text-3xl">
            Select Membership Duration
          </h2>

          <p className="mt-2 text-sm text-white/40">
            Select a plan and send your renewal request to the gym admin.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {plans.map((plan, index) => {
              const selected = selectedPlan === plan.id;

              return (
                <motion.button
                  key={plan.id}
                  type="button"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.07 }}
                  onClick={() => {
                    setSelectedPlan(plan.id);
                    setErrorMessage("");
                  }}
                  className={`relative rounded-2xl border p-6 text-left transition duration-300 hover:-translate-y-1 ${
                    selected
                      ? "border-energy bg-energy/[0.07]"
                      : "border-white/10 bg-[#121212] hover:border-white/20"
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute right-4 top-4 rounded-full bg-energy px-3 py-1 text-[9px] font-extrabold uppercase tracking-wider text-black">
                      Popular
                    </span>
                  )}

                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.05]">
                      <FaCrown className="text-lg text-energy" />
                    </div>

                    {selected && (
                      <FaCheckCircle className="text-xl text-energy" />
                    )}
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-white">
                    {plan.name}
                  </h3>

                  <p className="mt-2 text-xs text-white/40">
                    {plan.description}
                  </p>

                  <p className="mt-5 font-heading text-3xl font-bold text-energy">
                    {plan.days ? plan.days : "Custom"}
                    <span className="ml-2 text-xs font-medium text-white/40">
                      {plan.days ? "DAYS" : "DURATION"}
                    </span>
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Custom Duration */}
          {selectedPlan === "custom" && (
            <div className="mt-5 rounded-2xl border border-energy/20 bg-[#121212] p-6">
              <label className="text-sm font-bold text-white">
                Custom Membership Duration
              </label>

              <p className="mt-1 text-xs text-white/40">
                Enter the number of days you want.
              </p>

              <input
                type="number"
                min="1"
                max="3650"
                value={customDays}
                onChange={(event) => setCustomDays(event.target.value)}
                className="mt-4 w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white outline-none transition focus:border-energy sm:max-w-xs"
                placeholder="Enter days"
              />
            </div>
          )}

          {/* Submit */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-white/10 bg-[#121212] p-6">
            <div>
              <p className="text-xs text-white/40">Selected Membership</p>

              <h3 className="mt-1 text-xl font-bold text-white">
                {selectedPlanData?.name}
              </h3>

              <p className="mt-1 text-xs text-white/40">
                Duration: {durationDays || 0} days
              </p>
            </div>

            <button
              type="submit"
              disabled={submitting || Boolean(pendingRequest)}
              className="inline-flex items-center gap-3 rounded-full bg-energy px-7 py-4 text-xs font-extrabold uppercase tracking-wider text-black transition hover:bg-energy-light disabled:cursor-not-allowed disabled:opacity-40"
            >
              {submitting ? (
                <>
                  <FaSyncAlt className="animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  Submit Renewal Request
                  <FaArrowRight />
                </>
              )}
            </button>
          </div>
        </form>
      </section>

      {/* Renewal History */}
      <section>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[3px] text-cyan">
              YOUR ACTIVITY
            </p>

            <h2 className="mt-2 font-heading text-2xl font-bold uppercase">
              Renewal History
            </h2>
          </div>

          <button
            type="button"
            onClick={refetch}
            className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-bold text-white/50 transition hover:border-energy hover:text-energy"
          >
            <FaSyncAlt />
            Refresh
          </button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#121212]">
          {requestsLoading ? (
            <p className="p-6 text-sm text-white/40">
              Loading renewal history...
            </p>
          ) : requestsError ? (
            <p className="p-6 text-sm text-red-400">
              Unable to load renewal history.
            </p>
          ) : requests.length === 0 ? (
            <div className="p-8 text-center">
              <FaCalendarAlt className="mx-auto text-3xl text-white/20" />

              <p className="mt-4 font-bold text-white">
                No Renewal Requests Yet
              </p>

              <p className="mt-2 text-xs text-white/40">
                Your submitted renewal requests will appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-white/5">
              {requests.map((request) => (
                <div
                  key={request._id}
                  className="flex flex-wrap items-center justify-between gap-4 p-5"
                >
                  <div>
                    <h3 className="font-bold text-white">
                      {getPlanName(request.plan)}
                    </h3>

                    <p className="mt-1 text-xs text-white/40">
                      {request.durationDays} days
                    </p>

                    <p className="mt-1 text-[10px] text-white/30">
                      Requested: {formatDate(request.createdAt)}
                    </p>

                    {request.adminNote && (
                      <p className="mt-2 text-xs text-white/50">
                        Admin note: {request.adminNote}
                      </p>
                    )}
                  </div>

                  <span
                    className={`rounded-full border px-4 py-2 text-[10px] font-bold uppercase ${getStatusStyle(
                      request.status,
                    )}`}
                  >
                    {request.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function getPlanName(plan) {
  const names = {
    "1-month": "1 Month Membership",
    "3-months": "3 Months Membership",
    "6-months": "6 Months Membership",
    "12-months": "12 Months Membership",
    custom: "Custom Membership",
  };

  return names[plan] || plan || "Membership";
}
