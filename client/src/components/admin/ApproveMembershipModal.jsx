import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaCalendarAlt, FaCheck, FaUser } from "react-icons/fa";

const plans = [
  { value: "1-month", label: "1 Month", days: 30 },
  { value: "3-months", label: "3 Months", days: 90 },
  { value: "6-months", label: "6 Months", days: 180 },
  { value: "12-months", label: "12 Months", days: 365 },
  { value: "custom", label: "Custom Duration", days: null },
];

export default function ApproveMembershipModal({
  member,
  onClose,
  onConfirm,
  isLoading = false,
}) {
  const [plan, setPlan] = useState("3-months");
  const [customDays, setCustomDays] = useState("30");

  if (!member) return null;

  const selectedPlan = plans.find((item) => item.value === plan);
  const durationDays =
    plan === "custom" ? Number(customDays) : selectedPlan.days;

  const validDuration =
    Number.isInteger(durationDays) && durationDays >= 1 && durationDays <= 3650;

  const handleSubmit = () => {
    if (!validDuration || isLoading) return;

    onConfirm({
      id: member._id,
      plan,
      ...(plan === "custom" ? { durationDays } : {}),
    });
  };
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="my-auto w-full max-w-lg rounded-3xl border border-white/10 bg-[#151515] p-6 shadow-2xl sm:p-8"
        >
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-black text-white">
                Approve Membership
              </h2>
              <p className="mt-1 text-sm text-white/40">
                Select a membership duration.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="rounded-xl bg-white/5 p-3 text-white/60 hover:bg-white/10 hover:text-white"
              aria-label="Close popup"
            >
              <FaTimes />
            </button>
          </div>

          <div className="mb-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 p-4">
            <div className="rounded-xl bg-[#FF8A00]/10 p-3 text-[#FF8A00]">
              <FaUser size={20} />
            </div>

            <div className="min-w-0">
              <p className="font-bold text-white">{member.fullName}</p>
              <p className="mt-1 text-sm text-white/40">{member.phone}</p>
            </div>
          </div>

          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-white/40">
            Select Membership Plan
          </p>

          <div className="grid grid-cols-2 gap-3">
            {plans.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setPlan(item.value)}
                disabled={isLoading}
                className={`rounded-xl border p-4 text-left transition ${
                  plan === item.value
                    ? "border-[#FF8A00] bg-[#FF8A00]/10"
                    : "border-white/10 bg-black/20 hover:border-white/30"
                } ${item.value === "custom" ? "col-span-2" : ""}`}
              >
                <p
                  className={`font-bold ${
                    plan === item.value ? "text-[#FF8A00]" : "text-white"
                  }`}
                >
                  {item.label}
                </p>

                {item.days && (
                  <p className="mt-1 text-xs text-white/40">{item.days} Days</p>
                )}
              </button>
            ))}
          </div>

          {plan === "custom" && (
            <div className="mt-5">
              <label className="mb-2 block text-sm text-white/60">
                Custom duration (days)
              </label>

              <input
                type="number"
                min="1"
                max="3650"
                value={customDays}
                onChange={(e) => setCustomDays(e.target.value)}
                disabled={isLoading}
                placeholder="Enter number of days"
                className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-[#FF8A00]"
              />

              {!validDuration && (
                <p className="mt-2 text-xs text-red-400">
                  Enter a duration between 1 and 3650 days.
                </p>
              )}
            </div>
          )}

          <div className="mt-6 rounded-2xl border border-[#FF8A00]/20 bg-[#FF8A00]/5 p-4">
            <div className="flex items-center gap-3">
              <FaCalendarAlt className="text-[#FF8A00]" />

              <div>
                <p className="text-xs text-white/40">
                  Selected membership duration
                </p>
                <p className="mt-1 text-xl font-black text-white">
                  {validDuration ? `${durationDays} Days` : "--"}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 rounded-xl border border-white/10 px-5 py-3 font-semibold text-white/60 hover:bg-white/5 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={!validDuration || isLoading}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#FF8A00] px-5 py-3 font-bold text-black transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FaCheck />
              {isLoading ? "Approving..." : "Confirm & Approve"}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
