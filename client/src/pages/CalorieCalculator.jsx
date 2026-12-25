import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowLeft,
  FaFire,
  FaCalculator,
  FaPerson,
  FaPersonDress,
  FaCheck,
  FaRotateRight,
  FaUtensils,
  FaChartLine,
  FaCalendarDays,
  FaArrowRight,
} from "react-icons/fa6";

const activities = [
  {
    value: 1.2,
    title: "Sedentary",
    description: "Little or no exercise",
  },
  {
    value: 1.375,
    title: "Light",
    description: "Exercise 1–3 times/week",
  },
  {
    value: 1.55,
    title: "Moderate",
    description: "Exercise 4–5 times/week",
  },
  {
    value: 1.725,
    title: "Active",
    description: "Daily exercise or intense exercise 3–4 times/week",
  },
  {
    value: 1.9,
    title: "Very Active",
    description: "Intense exercise 6–7 times/week",
  },
  {
    value: 2.0,
    title: "Extra Active",
    description: "Very intense exercise or physical job",
  },
];

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#101923] px-4 py-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-cyan focus:ring-1 focus:ring-cyan/20";

const caloriePlans = [
  {
    key: "mildLoss",
    title: "Mild Weight Loss",
    subtitle: "Approx. 0.25 kg/week",
    percentage: "90%",
    factor: 0.9,
    color: "#55DDFF",
  },
  {
    key: "weightLoss",
    title: "Weight Loss",
    subtitle: "Approx. 0.5 kg/week",
    percentage: "85%",
    factor: 0.85,
    color: "#FFA733",
  },
  {
    key: "maintain",
    title: "Maintain Weight",
    subtitle: "Maintain current weight",
    percentage: "100%",
    factor: 1,
    color: "#39D98A",
  },
  {
    key: "mildGain",
    title: "Mild Weight Gain",
    subtitle: "Gradual weight gain",
    percentage: "110%",
    factor: 1.1,
    color: "#FF8A00",
  },
];

function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="mb-3 block text-xs font-bold uppercase tracking-[0.15em] text-white/65">
        {label}
      </span>
      {children}
      {hint && <span className="mt-2 block text-xs text-white/35">{hint}</span>}
    </label>
  );
}

