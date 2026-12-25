import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCalculator,
  FaWeightScale,
  FaFire,
  FaDumbbell,
  FaUtensils,
  FaPerson,
  FaPersonDress,
  FaCheck,
  FaRotateRight,
  FaDroplet,
} from "react-icons/fa6";

const activityLevels = [
  {
    value: 1.2,
    title: "Sedentary",
    description: "Little or no exercise",
  },
  {
    value: 1.375,
    title: "Lightly Active",
    description: "Exercise 1–3 days/week",
  },
  {
    value: 1.55,
    title: "Moderately Active",
    description: "Exercise 3–5 days/week",
  },
  {
    value: 1.725,
    title: "Very Active",
    description: "Exercise 6–7 days/week",
  },
  {
    value: 1.9,
    title: "Extra Active",
    description: "Intense exercise or physical job",
  },
];

const dietPlans = {
  underweight: {
    title: "Build a stronger foundation",
    description:
      "Focus on balanced meals with adequate energy, protein and healthy fats.",
    meals: [
      ["Breakfast", "Vegetable poha with peanuts, milk and a banana."],
      ["Mid-morning", "Seasonal fruit and a handful of nuts."],
      ["Lunch", "Roti, rice, dal, sabzi, curd and paneer."],
      ["Evening", "Banana milk smoothie or roasted chana."],
      ["Dinner", "Roti, dal, vegetables and paneer or eggs."],
    ],
  },
  healthy: {
    title: "Maintain your healthy routine",
    description:
      "Keep meals balanced and varied to support energy, recovery and fitness.",
    meals: [
      ["Breakfast", "Vegetable oats, idli-sambar or vegetable poha."],
      ["Mid-morning", "A seasonal fruit."],
      ["Lunch", "Roti, dal, sabzi, salad and curd."],
      ["Evening", "Roasted chana, sprouts or nuts."],
      ["Dinner", "Roti or rice, vegetables and a protein source."],
    ],
  },
  overweight: {
    title: "Build sustainable healthy habits",
    description:
      "Choose filling, nutrient-rich foods and sensible portions. Avoid crash diets.",
    meals: [
      ["Breakfast", "Moong dal chilla with curd or vegetable oats."],
      ["Mid-morning", "Guava, apple or another whole fruit."],
      ["Lunch", "Roti, dal, sabzi and a generous salad portion."],
      ["Evening", "Roasted chana or unsweetened sprouts."],
      ["Dinner", "Roti, vegetables, dal or paneer and salad."],
    ],
  },
  obesity: {
    title: "Focus on gradual, supported progress",
    description:
      "Choose a balanced eating pattern with professional guidance when needed.",
    meals: [
      ["Breakfast", "Vegetable dal chilla or oats with curd."],
      ["Mid-morning", "A whole seasonal fruit."],
      ["Lunch", "Roti, dal, cooked vegetables and salad."],
      ["Evening", "Unsweetened buttermilk or roasted chana."],
      ["Dinner", "Vegetables, dal and a suitable portion of roti or rice."],
    ],
  },
};

const workoutPlans = {
  underweight: [
    "Start with a gentle 5–10 minute warm-up.",
    "Practice squats, chest press and seated rows.",
    "Use manageable resistance and focus on technique.",
    "Allow recovery days between strength sessions.",
  ],
  healthy: [
    "Warm up with 5–10 minutes of light cardio.",
    "Train major muscle groups with resistance exercises.",
    "Include walking, cycling or other cardio activities.",
    "Add mobility work and regular recovery days.",
  ],
  overweight: [
    "Begin with comfortable walking or stationary cycling.",
    "Practice controlled squats and seated strength exercises.",
    "Gradually increase exercise duration and resistance.",
    "Include stretching and recovery days.",
  ],
  obesity: [
    "Start with short, comfortable walking sessions.",
    "Try chair-supported movements and gentle mobility.",
    "Progress gradually with appropriate guidance.",
    "Choose low-impact activities that feel comfortable.",
  ],
};

function getCategory(bmi) {
  if (bmi < 18.5) {
    return {
      key: "underweight",
      label: "Underweight",
      color: "#55DDFF",
      message: "Your BMI is below the standard adult healthy range.",
    };
  }

  if (bmi < 25) {
    return {
      key: "healthy",
      label: "Healthy Weight",
      color: "#39D98A",
      message: "Your BMI is within the standard adult healthy range.",
    };
  }

  if (bmi < 30) {
    return {
      key: "overweight",
      label: "Overweight",
      color: "#FFA733",
      message: "Your BMI is above the standard adult healthy range.",
    };
  }

  if (bmi < 35) {
    return {
      key: "obesity",
      label: "Obesity – Class 1",
      color: "#FF8A00",
      message: "Your BMI falls within obesity class 1.",
    };
  }

  if (bmi < 40) {
    return {
      key: "obesity",
      label: "Obesity – Class 2",
      color: "#FF8A00",
      message: "Your BMI falls within obesity class 2.",
    };
  }

  return {
    key: "obesity",
    label: "Obesity – Class 3",
    color: "#FF8A00",
    message: "Your BMI falls within obesity class 3.",
  };
}

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#101923] px-4 py-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-cyan focus:ring-1 focus:ring-cyan/20";

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-3 block text-xs font-bold uppercase tracking-[0.15em] text-white/65">
        {label}
      </span>
      {children}
    </label>
  );
}

