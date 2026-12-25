import { useState } from "react";
import { motion } from "framer-motion";
import { FaClipboardCheck, FaArrowRight, FaCheckCircle } from "react-icons/fa";

import {
  useGetMyFitnessProfileQuery,
  useSubmitFitnessProfileMutation,
} from "../../features/fitness/fitnessApi";

const initialForm = {
  birthDate: "",
  weight: "",
  height: "",
  waist: "",
  fitnessGoal: "",
  fitnessLevel: "",
  dietDescription: "",
  exerciseRoutine: "",
  medications: "",

  parQ: {
    heartCondition: "",
    chestPainDuringActivity: null,
    chestPainAtRest: null,
    dizzinessOrLossOfConsciousness: null,
    boneOrJointProblem: null,
    bloodPressureMedication: null,
    otherReasonToAvoidActivity: "",
  },

  additionalInformation: {
    smoking: null,
    alcohol: null,
    medicineDetails: "",
    recentSurgery: "",
    existingInjuries: "",
  },

  consentGiven: false,
};

const parQuestions = [
  {
    name: "heartCondition",
    label: "Has a doctor ever told you that you have a heart condition?",
    type: "text",
  },
  {
    name: "chestPainDuringActivity",
    label: "Do you experience chest pain during physical activity?",
    type: "boolean",
  },
  {
    name: "chestPainAtRest",
    label: "Have you experienced chest pain while resting?",
    type: "boolean",
  },
  {
    name: "dizzinessOrLossOfConsciousness",
    label: "Have you experienced dizziness or loss of consciousness?",
    type: "boolean",
  },
  {
    name: "boneOrJointProblem",
    label:
      "Do you have a bone or joint problem that physical activity could worsen?",
    type: "boolean",
  },
  {
    name: "bloodPressureMedication",
    label:
      "Are you currently taking medication for blood pressure or a heart condition?",
    type: "boolean",
  },
  {
    name: "otherReasonToAvoidActivity",
    label:
      "Is there any other health reason why you should avoid physical activity?",
    type: "text",
  },
];

const goals = [
  "Weight Loss",
  "Muscle Building",
  "Strength",
  "General Fitness",
  "Endurance",
  "Other",
];

const levels = ["Beginner", "Intermediate", "Advanced"];

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-energy focus:ring-2 focus:ring-energy/10";

const labelClass =
  "mb-2 block text-xs font-semibold uppercase tracking-wider text-white/60";

function Section({ number, title, description, children }) {
  return (
    <section className="rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-7">
      <div className="mb-6 flex items-start gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-energy/10 font-bold text-energy">
          {number}
        </div>

        <div>
          <h3 className="font-heading text-xl font-bold uppercase text-white">
            {title}
          </h3>
          <p className="mt-1 text-xs leading-5 text-white/40">{description}</p>
        </div>
      </div>

      {children}
    </section>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      {children}
    </div>
  );
}

function OptionalLabel({ children }) {
  return (
    <>
      {children}{" "}
      <span className="text-white/30 normal-case tracking-normal">
        (Optional)
      </span>
    </>
  );
}

