import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  FaPlus,
  FaWeight,
  FaRulerVertical,
  FaPercent,
  FaEdit,
  FaTrash,
  FaTimes,
  FaCalendarAlt,
  FaSave,
  FaChartLine,
  FaCamera,
  FaExclamationTriangle,
  FaArrowRight,
} from "react-icons/fa";

import {
  useGetMyMeasurementsQuery,
  useAddMeasurementMutation,
  useUpdateMeasurementMutation,
  useDeleteMeasurementMutation,
} from "../../features/measurements/measurementApi";

import ProgressPhotoUploader from "../../components/member/ProgressPhotoUploader";

const initialForm = {
  measurementDate: new Date().toISOString().split("T")[0],
  weight: "",
  height: "",
  heartRate: "",
  bodyFat: "",
  bloodPressure: "",
  notes: "",
  bodyMeasurements: {
    neck: "",
    shoulder: "",
    chest: "",
    upperArm: "",
    forearm: "",
    waist: "",
    upperAbdomen: "",
    lowerAbdomen: "",
    hips: "",
    thigh: "",
    calf: "",
  },
};

const bodyFields = [
  { name: "neck", label: "Neck" },
  { name: "shoulder", label: "Shoulder" },
  { name: "chest", label: "Chest" },
  { name: "upperArm", label: "Upper Arm" },
  { name: "forearm", label: "Forearm" },
  { name: "waist", label: "Waist" },
  { name: "upperAbdomen", label: "Upper Abdomen" },
  { name: "lowerAbdomen", label: "Lower Abdomen" },
  { name: "hips", label: "Hips" },
  { name: "thigh", label: "Thigh" },
  { name: "calf", label: "Calf" },
];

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

const getMeasurements = (data) => {
  if (Array.isArray(data)) return data;
  return data?.measurements ?? data?.records ?? [];
};

const StatCard = ({ title, value, unit, icon: Icon, color }) => (
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    animate={{ opacity: 1, y: 0 }}
    className="rounded-2xl border border-white/10 bg-[#151515] p-5 transition hover:border-white/20"
  >
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-white/45">{title}</p>

        <h3 className="mt-3 text-2xl font-bold text-white">
          {value ?? "--"}

          {value != null && value !== "--" && (
            <span className="ml-1 text-sm font-normal text-white/40">
              {unit}
            </span>
          )}
        </h3>
      </div>

      <div className={`rounded-xl p-3 ${color}`}>
        <Icon size={20} />
      </div>
    </div>
  </motion.div>
);

const InputField = ({
  label,
  value,
  onChange,
  type = "number",
  placeholder = "Enter value",
  required = false,
  step = "any",
}) => (
  <div>
    <label className="mb-2 block text-sm text-white/60">
      {label} {required && <span className="text-[#FF8A00]">*</span>}
    </label>

    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      step={step}
      min={type === "number" ? "0" : undefined}
      className="w-full rounded-xl border border-white/10 bg-[#0B0B0B] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#FF8A00]"
    />
  </div>
);