function MetricCard({ icon: Icon, title, value, unit, description, color }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0D151F] p-6 sm:p-8"
    >
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-10 blur-3xl"
        style={{ backgroundColor: color }}
      />

      <div className="relative">
        <div
          className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl text-xl"
          style={{
            color,
            backgroundColor: `${color}18`,
          }}
        >
          <Icon />
        </div>

        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
          {title}
        </p>

        <div className="mt-3 flex flex-wrap items-baseline gap-2">
          <span className="font-heading text-5xl font-extrabold text-white sm:text-6xl">
            {value}
          </span>
          <span className="text-sm font-semibold text-white/45">{unit}</span>
        </div>

        <p className="mt-3 text-xs leading-6 text-white/45">{description}</p>
      </div>
    </motion.div>
  );
}

function RecommendationList({ items }) {
  return (
    <div className="mt-6 space-y-5">
      {items.map((item, index) => (
        <div key={index} className="flex items-start gap-3">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan/10 text-[10px] text-cyan">
            <FaCheck />
          </span>
          <p className="text-sm leading-7 text-white/65">{item}</p>
        </div>
      ))}
    </div>
  );
}

export default function FitnessCalculator() {
  const [form, setForm] = useState({
    gender: "male",
    age: "",
    weight: "",
    height: "",
    activity: "1.2",
  });

  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const calculateMetrics = (event) => {
    event.preventDefault();
    setError("");

    const age = Number(form.age);
    const weight = Number(form.weight);
    const height = Number(form.height);
    const activity = Number(form.activity);

    if (
      !age ||
      !weight ||
      !height ||
      age < 18 ||
      age > 100 ||
      weight < 20 ||
      weight > 350 ||
      height < 100 ||
      height > 250
    ) {
      setError(
        "Please enter valid measurements. This calculator is for adults aged 18–100.",
      );
      return;
    }

    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);

    // Mifflin–St Jeor equation
    const sexAdjustment = form.gender === "male" ? 5 : -161;

    const bmr = 10 * weight + 6.25 * height - 5 * age + sexAdjustment;

    const maintenanceCalories = Math.round(bmr * activity);

    // General fitness estimate: 1.6 g protein per kg body weight
    const protein = Math.round(weight * 1.6);

    setResult({
      bmi: Number(bmi.toFixed(1)),
      category: getCategory(bmi),
      calories: maintenanceCalories,
      protein,
    });

    setTimeout(() => {
      document
        .getElementById("fitness-results")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
  };

  const resetCalculator = () => {
    setForm({
      gender: "male",
      age: "",
      weight: "",
      height: "",
      activity: "1.2",
    });
    setResult(null);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const category = result?.category;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#05080D] pb-24 pt-28 sm:pt-36">
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-cyan/10 blur-[150px]" />
      <div className="pointer-events-none absolute -right-40 top-[700px] h-96 w-96 rounded-full bg-energy/10 blur-[150px]" />

      <div className="container-main relative z-10">
        {/* Back navigation */}
        <Link
          to="/"
          className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-white/45 transition hover:text-cyan"
        >
          <FaArrowLeft />
          Back to Home
        </Link>

        {/* Page heading */}
        <div className="mx-auto mt-12 max-w-4xl text-center sm:mt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-cyan/20 bg-cyan/5 px-5 py-3"
          >
            <FaCalculator className="text-cyan" />
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-cyan">
              Know Your Numbers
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
            <span className="text-gradient">Body Metrics.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/50 sm:text-base"
          >
            Enter your stats to instantly find your Body Mass Index (BMI),
            estimated maintenance calories, and target daily protein intake.
          </motion.p>
        </div>

        {/* Calculator form */}
        <motion.section
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.8 }}
          className="mx-auto mt-14 max-w-5xl rounded-3xl border border-white/10 bg-[#0B121B] p-6 sm:mt-20 sm:p-10 lg:p-12"
        >
          <div className="mb-9 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-energy/10 text-xl text-energy">
              <FaCalculator />
            </div>

            <div>
              <h2 className="font-heading text-3xl font-bold uppercase text-white sm:text-4xl">
                Your Details
              </h2>
              <p className="mt-1 text-xs text-white/40">
                Enter your current measurements
              </p>
            </div>
          </div>

          <form onSubmit={calculateMetrics}>
            {/* Sex */}
            <div className="mb-8">
              <span className="mb-3 block text-xs font-bold uppercase tracking-[0.15em] text-white/65">
                Biological Sex
              </span>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => updateField("gender", "male")}
                  className={`flex items-center justify-center gap-3 rounded-xl border px-4 py-4 text-sm font-bold transition ${
                    form.gender === "male"
                      ? "border-cyan bg-cyan/10 text-cyan"
                      : "border-white/10 bg-[#101923] text-white/55 hover:border-white/30"
                  }`}
                >
                  <FaPerson />
                  Male
                </button>

                <button
                  type="button"
                  onClick={() => updateField("gender", "female")}
                  className={`flex items-center justify-center gap-3 rounded-xl border px-4 py-4 text-sm font-bold transition ${
                    form.gender === "female"
                      ? "border-cyan bg-cyan/10 text-cyan"
                      : "border-white/10 bg-[#101923] text-white/55 hover:border-white/30"
                  }`}
                >
                  <FaPersonDress />
                  Female
                </button>
              </div>
            </div>

            {/* Measurements */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <Field label="Age (years)">
                <input
                  type="number"
                  min="18"
                  max="100"
                  required
                  value={form.age}
                  onChange={(e) => updateField("age", e.target.value)}
                  placeholder="Example: 25"
                  className={inputClass}
                />
              </Field>

              <Field label="Weight (kg)">
                <input
                  type="number"
                  min="20"
                  max="350"
                  step="0.1"
                  required
                  value={form.weight}
                  onChange={(e) => updateField("weight", e.target.value)}
                  placeholder="Example: 75"
                  className={inputClass}
                />
              </Field>

              <Field label="Height (cm)">
                <input
                  type="number"
                  min="100"
                  max="250"
                  required
                  value={form.height}
                  onChange={(e) => updateField("height", e.target.value)}
                  placeholder="Example: 175"
                  className={inputClass}
                />
              </Field>
            </div>

            {/* Activity */}
            <div className="mt-9">
              <div className="mb-5">
                <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-white/65">
                  Activity Level
                </h3>
                <p className="mt-2 text-xs text-white/35">
                  Select your usual weekly activity
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {activityLevels.map((level) => {
                  const selected = Number(form.activity) === level.value;

                  return (
                    <button
                      type="button"
                      key={level.value}
                      onClick={() =>
                        updateField("activity", String(level.value))
                      }
                      className={`relative rounded-xl border p-4 text-left transition-all duration-300 ${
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
                          {level.title}
                        </span>

                        {selected && <FaCheck className="text-xs text-cyan" />}
                      </div>

                      <p className="mt-2 text-xs leading-5 text-white/40">
                        {level.description}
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

            {/* Calculate */}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                className="group flex flex-1 items-center justify-center gap-4 rounded-xl bg-energy px-7 py-5 text-xs font-extrabold uppercase tracking-wider text-dark transition-all duration-300 hover:bg-cyan"
              >
                Calculate My Metrics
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
          {result && (
            <motion.section
              id="fitness-results"
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.7 }}
              className="mx-auto mt-20 max-w-6xl scroll-mt-24"
            >
              {/* Results heading */}
              <div className="mb-10 text-center">
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-cyan">
                  Your Fitness Overview
                </span>

                <h2 className="mt-4 font-heading text-5xl font-extrabold uppercase text-white sm:text-7xl">
                  Your Numbers.
                  <br />
                  <span className="text-gradient">Your Journey.</span>
                </h2>

                <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/45">
                  Here are your estimated body metrics based on the details you
                  entered.
                </p>
              </div>

              {/* Three result cards */}
              <div className="grid gap-5 md:grid-cols-3">
                <MetricCard
                  icon={FaWeightScale}
                  title="Body Mass Index"
                  value={result.bmi}
                  unit="BMI"
                  description={category.message}
                  color={category.color}
                />

                <MetricCard
                  icon={FaFire}
                  title="Maintenance Calories"
                  value={result.calories.toLocaleString("en-IN")}
                  unit="kcal / day"
                  description="Estimated daily energy needs"
                  color="#FF8A00"
                />

                <MetricCard
                  icon={FaDumbbell}
                  title="Daily Protein"
                  value={result.protein}
                  unit="grams / day"
                  description="Estimated target at 1.6 g per kg"
                  color="#00C8FF"
                />
              </div>

              {/* BMI category */}
              <div className="mt-6 rounded-2xl border border-white/10 bg-[#0B121B] p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-white/40">
                      Your BMI category
                    </p>
                    <h3
                      className="mt-2 font-heading text-3xl font-bold uppercase"
                      style={{ color: category.color }}
                    >
                      {category.label}
                    </h3>
                  </div>

                  <span
                    className="rounded-full px-5 py-3 text-xs font-bold uppercase tracking-wider"
                    style={{
                      color: category.color,
                      backgroundColor: `${category.color}18`,
                    }}
                  >
                    BMI {result.bmi}
                  </span>
                </div>

                <div className="mt-7 h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="flex h-full">
                    <div className="w-[30%] bg-cyan" />
                    <div className="w-[20%] bg-emerald-400" />
                    <div className="w-[20%] bg-energy" />
                    <div className="w-[30%] bg-red-500" />
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap justify-between gap-2 text-[9px] font-bold uppercase tracking-wider text-white/35">
                  <span>Underweight</span>
                  <span>Healthy</span>
                  <span>Overweight</span>
                  <span>Obesity</span>
                </div>
              </div>

              {/* Diet and workout plans */}
              <div className="mt-16">
                <div className="mb-9">
                  <span className="text-xs font-bold uppercase tracking-[0.3em] text-energy">
                    Your Fitness Recommendations
                  </span>

                  <h2 className="mt-3 font-heading text-4xl font-extrabold uppercase text-white sm:text-5xl">
                    EAT SMART.
                    <span className="text-cyan"> TRAIN SMART.</span>
                  </h2>

                  <p className="mt-3 max-w-2xl text-sm leading-7 text-white/45">
                    Explore general Indian food suggestions and gym activities
                    based on your adult BMI category.
                  </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                  {/* Diet */}
                  <div className="rounded-2xl border border-white/10 bg-[#0B121B] p-6 sm:p-8">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-energy/10 text-xl text-energy">
                        <FaUtensils />
                      </div>

                      <div>
                        <h3 className="font-heading text-3xl font-bold uppercase text-white">
                          Indian Diet Plan
                        </h3>
                        <p className="mt-1 text-xs text-white/40">
                          {dietPlans[category.key].title}
                        </p>
                      </div>
                    </div>

                    <p className="mt-6 text-sm leading-7 text-white/50">
                      {dietPlans[category.key].description}
                    </p>

                    <div className="mt-7 space-y-5">
                      {dietPlans[category.key].meals.map(([meal, food]) => (
                        <div
                          key={meal}
                          className="border-b border-white/10 pb-4 last:border-0"
                        >
                          <p className="text-xs font-bold uppercase tracking-wider text-cyan">
                            {meal}
                          </p>
                          <p className="mt-2 text-sm leading-6 text-white/65">
                            {food}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Workout */}
                  <div className="rounded-2xl border border-white/10 bg-[#0B121B] p-6 sm:p-8">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan/10 text-xl text-cyan">
                        <FaDumbbell />
                      </div>

                      <div>
                        <h3 className="font-heading text-3xl font-bold uppercase text-white">
                          Gym Workout
                        </h3>
                        <p className="mt-1 text-xs text-white/40">
                          Suggested activities
                        </p>
                      </div>
                    </div>

                    <RecommendationList items={workoutPlans[category.key]} />

                    <div className="mt-8 rounded-xl border border-cyan/15 bg-cyan/5 p-5">
                      <div className="flex items-center gap-3 text-cyan">
                        <FaDroplet />
                        <span className="text-xs font-bold uppercase tracking-wider">
                          Recovery matters
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-7 text-white/55">
                        Stay hydrated, sleep sufficiently and increase activity
                        gradually. Stop if you experience pain, dizziness or
                        unusual discomfort.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Understanding results */}
              <div className="mt-10 rounded-2xl border border-white/10 bg-[#101923] p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <FaCalculator className="text-xl text-energy" />
                  <h3 className="font-heading text-2xl font-bold uppercase text-white">
                    Understanding Your Results
                  </h3>
                </div>

                <p className="mt-5 text-sm leading-8 text-white/50">
                  BMI is a screening measure, not a diagnosis. Maintenance
                  calories are estimates based on the Mifflin–St Jeor equation
                  and your selected activity level. Protein is estimated at 1.6
                  grams per kg of body weight per day.
                </p>

                <p className="mt-3 text-xs leading-7 text-white/35">
                  These figures are general estimates for adults, not medical
                  advice. BMI does not measure body fat directly, and calorie
                  and protein needs vary. Consult a qualified healthcare
                  professional or registered dietitian for personalized
                  guidance. South Asian populations can have increased metabolic
                  risk at lower BMI levels.
                </p>
              </div>

              <div className="mt-8 text-center">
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
      </div>
    </main>
  );
}
