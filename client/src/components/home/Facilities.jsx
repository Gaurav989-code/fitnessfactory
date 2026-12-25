import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  FaDumbbell,
  FaHeartPulse,
  FaAppleWhole,
  FaPersonRunning,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

const facilities = [
  {
    number: "01",
    title: "Weight Training",
    description: "Build strength with dedicated workout equipment.",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1100&q=85",
    icon: FaDumbbell,
    size: "large",
  },
  {
    number: "02",
    title: "Cardio Zone",
    description: "Improve endurance and cardiovascular fitness.",
    image:
      "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=900&q=85",
    icon: FaHeartPulse,
    size: "small",
  },
  {
    number: "03",
    title: "Nutrition Guidance",
    description: "Build better habits to support your fitness goals.",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=85",
    icon: FaAppleWhole,
    size: "small",
  },
  {
    number: "04",
    title: "Functional Training",
    description: "Improve mobility, balance and everyday strength.",
    image:
      "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1100&q=85",
    icon: FaPersonRunning,
    size: "large",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Facilities() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.1,
  });

  return (
    <section
      id="facilities"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#080D14] py-24 sm:py-28 lg:py-36"
    >
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-energy/10 blur-[150px]" />

      <div className="container-main relative z-10">
        {/* Header */}
        <div className="mb-14 grid gap-8 lg:mb-20 lg:grid-cols-[1fr_0.55fr] lg:items-end">
          <motion.div
            variants={reveal}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <div className="mb-6 flex items-center gap-4">
              <span className="h-[2px] w-12 bg-energy" />
              <span className="text-xs font-bold uppercase tracking-[0.35em] text-cyan">
                Everything You Need
              </span>
              <span className="text-xs text-white/30">04 / FACILITIES</span>
            </div>

            <h2 className="font-heading text-6xl font-extrabold uppercase leading-[0.85] text-white sm:text-7xl lg:text-8xl">
              BUILT TO
              <br />
              <span className="text-cyan">PERFORM.</span>
            </h2>
          </motion.div>

          <motion.p
            variants={reveal}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ delay: 0.15 }}
            className="max-w-md text-sm leading-8 text-white/50 lg:justify-self-end"
          >
            The right environment makes a difference. Explore the spaces and
            facilities designed to support your fitness journey.
          </motion.p>
        </div>

        {/* Facilities grid */}
        <div className="grid gap-5 md:grid-cols-2">
          {facilities.map((facility, index) => {
            const Icon = facility.icon;

            return (
              <motion.article
                key={facility.number}
                initial={{ opacity: 0, y: 45 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.8,
                  delay: 0.12 * index,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className={`group relative overflow-hidden bg-[#111923] ${
                  facility.size === "large"
                    ? "h-[390px] sm:h-[460px]"
                    : "h-[340px] sm:h-[460px]"
                }`}
              >
                <img
                  src={facility.image}
                  alt={facility.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#05080D] via-[#05080D]/35 to-transparent" />

                <span className="absolute left-6 top-6 font-heading text-3xl font-bold text-white/60">
                  {facility.number}
                </span>

                <div className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 group-hover:border-energy group-hover:bg-energy group-hover:text-dark">
                  <Icon className="text-lg" />
                </div>

                <div className="absolute bottom-0 left-0 w-full p-6 sm:p-9">
                  <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-cyan">
                    Fitness Factory Gym
                  </p>

                  <h3 className="font-heading text-4xl font-bold uppercase text-white sm:text-5xl">
                    {facility.title}
                  </h3>

                  <p className="mt-3 max-w-sm text-sm leading-7 text-white/60">
                    {facility.description}
                  </p>

                  <div className="mt-5 h-[2px] w-12 bg-energy transition-all duration-500 group-hover:w-24 group-hover:bg-cyan" />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          variants={reveal}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ delay: 0.6 }}
          className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center"
        >
          <p className="font-heading text-2xl font-bold uppercase text-white sm:text-3xl">
            YOUR FITNESS. <span className="text-energy">YOUR SPACE.</span>
          </p>

          <a
            href="#contact"
            className="group inline-flex items-center gap-4 rounded-full bg-energy px-7 py-4 text-xs font-extrabold uppercase tracking-wider text-dark transition-all duration-300 hover:bg-cyan"
          >
            Visit Our Gym
            <FaArrowUpRightFromSquare className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