export default function Measurements() {
  // Membership information
  const user = useSelector((state) => state.auth?.user);

  const membershipEndDate = user?.membershipEndDate
    ? new Date(user.membershipEndDate)
    : null;

  const hasValidEndDate =
    membershipEndDate && !Number.isNaN(membershipEndDate.getTime());

  const membershipActive =
    user?.membershipStatus === "active" &&
    hasValidEndDate &&
    membershipEndDate.getTime() > Date.now();

  const membershipExpired = !membershipActive;

  // Component state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [formError, setFormError] = useState("");
  const [photoMeasurementId, setPhotoMeasurementId] = useState(null);

  // Measurement queries
  const { data, isLoading, isError, refetch } = useGetMyMeasurementsQuery();

  const [addMeasurement, { isLoading: adding }] = useAddMeasurementMutation();

  const [updateMeasurement, { isLoading: updating }] =
    useUpdateMeasurementMutation();

  const [deleteMeasurement, { isLoading: deleting }] =
    useDeleteMeasurementMutation();

  const measurements = useMemo(
    () =>
      [...getMeasurements(data)].sort(
        (a, b) => new Date(b.measurementDate) - new Date(a.measurementDate),
      ),
    [data],
  );

  const latest = measurements[0];

  const latestWeight = latest?.weight?.value;
  const latestHeight = latest?.height?.value;
  const latestBMI = latest?.bmi;
  const latestBodyFat = latest?.bodyFat;

  // Close form modal
  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
    setForm(initialForm);
    setFormError("");
  };

  // Open add measurement modal
  const openAddModal = () => {
    if (membershipExpired) return;

    setEditingId(null);

    setForm({
      ...initialForm,
      measurementDate: new Date().toISOString().split("T")[0],
    });

    setFormError("");
    setModalOpen(true);
  };

  // Open edit measurement modal
  const openEditModal = (item) => {
    if (membershipExpired) return;

    const bp = item.bloodPressure;

    setEditingId(item._id);

    setForm({
      measurementDate: item.measurementDate
        ? new Date(item.measurementDate).toISOString().split("T")[0]
        : initialForm.measurementDate,

      weight: item.weight?.value ?? "",
      height: item.height?.value ?? "",
      heartRate: item.heartRate ?? "",
      bodyFat: item.bodyFat ?? "",

      // Convert database object into input string
      bloodPressure:
        bp && typeof bp === "object"
          ? `${bp.systolic ?? ""}/${bp.diastolic ?? ""}`
          : typeof bp === "string"
            ? bp
            : "",

      notes: item.notes ?? "",

      bodyMeasurements: Object.fromEntries(
        Object.keys(initialForm.bodyMeasurements).map((key) => [
          key,
          item.bodyMeasurements?.[key] ?? "",
        ]),
      ),
    });

    setFormError("");
    setModalOpen(true);
  };

  // Update normal fields
  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // Update body measurement fields
  const updateBodyField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      bodyMeasurements: {
        ...previous.bodyMeasurements,
        [field]: value,
      },
    }));
  };

  // Submit measurement
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    // Frontend membership protection
    if (membershipExpired) {
      setFormError("Your membership is inactive. Please renew it first.");
      return;
    }

    // Blood pressure validation
    let bloodPressure;

    const bpValue = String(form.bloodPressure ?? "").trim();

    if (bpValue) {
      const bp = bpValue.split("/").map((value) => value.trim());

      if (
        bp.length !== 2 ||
        !bp.every((value) => /^\d+$/.test(value)) ||
        Number(bp[0]) <= 0 ||
        Number(bp[1]) <= 0
      ) {
        setFormError("Enter blood pressure in format 120/80.");
        return;
      }

      bloodPressure = {
        systolic: Number(bp[0]),
        diastolic: Number(bp[1]),
      };
    }

    // Include only body measurements that have values
    const bodyMeasurements = Object.fromEntries(
      Object.entries(form.bodyMeasurements)
        .filter(([, value]) => value !== "" && value != null)
        .map(([key, value]) => [key, Number(value)]),
    );

    // Build payload
    const payload = {
      ...(form.measurementDate && {
        measurementDate: form.measurementDate,
      }),

      ...(form.weight !== "" && {
        weight: {
          value: Number(form.weight),
          unit: "kg",
        },
      }),

      ...(form.height !== "" && {
        height: {
          value: Number(form.height),
          unit: "cm",
        },
      }),

      ...(form.heartRate !== "" && {
        heartRate: Number(form.heartRate),
      }),

      ...(form.bodyFat !== "" && {
        bodyFat: Number(form.bodyFat),
      }),

      ...(bloodPressure && { bloodPressure }),

      measurementUnit: "cm",

      ...(Object.keys(bodyMeasurements).length > 0 && {
        bodyMeasurements,
      }),

      ...(form.notes.trim() && {
        notes: form.notes.trim(),
      }),
    };

    try {
      let response;

      if (editingId) {
        response = await updateMeasurement({
          id: editingId,
          ...payload,
        }).unwrap();

        console.log("Measurement updated successfully:", response);
      } else {
        response = await addMeasurement(payload).unwrap();

        console.log("Measurement added successfully:", response);
      }

      // Close modal and refresh history
      closeModal();
      await refetch();
    } catch (error) {
      console.error("Measurement save error:", error);

      setFormError(
        error?.data?.errors?.map((item) => item.message).join(", ") ||
          error?.data?.message ||
          error?.message ||
          "Unable to save measurement. Please try again.",
      );
    }
  };

  // Delete measurement
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this measurement record?",
    );

    if (!confirmed) return;

    try {
      await deleteMeasurement(id).unwrap();
    } catch (error) {
      alert(error?.data?.message || "Unable to delete measurement.");
    }
  };

  const saving = adding || updating;

  return (
    <div className="min-h-screen bg-[#080808] px-4 py-6 text-white sm:px-6 lg:px-10 lg:py-10">
      {/* Page heading */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-white/35">
            MEMBER PORTAL / FITNESS TRACKING
          </p>

          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            My Measurements<span className="text-[#FF8A00]">.</span>
          </h1>

          <p className="mt-2 text-sm text-white/45">
            Track your body measurements and monitor your fitness progress.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          disabled={membershipExpired}
          className="flex items-center gap-2 rounded-full bg-[#FF8A00] px-6 py-3 text-sm font-bold text-black transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#FF8A00]"
        >
          <FaPlus />
          Add Measurement
        </button>
      </div>

      {/* Membership restriction warning */}
      {membershipExpired && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 rounded-2xl border border-red-500/30 bg-red-500/5 p-5 sm:p-6"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                <FaExclamationTriangle />
              </div>

              <div>
                <h3 className="font-bold text-red-400">
                  Membership Expired or Inactive
                </h3>

                <p className="mt-1 text-sm leading-relaxed text-gray-400">
                  You can view your previous measurement records, but adding,
                  editing and uploading new progress photos is unavailable until
                  your membership renewal is approved.
                </p>

                {hasValidEndDate && (
                  <p className="mt-2 text-xs text-gray-500">
                    Membership ended: {formatDate(user.membershipEndDate)}
                  </p>
                )}
              </div>
            </div>

            <Link
              to="/member/renew-membership"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#FF8A00] px-5 py-3 text-sm font-bold text-black transition hover:bg-white"
            >
              Renew Membership <FaArrowRight />
            </Link>
          </div>
        </motion.div>
      )}

      {/* Statistics */}
      <section className="mb-8">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Latest Overview</h2>

          <span className="text-xs text-white/40">
            {latest ? formatDate(latest.measurementDate) : "No records yet"}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Current Weight"
            value={latestWeight}
            unit={latest?.weight?.unit || "kg"}
            icon={FaWeight}
            color="bg-orange-400/10 text-orange-400"
          />

          <StatCard
            title="Height"
            value={latestHeight}
            unit={latest?.height?.unit || "cm"}
            icon={FaRulerVertical}
            color="bg-cyan-400/10 text-cyan-400"
          />

          <StatCard
            title="BMI"
            value={latestBMI}
            unit=""
            icon={FaChartLine}
            color="bg-green-400/10 text-green-400"
          />

          <StatCard
            title="Body Fat"
            value={latestBodyFat}
            unit="%"
            icon={FaPercent}
            color="bg-purple-400/10 text-purple-400"
          />
        </div>
      </section>

      {/* Measurement History */}
      <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#151515]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-5 sm:px-6">
          <div>
            <h2 className="font-semibold">Measurement History</h2>

            <p className="mt-1 text-xs text-white/40">
              {measurements.length} recorded measurements
            </p>
          </div>

          <span className="rounded-full bg-[#FF8A00]/10 px-3 py-1.5 text-xs font-semibold text-[#FF8A00]">
            Progress Tracking
          </span>
        </div>

        {isLoading ? (
          <div className="p-12 text-center text-sm text-white/45">
            Loading your measurements...
          </div>
        ) : isError ? (
          <div className="p-12 text-center">
            <p className="text-sm text-red-400">
              Unable to load measurement history.
            </p>

            <button
              type="button"
              onClick={refetch}
              className="mt-4 text-sm text-[#FF8A00] hover:text-white"
            >
              Try again
            </button>
          </div>
        ) : measurements.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FF8A00]/10 text-[#FF8A00]">
              <FaWeight size={25} />
            </div>

            <h3 className="mt-5 text-lg font-semibold">
              No measurements recorded yet
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm text-white/40">
              Start tracking your fitness journey by adding your first body
              measurement.
            </p>

            {!membershipExpired && (
              <button
                type="button"
                onClick={openAddModal}
                className="mt-6 rounded-full bg-[#FF8A00] px-6 py-3 text-sm font-bold text-black transition hover:bg-white"
              >
                Add Your First Measurement
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="border-b border-white/10 bg-white/[0.03] text-xs uppercase text-white/40">
                <tr>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Weight</th>
                  <th className="px-5 py-4">Height</th>
                  <th className="px-5 py-4">BMI</th>
                  <th className="px-5 py-4">Body Fat</th>
                  <th className="px-5 py-4">Heart Rate</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>

              <tbody>
                {measurements.map((item) => (
                  <tr
                    key={item._id}
                    className="border-b border-white/5 transition hover:bg-white/[0.02]"
                  >
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-2 text-white/75">
                        <FaCalendarAlt className="text-[#FF8A00]" />
                        {formatDate(item.measurementDate)}
                      </div>
                    </td>

                    <td className="px-5 py-5 font-semibold">
                      {item.weight?.value ?? "--"}{" "}
                      <span className="text-xs text-white/40">
                        {item.weight?.unit}
                      </span>
                    </td>

                    <td className="px-5 py-5 text-white/70">
                      {item.height?.value ?? "--"} {item.height?.unit}
                    </td>

                    <td className="px-5 py-5 text-cyan-400">
                      {item.bmi ?? "--"}
                    </td>

                    <td className="px-5 py-5 text-white/70">
                      {item.bodyFat != null ? `${item.bodyFat}%` : "--"}
                    </td>

                    <td className="px-5 py-5 text-white/70">
                      {item.heartRate != null ? `${item.heartRate} bpm` : "--"}
                    </td>

                    <td className="px-5 py-5">
                      <div className="flex gap-2">
                        {/* Upload photos */}
                        <button
                          type="button"
                          onClick={() => setPhotoMeasurementId(item._id)}
                          disabled={membershipExpired}
                          title={
                            membershipExpired
                              ? "Renew membership to upload photos"
                              : "Add progress photos"
                          }
                          className="rounded-lg bg-[#FF8A00]/10 p-2.5 text-[#FF8A00] transition hover:bg-[#FF8A00] hover:text-black disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-[#FF8A00]/10 disabled:hover:text-[#FF8A00]"
                        >
                          <FaCamera />
                        </button>

                        {/* Edit measurement */}
                        <button
                          type="button"
                          onClick={() => openEditModal(item)}
                          disabled={membershipExpired}
                          title="Edit measurement"
                          className="rounded-lg bg-cyan-500/10 p-2.5 text-cyan-400 transition hover:bg-cyan-500 hover:text-black disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <FaEdit />
                        </button>

                        {/* Delete measurement */}
                        <button
                          type="button"
                          onClick={() => handleDelete(item._id)}
                          disabled={deleting}
                          title="Delete measurement"
                          className="rounded-lg bg-red-500/10 p-2.5 text-red-400 transition hover:bg-red-500 hover:text-white disabled:opacity-40"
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
        )}
      </section>

      {/* Progress Photo Uploader */}
      {photoMeasurementId && !membershipExpired && (
        <section className="mt-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">Upload Progress Photos</h2>

              <p className="mt-1 text-xs text-white/40">
                Photos will be attached to the selected measurement record.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setPhotoMeasurementId(null)}
              className="rounded-full border border-white/10 px-4 py-2 text-xs text-white/60 transition hover:bg-white/5 hover:text-white"
            >
              Close
            </button>
          </div>

          <ProgressPhotoUploader
            measurementId={photoMeasurementId}
            onUploaded={() => {
              refetch();
              setPhotoMeasurementId(null);
            }}
          />
        </section>
      )}

      {/* Add / Edit Modal */}
      {modalOpen && !membershipExpired && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-3 backdrop-blur-sm sm:p-6">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#121212] shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-5 sm:px-7">
              <div>
                <h2 className="text-xl font-bold">
                  {editingId ? "Edit Measurement" : "Add Measurement"}
                </h2>

                <p className="mt-1 text-xs text-white/40">
                  Enter your latest body measurements.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="rounded-lg bg-white/5 p-3 text-white/60 transition hover:bg-red-500/10 hover:text-red-400"
                aria-label="Close form"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="max-h-[70vh] space-y-8 overflow-y-auto p-5 sm:p-7">
                {/* Basic Details */}
                <section>
                  <h3 className="mb-4 font-semibold text-[#FF8A00]">
                    Basic Measurements
                  </h3>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <InputField
                      label="Measurement Date"
                      type="date"
                      value={form.measurementDate}
                      onChange={(e) =>
                        updateField("measurementDate", e.target.value)
                      }
                    />

                    <InputField
                      label="Weight (kg)"
                      value={form.weight}
                      onChange={(e) => updateField("weight", e.target.value)}
                      placeholder="e.g. 72.5"
                    />

                    <InputField
                      label="Height (cm)"
                      value={form.height}
                      onChange={(e) => updateField("height", e.target.value)}
                      placeholder="e.g. 175"
                    />

                    <InputField
                      label="Heart Rate (bpm)"
                      value={form.heartRate}
                      onChange={(e) => updateField("heartRate", e.target.value)}
                      placeholder="e.g. 72"
                    />

                    <InputField
                      label="Body Fat (%)"
                      value={form.bodyFat}
                      onChange={(e) => updateField("bodyFat", e.target.value)}
                      placeholder="e.g. 18.5"
                    />

                    <InputField
                      label="Blood Pressure"
                      type="text"
                      value={form.bloodPressure}
                      onChange={(e) =>
                        updateField("bloodPressure", e.target.value)
                      }
                      placeholder="e.g. 120/80"
                    />
                  </div>
                </section>

                {/* Body Measurements */}
                <section>
                  <h3 className="mb-2 font-semibold text-[#FF8A00]">
                    Body Measurements
                  </h3>

                  <p className="mb-4 text-xs text-white/40">
                    Enter measurements in centimetres. Leave fields blank if not
                    measured.
                  </p>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {bodyFields.map((field) => (
                      <InputField
                        key={field.name}
                        label={`${field.label} (cm)`}
                        value={form.bodyMeasurements[field.name]}
                        onChange={(e) =>
                          updateBodyField(field.name, e.target.value)
                        }
                        placeholder="cm"
                      />
                    ))}
                  </div>
                </section>

                {/* Additional Notes */}
                <section>
                  <h3 className="mb-4 font-semibold text-[#FF8A00]">
                    Additional Notes
                  </h3>

                  <textarea
                    value={form.notes}
                    onChange={(e) => updateField("notes", e.target.value)}
                    rows={4}
                    maxLength={1000}
                    placeholder="Add any additional notes..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#0B0B0B] p-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#FF8A00]"
                  />
                </section>

                {/* Form Error */}
                {formError && (
                  <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
                    {formError}
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="flex flex-wrap justify-end gap-3 border-t border-white/10 px-5 py-5 sm:px-7">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-full border border-white/10 px-6 py-3 text-sm text-white/60 transition hover:bg-white/5"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving || membershipExpired}
                  className="flex items-center gap-2 rounded-full bg-[#FF8A00] px-7 py-3 text-sm font-bold text-black transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <FaSave />

                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Measurement"
                      : "Save Measurement"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