export default function FitnessForm() {
  const {
    data,
    isLoading: isFetching,
    isError: fetchError,
    refetch,
  } = useGetMyFitnessProfileQuery();

  const [submitFitnessProfile, { isLoading: isSubmitting }] =
    useSubmitFitnessProfileMutation();

  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const profile = data?.profile || null;
  const alreadySubmitted = data?.exists === true || Boolean(profile);

  const updateField = (name, value) => {
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess(false);
  };

  const updateNestedField = (section, name, value) => {
    setForm((previous) => ({
      ...previous,
      [section]: {
        ...previous[section],
        [name]: value,
      },
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    // Consent is the only required field.
    if (!form.consentGiven) {
      setError("Please provide consent before submitting the form.");
      return;
    }

    // Validate numeric fields only when the member enters them.
    const numericFields = [
      { name: "Weight", value: form.weight, max: 500 },
      { name: "Height", value: form.height, max: 300 },
      { name: "Waist", value: form.waist, max: 300 },
    ];

    for (const field of numericFields) {
      if (field.value !== "") {
        const value = Number(field.value);

        if (!Number.isFinite(value) || value <= 0 || value > field.max) {
          setError(`Please enter a valid ${field.name.toLowerCase()} value.`);
          return;
        }
      }
    }

    const payload = {
      ...(form.birthDate && { birthDate: form.birthDate }),

      ...(form.weight !== "" && {
        weight: Number(form.weight),
      }),

      ...(form.height !== "" && {
        height: Number(form.height),
      }),

      ...(form.waist !== "" && {
        waist: Number(form.waist),
      }),

      ...(form.fitnessGoal && {
        fitnessGoal: form.fitnessGoal,
      }),

      ...(form.fitnessLevel && {
        fitnessLevel: form.fitnessLevel,
      }),

      dietDescription: form.dietDescription,
      exerciseRoutine: form.exerciseRoutine,
      medications: form.medications,

      parQ: form.parQ,

      additionalInformation: form.additionalInformation,

      consentGiven: true,
    };

    try {
      await submitFitnessProfile(payload).unwrap();

      setSuccess(true);
      await refetch();
    } catch (err) {
      console.error("Fitness profile submission error:", err);

      const validationErrors = err?.data?.errors;

      setError(
        Array.isArray(validationErrors)
          ? validationErrors.map((item) => item.message).join(", ")
          : err?.data?.message ||
              "Unable to submit your fitness form. Please try again.",
      );
    }
  };

  if (isFetching) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-energy border-t-transparent" />
      </div>
    );
  }

  if (fetchError) {
    return (
      <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6">
        <p className="text-sm text-red-300">
          Unable to load your fitness profile.
        </p>

        <button
          type="button"
          onClick={refetch}
          className="mt-4 rounded-lg bg-energy px-5 py-2 text-sm font-bold text-black"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Display the submitted profile.
  if (alreadySubmitted) {
    return (
      <div className="space-y-6">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[3px] text-cyan">
            YOUR FITNESS PROFILE
          </p>

          <h2 className="mt-2 font-heading text-3xl font-bold uppercase">
            Fitness Form
          </h2>
        </div>

        <div className="rounded-2xl border border-cyan/20 bg-cyan/[0.05] p-6">
          <div className="flex items-center gap-3">
            <FaCheckCircle className="text-2xl text-cyan" />

            <div>
              <h3 className="font-bold text-white">Fitness Form Submitted</h3>

              <p className="mt-1 text-xs text-white/50">
                Your fitness profile has been saved.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {[
            [
              "Date of Birth",
              profile?.birthDate
                ? new Date(profile.birthDate).toLocaleDateString()
                : "—",
            ],
            ["Weight", profile?.weight != null ? `${profile.weight} kg` : "—"],
            ["Height", profile?.height != null ? `${profile.height} cm` : "—"],
            ["Waist", profile?.waist != null ? `${profile.waist} cm` : "—"],
            ["Fitness Goal", profile?.fitnessGoal || "—"],
            ["Fitness Level", profile?.fitnessLevel || "—"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-xl border border-white/10 bg-[#121212] p-5"
            >
              <p className="text-xs text-white/40">{label}</p>
              <p className="mt-2 font-bold text-white">{value}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      {/* Page heading */}
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[3px] text-cyan">
          YOUR FITNESS JOURNEY STARTS HERE
        </p>

        <h2 className="mt-2 font-heading text-3xl font-bold uppercase sm:text-4xl">
          Fitness <span className="text-energy">Assessment</span>
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-white/45">
          Complete your fitness profile by providing the information you are
          comfortable sharing. All personal, physical and health details are
          optional.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Details */}
        <Section
          number="01"
          title="Personal & Physical Details"
          description="Your basic details and current physical measurements. All fields are optional."
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={<OptionalLabel>Date of Birth</OptionalLabel>}>
              <input
                type="date"
                value={form.birthDate}
                onChange={(e) => updateField("birthDate", e.target.value)}
                max={new Date().toISOString().split("T")[0]}
                className={inputClass}
              />
            </Field>

            <Field label={<OptionalLabel>Current Weight (kg)</OptionalLabel>}>
              <input
                type="number"
                min="0.1"
                max="500"
                step="0.1"
                value={form.weight}
                onChange={(e) => updateField("weight", e.target.value)}
                placeholder="e.g. 75"
                className={inputClass}
              />
            </Field>

            <Field label={<OptionalLabel>Height (cm)</OptionalLabel>}>
              <input
                type="number"
                min="0.1"
                max="300"
                step="0.1"
                value={form.height}
                onChange={(e) => updateField("height", e.target.value)}
                placeholder="e.g. 175"
                className={inputClass}
              />
            </Field>

            <Field
              label={<OptionalLabel>Waist Measurement (cm)</OptionalLabel>}
            >
              <input
                type="number"
                min="0.1"
                max="300"
                step="0.1"
                value={form.waist}
                onChange={(e) => updateField("waist", e.target.value)}
                placeholder="e.g. 85"
                className={inputClass}
              />
            </Field>
          </div>
        </Section>

        {/* Fitness Goals */}
        <Section
          number="02"
          title="Fitness Goals"
          description="Choose your primary goal and current fitness experience, if you wish."
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={<OptionalLabel>Primary Fitness Goal</OptionalLabel>}>
              <select
                value={form.fitnessGoal}
                onChange={(e) => updateField("fitnessGoal", e.target.value)}
                className={inputClass}
              >
                <option value="" className="bg-[#121212]">
                  Select your goal
                </option>

                {goals.map((goal) => (
                  <option key={goal} value={goal} className="bg-[#121212]">
                    {goal}
                  </option>
                ))}
              </select>
            </Field>

            <Field label={<OptionalLabel>Current Fitness Level</OptionalLabel>}>
              <select
                value={form.fitnessLevel}
                onChange={(e) => updateField("fitnessLevel", e.target.value)}
                className={inputClass}
              >
                <option value="" className="bg-[#121212]">
                  Select your level
                </option>

                {levels.map((level) => (
                  <option key={level} value={level} className="bg-[#121212]">
                    {level}
                  </option>
                ))}
              </select>
            </Field>
          </div>
        </Section>

        {/* Diet and Routine */}
        <Section
          number="03"
          title="Diet & Exercise Routine"
          description="Tell us about your current eating habits and physical activity, if you want to."
        >
          <div className="space-y-5">
            <Field
              label={<OptionalLabel>Describe Your Current Diet</OptionalLabel>}
            >
              <textarea
                rows={4}
                value={form.dietDescription}
                onChange={(e) => updateField("dietDescription", e.target.value)}
                placeholder="Describe your typical daily meals and eating habits..."
                className={inputClass}
              />
            </Field>

            <Field
              label={<OptionalLabel>Current Exercise Routine</OptionalLabel>}
            >
              <textarea
                rows={4}
                value={form.exerciseRoutine}
                onChange={(e) => updateField("exerciseRoutine", e.target.value)}
                placeholder="Describe your current workouts, activities and frequency..."
                className={inputClass}
              />
            </Field>

            <Field
              label={
                <OptionalLabel>Are You Taking Any Medications?</OptionalLabel>
              }
            >
              <textarea
                rows={3}
                value={form.medications}
                onChange={(e) => updateField("medications", e.target.value)}
                placeholder="Mention medication details, if applicable..."
                className={inputClass}
              />
            </Field>
          </div>
        </Section>

        {/* PAR-Q */}
        <Section
          number="04"
          title="Health Questionnaire (PAR-Q)"
          description="These optional questions help identify health considerations before exercise. You may leave unanswered questions unspecified."
        >
          <div className="space-y-5">
            {parQuestions.map((question, index) => (
              <div
                key={question.name}
                className="border-b border-white/10 pb-5 last:border-0 last:pb-0"
              >
                <p className="mb-3 text-sm leading-6 text-white/75">
                  {index + 1}. {question.label}
                </p>

                {question.type === "boolean" ? (
                  <div className="flex flex-wrap gap-3">
                    {[
                      { label: "Yes", value: true },
                      { label: "No", value: false },
                    ].map((option) => (
                      <label
                        key={option.label}
                        className={`flex cursor-pointer items-center gap-2 rounded-lg border px-5 py-2.5 text-xs transition ${
                          form.parQ[question.name] === option.value
                            ? "border-energy bg-energy/10 text-energy"
                            : "border-white/10 text-white/50 hover:border-white/30"
                        }`}
                      >
                        <input
                          type="radio"
                          name={question.name}
                          checked={form.parQ[question.name] === option.value}
                          onChange={() =>
                            updateNestedField(
                              "parQ",
                              question.name,
                              option.value,
                            )
                          }
                          className="accent-energy"
                        />
                        {option.label}
                      </label>
                    ))}

                    <button
                      type="button"
                      onClick={() =>
                        updateNestedField("parQ", question.name, null)
                      }
                      className="rounded-lg border border-white/10 px-4 py-2.5 text-xs text-white/40 hover:border-white/30"
                    >
                      Not specified
                    </button>
                  </div>
                ) : (
                  <textarea
                    rows={2}
                    value={form.parQ[question.name]}
                    onChange={(e) =>
                      updateNestedField("parQ", question.name, e.target.value)
                    }
                    placeholder="Enter details (optional)..."
                    className={inputClass}
                  />
                )}
              </div>
            ))}
          </div>
        </Section>

        {/* Additional Information */}
        <Section
          number="05"
          title="Additional Information"
          description="Share any other information relevant to your training, if you wish."
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={<OptionalLabel>Smoking Habits</OptionalLabel>}>
              <select
                value={
                  form.additionalInformation.smoking === null
                    ? ""
                    : String(form.additionalInformation.smoking)
                }
                onChange={(e) =>
                  updateNestedField(
                    "additionalInformation",
                    "smoking",
                    e.target.value === "" ? null : e.target.value === "true",
                  )
                }
                className={inputClass}
              >
                <option value="" className="bg-[#121212]">
                  Not specified
                </option>
                <option value="true" className="bg-[#121212]">
                  Yes
                </option>
                <option value="false" className="bg-[#121212]">
                  No
                </option>
              </select>
            </Field>

            <Field label={<OptionalLabel>Alcohol Consumption</OptionalLabel>}>
              <select
                value={
                  form.additionalInformation.alcohol === null
                    ? ""
                    : String(form.additionalInformation.alcohol)
                }
                onChange={(e) =>
                  updateNestedField(
                    "additionalInformation",
                    "alcohol",
                    e.target.value === "" ? null : e.target.value === "true",
                  )
                }
                className={inputClass}
              >
                <option value="" className="bg-[#121212]">
                  Not specified
                </option>
                <option value="true" className="bg-[#121212]">
                  Yes
                </option>
                <option value="false" className="bg-[#121212]">
                  No
                </option>
              </select>
            </Field>

            <Field label={<OptionalLabel>Medicine Details</OptionalLabel>}>
              <textarea
                rows={3}
                value={form.additionalInformation.medicineDetails}
                onChange={(e) =>
                  updateNestedField(
                    "additionalInformation",
                    "medicineDetails",
                    e.target.value,
                  )
                }
                placeholder="Provide any relevant details..."
                className={inputClass}
              />
            </Field>

            <Field label={<OptionalLabel>Recent Surgery</OptionalLabel>}>
              <textarea
                rows={3}
                value={form.additionalInformation.recentSurgery}
                onChange={(e) =>
                  updateNestedField(
                    "additionalInformation",
                    "recentSurgery",
                    e.target.value,
                  )
                }
                placeholder="Mention any recent surgery..."
                className={inputClass}
              />
            </Field>

            <div className="sm:col-span-2">
              <Field label={<OptionalLabel>Existing Injuries</OptionalLabel>}>
                <textarea
                  rows={3}
                  value={form.additionalInformation.existingInjuries}
                  onChange={(e) =>
                    updateNestedField(
                      "additionalInformation",
                      "existingInjuries",
                      e.target.value,
                    )
                  }
                  placeholder="Mention any current or previous injuries..."
                  className={inputClass}
                />
              </Field>
            </div>
          </div>
        </Section>

        {/* Consent */}
        <section className="rounded-2xl border border-energy/20 bg-energy/[0.04] p-5 sm:p-7">
          <div className="flex items-start gap-3">
            <FaClipboardCheck className="mt-1 shrink-0 text-xl text-energy" />

            <div>
              <h3 className="font-bold text-white">Declaration & Consent</h3>

              <p className="mt-2 text-xs leading-6 text-white/50">
                I confirm that the information I choose to provide is accurate
                to the best of my knowledge. I understand that I should inform
                gym staff about relevant health conditions and seek appropriate
                medical advice before exercising when necessary.
              </p>
            </div>
          </div>

          <label className="mt-5 flex cursor-pointer items-start gap-3 text-xs leading-6 text-white/70">
            <input
              type="checkbox"
              checked={form.consentGiven}
              onChange={(e) => updateField("consentGiven", e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 accent-energy"
            />
            I agree to submit the information I have provided and consent to its
            use for my fitness assessment. *
          </label>
        </section>

        {/* Error */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300"
            role="alert"
          >
            {error}
          </motion.div>
        )}

        {/* Success */}
        {success && (
          <div className="flex items-center gap-3 rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-400">
            <FaCheckCircle />
            Your fitness form was submitted successfully.
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-energy px-6 py-4 text-sm font-extrabold uppercase tracking-wider text-black transition hover:bg-energy-light disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Submitting Your Form..." : "Submit Fitness Form"}

          {!isSubmitting && <FaArrowRight />}
        </button>

        <p className="text-center text-[11px] leading-5 text-white/30">
          All fitness and health information is optional. Consent is required to
          submit the form.
        </p>
      </form>
    </div>
  );
}
