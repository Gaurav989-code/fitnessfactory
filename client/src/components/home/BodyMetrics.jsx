import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import {
  FaWeightScale,
  FaFire,
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaCalculator,
  FaChartLine,
} from "react-icons/fa6";

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function BodyMetrics() {
  const sectionRef = useRef(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.15,
  });

  return (
    <section
      id="body-metrics"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#05080D] py-24 sm:py-28 lg:py-36"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan/10 blur-[150px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-energy/10 blur-[150px]" />

      <div className="container-main relative z-10">
        {/* Header */}
        <motion.div
          variants={reveal}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-14"
        >
          <div className="mb-6 flex items-center gap-4">
            <span className="h-[2px] w-12 bg-energy" />

            <span className="text-xs font-bold uppercase tracking-[0.35em] text-cyan">
              Understand Your Body
            </span>

            <span className="text-xs text-white/30">05 / BODY METRICS</span>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_0.6fr] lg:items-end">
            <h2 className="font-heading text-6xl font-extrabold uppercase leading-[0.85] text-white sm:text-7xl lg:text-8xl">
              KNOW YOUR
              <br />
              <span className="text-energy">NUMBERS.</span>
              <br />
              OWN YOUR
              <br />
              <span className="text-cyan">JOURNEY.</span>
            </h2>

            <p className="max-w-md text-sm leading-8 text-white/50 lg:justify-self-end">
              Every fitness journey starts with understanding your body.
              Calculate your BMI and daily calorie needs to explore a more
              informed approach to fitness.
            </p>
          </div>
        </motion.div>

        {/* Calculator cards */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* BMI CARD */}
          <motion.div
            initial={{ opacity: 0, x: -45 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15 }}
            whileHover={{ y: -7 }}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B121B] p-7 transition-colors duration-500 hover:border-cyan/40 sm:p-10"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-cyan/10 blur-[80px] transition-colors duration-500 group-hover:bg-cyan/20" />

            <div className="relative z-10 flex h-full flex-col">
              <div className="flex items-start justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-cyan/10 text-2xl text-cyan">
                  <FaWeightScale />
                </div>

                <span className="font-heading text-2xl font-bold text-white/20">
                  01
                </span>
              </div>

              <div className="mt-12">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-cyan">
                  Body Mass Index
                </span>

                <h3 className="mt-3 font-heading text-5xl font-extrabold uppercase text-white sm:text-6xl">
                  BMI
                  <span className="text-cyan"> CHECK.</span>
                </h3>

                <p className="mt-5 max-w-md text-sm leading-7 text-white/50">
                  Discover your BMI category using your height and weight.
                  Explore general Indian diet and gym workout suggestions based
                  on your results.
                </p>
              </div>

              {/* BMI preview */}
              <div className="mt-9 rounded-xl border border-white/10 bg-[#101923] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-white/40">
                      Your body insights
                    </p>

                    <p className="mt-2 font-heading text-4xl font-bold text-white">
                      BMI <span className="text-cyan">?</span>
                    </p>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan/10 text-cyan">
                    <FaChartLine className="text-xl" />
                  </div>
                </div>

                <div className="mt-5 flex h-2 overflow-hidden rounded-full">
                  <div className="w-1/4 bg-cyan" />
                  <div className="w-1/4 bg-emerald-400" />
                  <div className="w-1/4 bg-energy" />
                  <div className="w-1/4 bg-red-500" />
                </div>

                <div className="mt-3 flex justify-between text-[9px] uppercase tracking-wider text-white/35">
                  <span>Low</span>
                  <span>Healthy</span>
                  <span>High</span>
                </div>
              </div>

              {/* BMI BUTTON */}
              <Link
                to="/fitness-calculator"
                className="mt-8 flex w-full items-center justify-between rounded-xl bg-cyan px-6 py-5 text-xs font-extrabold uppercase tracking-wider text-dark transition-all duration-300 hover:bg-white"
              >
                Calculate Your BMI
                <FaArrowUpRightFromSquare className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
          </motion.div>

          {/* CALORIE CARD */}
          <motion.div
            initial={{ opacity: 0, x: 45 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3 }}
            whileHover={{ y: -7 }}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B121B] p-7 transition-colors duration-500 hover:border-energy/40 sm:p-10"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-energy/10 blur-[80px] transition-colors duration-500 group-hover:bg-energy/20" />

            <div className="relative z-10 flex h-full flex-col">
              <div className="flex items-start justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-energy/10 text-2xl text-energy">
                  <FaFire />
                </div>

                <span className="font-heading text-2xl font-bold text-white/20">
                  02
                </span>
              </div>

              <div className="mt-12">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-energy">
                  Daily Energy Needs
                </span>

                <h3 className="mt-3 font-heading text-5xl font-extrabold uppercase text-white sm:text-6xl">
                  CALORIE
                  <span className="text-energy"> CHECK.</span>
                </h3>

                <p className="mt-5 max-w-md text-sm leading-7 text-white/50">
                  Estimate your daily calorie requirements according to your
                  body measurements, activity level and fitness goal.
                </p>
              </div>

              {/* Calorie preview */}
              <div className="mt-9 rounded-xl border border-white/10 bg-[#101923] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-white/40">
                      Daily energy estimate
                    </p>

                    <p className="mt-2 font-heading text-4xl font-bold text-white">
                      <span className="text-energy">?</span> kcal
                    </p>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-energy/10 text-energy">
                    <FaCalculator className="text-xl" />
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <div className="h-2 flex-1 rounded-full bg-energy/20" />
                  <div className="h-2 flex-1 rounded-full bg-energy/40" />
                  <div className="h-2 flex-1 rounded-full bg-energy/60" />
                  <div className="h-2 flex-1 rounded-full bg-energy" />
                </div>

                <div className="mt-3 flex justify-between text-[9px] uppercase tracking-wider text-white/35">
                  <span>Rest</span>
                  <span>Active</span>
                  <span>Daily needs</span>
                </div>
              </div>

              {/* CALORIE BUTTON */}
              <Link
                to="/calorie-calculator"
                className="mt-8 flex w-full items-center justify-between rounded-xl bg-energy px-6 py-5 text-xs font-extrabold uppercase tracking-wider text-dark transition-all duration-300 hover:bg-white"
              >
                Calculate Your Calories
                <FaArrowUpRightFromSquare className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom note */}
        <motion.div
          variants={reveal}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ delay: 0.45 }}
          className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="max-w-xl text-xs leading-6 text-white/40">
            Your results are estimates for general fitness awareness, not
            medical diagnoses or personalized medical prescriptions.
          </p>

          <Link
            to="/fitness-calculator"
            className="group inline-flex shrink-0 items-center gap-3 text-xs font-bold uppercase tracking-wider text-white transition hover:text-cyan"
          >
            Explore Both Calculators
            <FaArrowRight className="text-cyan transition-transform group-hover:translate-x-2" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
