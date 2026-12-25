
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

const programs = [
  {
    number: "01",
    title: "Strength Training",
    subtitle: "BUILD YOUR POWER",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1000&q=85",
    description:
      "Develop strength, improve performance and push your physical limits.",
    accent: "text-energy",
  },
  {
    number: "02",
    title: "Muscle Building",
    subtitle: "SHAPE YOUR BODY",
    image:
      "https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?auto=format&fit=crop&w=1000&q=85",
    description:
      "Build muscle with focused workouts and consistent training.",
    accent: "text-cyan",
  },
  {
    number: "03",
    title: "Weight Loss",
    subtitle: "BECOME YOUR BEST",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=85",
    description:
      "Improve fitness, burn calories and work towards a healthier lifestyle.",
    accent: "text-energy",
  },
  {
    number: "04",
    title: "Cardio Training",
    subtitle: "BOOST YOUR ENDURANCE",
    image:
      "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1000&q=85",
    description:
      "Improve stamina and cardiovascular fitness through active training.",
    accent: "text-cyan",
  },
  {
    number: "05",
    title: "Personal Training",
    subtitle: "TRAIN WITH PURPOSE",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1000&q=85",
    description:
      "Get focused guidance and a workout approach around your goals.",
    accent: "text-energy",
  },
  {
    number: "06",
    title: "Functional Fitness",
    subtitle: "MOVE BETTER. FEEL STRONGER.",
    image:
      "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1000&q=85",
    description:
      "Build balance, mobility and strength for everyday movement.",
    accent: "text-cyan",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Programs() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.1,
  });

  return (
    <section
      id="programs"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#080D14] py-24 sm:py-28 lg:py-36"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-energy/10 blur-[150px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-cyan/10 blur-[150px]" />

      <div className="container-main relative z-10">

        {/* Heading */}
        <div className="mb-14 grid gap-8 lg:mb-20 lg:grid-cols-[1fr_0.55fr] lg:items-end">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <div className="mb-6 flex items-center gap-4">
              <span className="h-[2px] w-12 bg-energy" />
              <span className="text-xs font-bold uppercase tracking-[0.35em] text-cyan">
                Train Your Way
              </span>
              <span className="text-xs text-white/30">02 / PROGRAMS</span>
            </div>

            <h2 className="font-heading text-6xl font-extrabold uppercase leading-[0.85] text-white sm:text-7xl lg:text-8xl">
              FIND YOUR
              <br />
              <span className="text-energy">STRENGTH.</span>
            </h2>
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ delay: 0.15 }}
            className="max-w-md text-sm leading-8 text-white/50 lg:justify-self-end"
          >
            Whatever your fitness goal, discover a training program that
            challenges you, motivates you and helps you move forward.
          </motion.p>
        </div>

        {/* Program cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program, index) => (
            <motion.article
              key={program.number}
              initial={{ opacity: 0, y: 45 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.1 + index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -7 }}
              className="group relative min-h-[390px] overflow-hidden bg-[#111923] sm:min-h-[440px]"
            >
              {/* Image */}
              <img
                src={program.image}
                alt={program.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-65 transition-all duration-700 group-hover:scale-110 group-hover:opacity-85"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#05080D] via-[#05080D]/45 to-transparent" />

              {/* Number */}
              <span className="absolute left-6 top-6 font-heading text-3xl font-bold text-white/60">
                {program.number}
              </span>

              {/* Arrow */}
              <div className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 group-hover:border-energy group-hover:bg-energy group-hover:text-dark">
                <FaArrowUpRightFromSquare />
              </div>

              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className={`mb-3 text-[10px] font-extrabold tracking-[0.25em] ${program.accent}`}>
                  {program.subtitle}
                </p>

                <h3 className="font-heading text-3xl font-bold uppercase leading-none text-white sm:text-4xl">
                  {program.title}
                </h3>

                <div className="mt-4 h-[2px] w-10 bg-energy transition-all duration-500 group-hover:w-20 group-hover:bg-cyan" />

                <p className="mt-4 max-w-sm text-xs leading-6 text-white/60 sm:text-sm">
                  {program.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ delay: 0.7 }}
          className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center"
        >
          <p className="font-heading text-2xl font-bold uppercase text-white sm:text-3xl">
            READY TO START YOUR <span className="text-cyan">JOURNEY?</span>
          </p>

          <a
            href="#contact"
            className="group inline-flex items-center gap-4 rounded-full bg-energy px-7 py-4 text-xs font-extrabold uppercase tracking-wider text-dark transition-all duration-300 hover:bg-cyan"
          >
            Join The Gym
            <FaArrowUpRightFromSquare className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