function ResultCard({ plan, calories, selected }) {
  return (
    <div
      className={`relative rounded-2xl border p-5 transition-all duration-300 ${
        selected ? "border-cyan/50 bg-cyan/5" : "border-white/10 bg-[#101923]"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-white">{plan.title}</p>
          <p className="mt-2 text-xs text-white/40">{plan.subtitle}</p>
        </div>

        <span
          className="rounded-full px-3 py-1 text-[10px] font-bold"
          style={{
            color: plan.color,
            backgroundColor: `${plan.color}18`,
          }}
        >
          {plan.percentage}
        </span>
      </div>

      <div className="mt-5 flex items-baseline gap-2">
        <span className="font-heading text-4xl font-extrabold text-white">
          {calories.toLocaleString("en-IN")}
        </span>
        <span className="text-xs text-white/40">kcal/day</span>
      </div>
    </div>
  );
}

export default function CalorieCalculator() {
  const [heightUnit, setHeightUnit] = useState("feet");

  const [form, setForm] = useState({
    age: "",
    gender: "male",
    heightFeet: "5",
    heightInches: "6",
    heightCm: "",
    weight: "",
    activity: "1.2",
  });

  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const calculateCalories = (event) => {
    event.preventDefault();
    setError("");

    const age = Number(form.age);
    const weight = Number(form.weight);
    const activity = Number(form.activity);

    const height =
      heightUnit === "feet"
        ? (Number(form.heightFeet) * 12 + Number(form.heightInches)) * 2.54
        : Number(form.heightCm);

    if (
      !age ||
      age < 18 ||
      age > 80 ||
      !weight ||
      weight < 20 ||
      weight > 350 ||
      !height ||
      height < 100 ||
      height > 250
    ) {
      setError(
        "Please enter valid details. This calculator is designed for adults aged 18–80.",
      );
      return;
    }

    // Mifflin–St Jeor BMR equation
    const genderConstant = form.gender === "male" ? 5 : -161;

    const bmr = 10 * weight + 6.25 * height - 5 * age + genderConstant;

    const maintenance = Math.round(bmr * activity);

    const plans = caloriePlans.map((plan) => ({
      ...plan,
      calories: Math.round(maintenance * plan.factor),
    }));

    setResults({
      bmr: Math.round(bmr),
      maintenance,
      height: Math.round(height),
      plans,
    });

    setTimeout(() => {
      document
        .getElementById("calorie-results")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
  };

  const resetCalculator = () => {
    setForm({
      age: "",
      gender: "male",
      heightFeet: "5",
      heightInches: "6",
      heightCm: "",
      weight: "",
      activity: "1.2",
    });

    setResults(null);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const selectedActivity = activities.find(
    (item) => item.value === Number(form.activity),
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#05080D] pb-24 pt-28 sm:pt-36">
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-energy/10 blur-[150px]" />
      <div className="pointer-events-none absolute -right-40 top-[700px] h-96 w-96 rounded-full bg-cyan/10 blur-[150px]" />

      <div className="container-main relative z-10">
        <Link
          to="/"
          className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-white/45 transition hover:text-cyan"
        >
          <FaArrowLeft />
          Back to Home
        </Link>

        {/* Heading */}
        <div className="mx-auto mt-12 max-w-4xl text-center sm:mt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-energy/20 bg-energy/5 px-5 py-3"
          >
            <FaFire className="text-energy" />
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-energy">
              Daily Energy Calculator
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-5xl font-extrabold uppercase leading-[0.95] text-white sm:text-7xl lg:text-8xl"
          >
            Calculate Your
            <br />
            <span className="text-gradient">Daily Calories.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/50 sm:text-base"
          >
            Discover how many calories your body needs every day. Calculate your
            BMR, maintenance calories and estimated calorie targets for your
            fitness goals.
          </motion.p>
        </div>

        {/* Form */}
        <motion.section
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.8 }}
          className="mx-auto mt-14 max-w-5xl rounded-3xl border border-white/10 bg-[#0B121B] p-6 sm:mt-20 sm:p-10 lg:p-12"
        >
          <div className="mb-9 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan/10 text-xl text-cyan">
              <FaCalculator />
            </div>

            <div>
              <h2 className="font-heading text-3xl font-bold uppercase text-white sm:text-4xl">
                Your Details
              </h2>
              <p className="mt-1 text-xs text-white/40">
                Enter your current body measurements
              </p>
            </div>
          </div>

          <form onSubmit={calculateCalories}>
            {/* Age */}
            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="Age (years)" hint="Adults aged 18–80">
                <input
                  type="number"
                  min="18"
                  max="80"
                  required
                  value={form.age}
                  onChange={(e) => updateField("age", e.target.value)}
                  placeholder="Example: 25"
                  className={inputClass}
                />
              </Field>

              {/* Gender */}
              <Field label="Biological Sex">
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => updateField("gender", "male")}
                    className={`flex items-center justify-center gap-3 rounded-xl border px-3 py-4 text-sm font-bold transition ${
                      form.gender === "male"
                        ? "border-cyan bg-cyan/10 text-cyan"
                        : "border-white/10 bg-[#101923] text-white/50 hover:border-white/30"
                    }`}
                  >
                    <FaPerson />
                    Male
                  </button>

                  <button
                    type="button"
                    onClick={() => updateField("gender", "female")}
                    className={`flex items-center justify-center gap-3 rounded-xl border px-3 py-4 text-sm font-bold transition ${
                      form.gender === "female"
                        ? "border-cyan bg-cyan/10 text-cyan"
                        : "border-white/10 bg-[#101923] text-white/50 hover:border-white/30"
                    }`}
                  >
                    <FaPersonDress />
                    Female
                  </button>
                </div>
              </Field>
            </div>

            {/* Height */}
            <div className="mt-7">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-white/65">
                  Height
                </span>

                <div className="flex rounded-lg border border-white/10 bg-[#101923] p-1">
                  <button
                    type="button"
                    onClick={() => setHeightUnit("feet")}
                    className={`rounded-md px-4 py-2 text-[10px] font-bold uppercase transition ${
                      heightUnit === "feet"
                        ? "bg-cyan text-dark"
                        : "text-white/50 hover:text-white"
                    }`}
                  >
                    Feet / Inches
                  </button>

                  <button
                    type="button"
                    onClick={() => setHeightUnit("cm")}
                    className={`rounded-md px-4 py-2 text-[10px] font-bold uppercase transition ${
                      heightUnit === "cm"
                        ? "bg-cyan text-dark"
                        : "text-white/50 hover:text-white"
                    }`}
                  >
                    Centimetres
                  </button>
                </div>
              </div>

              {heightUnit === "feet" ? (
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Feet">
                    <select
                      value={form.heightFeet}
                      onChange={(e) =>
                        updateField("heightFeet", e.target.value)
                      }
                      className={inputClass}
                    >
                      {Array.from({ length: 5 }, (_, index) => index + 3).map(
                        (value) => (
                          <option key={value} value={value}>
                            {value} ft
                          </option>
                        ),
                      )}
                    </select>
                  </Field>

                  <Field label="Inches">
                    <select
                      value={form.heightInches}
                      onChange={(e) =>
                        updateField("heightInches", e.target.value)
                      }
                      className={inputClass}
                    >
                      {Array.from({ length: 12 }, (_, index) => index).map(
                        (value) => (
                          <option key={value} value={value}>
                            {value} in
                          </option>
                        ),
                      )}
                    </select>
                  </Field>
                </div>
              ) : (
                <Field label="Height (cm)">
                  <input
                    type="number"
                    min="100"
                    max="250"
                    required
                    value={form.heightCm}
                    onChange={(e) => updateField("heightCm", e.target.value)}
                    placeholder="Example: 170"
                    className={inputClass}
                  />
                </Field>
              )}
            </div>

            {/* Weight */}
            <div className="mt-7">
              <Field label="Weight (kg)">
                <input
                  type="number"
                  min="20"
                  max="350"
                  step="0.1"
                  required
                  value={form.weight}
                  onChange={(e) => updateField("weight", e.target.value)}
                  placeholder="Example: 70"
                  className={inputClass}
                />
              </Field>
            </div>

            {/* Activity level */}
            <div className="mt-9">
              <div className="mb-5">
                <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-white/65">
                  Activity Level
                </h3>
                <p className="mt-2 text-xs text-white/35">
                  Choose the activity level that best describes your usual week.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {activities.map((activity) => {
                  const selected = Number(form.activity) === activity.value;

                  return (
                    <button
                      key={activity.value}
                      type="button"
                      onClick={() =>
                        updateField("activity", String(activity.value))
                      }
                      className={`rounded-xl border p-4 text-left transition-all duration-300 ${
                        selected
                          ? "border-cyan bg-cyan/10"
                          : "border-white/10 bg-[#101923] hover:border-white/30"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-sm font-bold ${
                            selected ? "text-cyan" : "text-white"
                          }`}
                        >
                          {activity.title}
                        </span>

                        {selected && <FaCheck className="text-xs text-cyan" />}
                      </div>

                      <p className="mt-2 text-xs leading-5 text-white/40">
                        {activity.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="mt-6 rounded-xl border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-300"
              >
                {error}
              </p>
            )}

            {/* Submit */}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                className="group flex flex-1 items-center justify-center gap-4 rounded-xl bg-energy px-7 py-5 text-xs font-extrabold uppercase tracking-wider text-dark transition-all duration-300 hover:bg-cyan"
              >
                Calculate My Calories
                <FaArrowRight className="transition-transform group-hover:translate-x-2" />
              </button>

              <button
                type="button"
                onClick={resetCalculator}
                className="flex items-center justify-center gap-3 rounded-xl border border-white/10 px-7 py-5 text-xs font-bold uppercase tracking-wider text-white/50 transition hover:border-white/30 hover:text-white"
              >
                <FaRotateRight />
                Reset
              </button>
            </div>
          </form>
        </motion.section>

        {/* Results */}
        <AnimatePresence>
          {results && (
            <motion.section
              id="calorie-results"
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.7 }}
              className="mx-auto mt-20 max-w-5xl scroll-mt-24"
            >
              <div className="mb-10 text-center">
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-cyan">
                  Your Daily Energy Report
                </span>

                <h2 className="mt-4 font-heading text-5xl font-extrabold uppercase text-white sm:text-7xl">
                  Your Calories.
                  <br />
                  <span className="text-gradient">Your Goals.</span>
                </h2>

                <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/45">
                  These are estimated daily calorie targets based on your
                  measurements and selected activity level.
                </p>
              </div>

              {/* BMR and maintenance */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-[#0B121B] p-6 sm:p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan/10 text-xl text-cyan">
                    <FaChartLine />
                  </div>

                  <p className="mt-6 text-xs font-bold uppercase tracking-wider text-white/40">
                    Basal Metabolic Rate
                  </p>

                  <p className="mt-2 font-heading text-5xl font-extrabold text-white">
                    {results.bmr.toLocaleString("en-IN")}
                  </p>

                  <p className="mt-2 text-xs text-white/40">
                    Estimated calories used at rest per day
                  </p>
                </div>

                <div className="rounded-2xl border border-energy/20 bg-energy/5 p-6 sm:p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-energy/10 text-xl text-energy">
                    <FaFire />
                  </div>

                  <p className="mt-6 text-xs font-bold uppercase tracking-wider text-white/40">
                    Maintenance Calories
                  </p>

                  <p className="mt-2 font-heading text-5xl font-extrabold text-white">
                    {results.maintenance.toLocaleString("en-IN")}
                  </p>

                  <p className="mt-2 text-xs text-white/40">
                    Estimated calories needed each day to maintain weight
                  </p>
                </div>
              </div>

              {/* Goal results */}
              <div className="mt-12">
                <div className="mb-7">
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-energy">
                    Daily Calorie Targets
                  </span>

                  <h3 className="mt-3 font-heading text-4xl font-bold uppercase text-white sm:text-5xl">
                    Choose Your Goal.
                  </h3>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {results.plans.map((plan) => (
                    <ResultCard
                      key={plan.key}
                      plan={plan}
                      calories={plan.calories}
                      selected={plan.key === "maintain"}
                    />
                  ))}
                </div>

                <p className="mt-5 text-xs leading-6 text-white/40">
                  Weight-change estimates are approximate, not guaranteed.
                  Actual changes depend on individual energy expenditure,
                  adherence and other factors. Avoid aggressive calorie
                  restriction without professional supervision.
                </p>
              </div>

              {/* Indian diet guidance */}
              <div className="mt-14 rounded-2xl border border-white/10 bg-[#0B121B] p-6 sm:p-9">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan/10 text-xl text-cyan">
                    <FaUtensils />
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan">
                      Indian Nutrition Guide
                    </span>
                    <h3 className="mt-1 font-heading text-3xl font-bold uppercase text-white">
                      Eat Balanced.
                    </h3>
                  </div>
                </div>

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  {[
                    {
                      meal: "Breakfast",
                      food: "Idli-sambar, vegetable poha, oats or moong dal chilla.",
                    },
                    {
                      meal: "Lunch",
                      food: "Roti, rice, dal, seasonal sabzi, salad and curd.",
                    },
                    {
                      meal: "Evening",
                      food: "Roasted chana, sprouts, fruit or unsweetened buttermilk.",
                    },
                    {
                      meal: "Dinner",
                      food: "Roti or rice, vegetables, dal, paneer, tofu or another protein source.",
                    },
                  ].map((item) => (
                    <div
                      key={item.meal}
                      className="rounded-xl border border-white/10 bg-[#101923] p-5"
                    >
                      <p className="text-xs font-bold uppercase tracking-wider text-energy">
                        {item.meal}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-white/60">
                        {item.food}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tracking guide */}
              <div className="mt-6 rounded-2xl border border-white/10 bg-[#101923] p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <FaCalendarDays className="text-xl text-energy" />
                  <h3 className="font-heading text-2xl font-bold uppercase text-white">
                    What Is Next?
                  </h3>
                </div>

                <div className="mt-6 space-y-4">
                  {[
                    "Choose a calorie target appropriate for your goal.",
                    "Track your meals and portions consistently.",
                    "Combine balanced nutrition with regular physical activity.",
                    "Review your progress over several weeks and adjust when appropriate.",
                  ].map((item, index) => (
                    <div key={index} className="flex gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-energy/10 text-xs font-bold text-energy">
                        {index + 1}
                      </span>
                      <p className="text-sm leading-7 text-white/60">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Disclaimer */}
              <div className="mt-6 rounded-2xl border border-white/10 bg-[#0B121B] p-6">
                <p className="text-xs leading-7 text-white/40">
                  <strong className="text-white/65">
                    Understanding your results:
                  </strong>{" "}
                  BMR is estimated using the Mifflin–St Jeor equation.
                  Maintenance calories are estimated using activity multipliers.
                  These are starting estimates, not exact measurements or
                  medical advice. The calculator is for adults aged 18–80.
                  Calorie requirements vary with health, body composition and
                  other factors. Consult a qualified healthcare professional or
                  registered dietitian before making significant dietary
                  changes.
                </p>
              </div>

              <div className="mt-9 text-center">
                <button
                  type="button"
                  onClick={resetCalculator}
                  className="inline-flex items-center gap-3 rounded-full border border-white/15 px-7 py-4 text-xs font-bold uppercase tracking-wider text-white transition hover:border-cyan hover:text-cyan"
                >
                  <FaRotateRight />
                  Calculate Again
                </button>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Footer link */}
        <div className="mx-auto mt-16 max-w-5xl border-t border-white/10 pt-8 text-center">
          <p className="text-xs text-white/40">
            Want to understand your BMI as well?
          </p>

          <Link
            to="/fitness-calculator"
            className="mt-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-cyan transition hover:text-energy"
          >
            Open BMI Calculator
            <FaArrowRight />
          </Link>
        </div>
      </div>
    </main>
  );
}
