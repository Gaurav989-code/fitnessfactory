import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCheck,
  FaDumbbell,
  FaFire,
  FaPersonRunning,
  FaBullseye,
  FaWeightHanging,
  FaUsers,
  FaWhatsapp,
  FaBolt,
  FaTrophy,
  FaClock,
} from "react-icons/fa6";

const WHATSAPP_NUMBER = "917756858520";

const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello Fitness Factory Gym! I would like to know more about your training programs.",
)}`;

const trainingPrograms = [
  {
    number: "01",
    title: "Strength Training",
    description:
      "Build strength and improve your physical performance through progressive resistance training.",
    icon: FaWeightHanging,
    accent: "#FF8A00",
    points: [
      "Free weight exercises",
      "Resistance training",
      "Strength development",
      "Progressive workouts",
    ],
  },
  {
    number: "02",
    title: "Muscle Building",
    description:
      "Work towards developing muscle through structured workouts, proper recovery and nutrition.",
    icon: FaDumbbell,
    accent: "#00C8FF",
    points: [
      "Muscle-focused workouts",
      "Training consistency",
      "Exercise technique",
      "Recovery guidance",
    ],
  },
  {
    number: "03",
    title: "Personal Training",
    description:
      "Get individual attention and exercise guidance based on your fitness level and goals.",
    icon: FaUsers,
    accent: "#FF8A00",
    points: [
      "Goal-oriented sessions",
      "Exercise guidance",
      "Training progression",
      "Technique improvement",
    ],
  },
  {
    number: "04",
    title: "Functional Fitness",
    description:
      "Improve movement, coordination, balance and strength for everyday activities.",
    icon: FaPersonRunning,
    accent: "#00C8FF",
    points: [
      "Bodyweight exercises",
      "Movement training",
      "Balance and coordination",
      "Overall conditioning",
    ],
  },
  {
    number: "05",
    title: "Weight Management",
    description:
      "Combine suitable exercise routines with healthy habits to work towards your weight goals.",
    icon: FaFire,
    accent: "#FF8A00",
    points: [
      "Structured workout plans",
      "Strength and cardio",
      "Activity progression",
      "Consistent fitness habits",
    ],
  },
  {
    number: "06",
    title: "Fitness Conditioning",
    description:
      "Develop overall fitness through a balanced combination of exercise and conditioning.",
    icon: FaBolt,
    accent: "#00C8FF",
    points: [
      "Full-body workouts",
      "Endurance development",
      "Mobility exercises",
      "Fitness progression",
    ],
  },
];

const trainingSteps = [
  {
    number: "01",
    title: "Know Your Goal",
    description:
      "Understand your current fitness level and decide what you want to achieve.",
  },
  {
    number: "02",
    title: "Build Your Routine",
    description:
      "Choose suitable exercises and create a consistent training schedule.",
  },
  {
    number: "03",
    title: "Train Consistently",
    description:
      "Focus on proper technique, gradual progress and adequate recovery.",
  },
  {
    number: "04",
    title: "Track Your Progress",
    description:
      "Review your performance and adjust your training as you improve.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

export default function Training() {
  return (
    <main className="overflow-hidden bg-[#05080D] text-white">
      {/* ========================================
          HERO
      ======================================== */}

      <section className="relative flex min-h-[650px] items-center overflow-hidden pt-28 sm:min-h-[720px] lg:min-h-[780px]">
        <img
          src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=2000&q=90"
          alt="Strength training in a modern gym"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#05080D] via-[#05080D]/90 to-[#05080D]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05080D] via-transparent to-[#05080D]/20" />

        <div className="container-main relative z-10 py-20">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#FF8A00]" />

              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#00C8FF]">
                Fitness Factory Training
              </span>
            </div>

            <h1 className="font-heading text-6xl font-black uppercase leading-[0.9] sm:text-7xl md:text-8xl lg:text-9xl">
              Build
              <br />
              <span className="text-[#FF8A00]">Your Strength.</span>
              <br />
              Own Your Power.
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
              Train with purpose. Build strength, develop muscle and improve
              your fitness with structured workouts and consistent training.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#FF8A00] px-7 py-4 text-sm font-extrabold uppercase text-[#05080D] transition-all hover:bg-[#00C8FF]"
              >
                Start Training
                <FaArrowRight className="transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#training-programs"
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-4 text-sm font-bold uppercase text-white transition-colors hover:border-[#00C8FF] hover:text-[#00C8FF]"
              >
                Explore Programs
              </a>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-8 right-8 hidden text-right md:block">
          <p className="font-heading text-5xl font-black text-white/10">
            DISCIPLINE
          </p>

          <p className="text-xs tracking-[0.3em] text-[#00C8FF]">
            STRONGER EVERY DAY
          </p>
        </div>
      </section>

      {/* ========================================
          INTRODUCTION
      ======================================== */}

      <section className="relative py-20 md:py-28">
        <div className="container-main grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#FF8A00]">
              More Than A Workout
            </p>

            <h2 className="font-heading text-5xl font-black uppercase leading-[0.95] sm:text-6xl md:text-7xl">
              Train With
              <br />
              Purpose.
              <br />
              <span className="text-[#00C8FF]">Grow Stronger.</span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-slate-400 sm:text-base">
              Every fitness journey is different. The right training routine
              helps you develop strength, improve movement and build healthy
              habits over time.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Training suited to your fitness level",
                "Focus on proper exercise technique",
                "Progressive and consistent workouts",
                "Balance between training and recovery",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#00C8FF]/10 text-xs text-[#00C8FF]">
                    <FaCheck />
                  </span>

                  <span className="text-sm text-slate-300">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-3 rounded-3xl border border-[#00C8FF]/20" />

            <img
              src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1100&q=85"
              alt="Gym strength workout"
              loading="lazy"
              className="relative h-[380px] w-full rounded-3xl object-cover sm:h-[480px]"
            />

            <div className="absolute -bottom-5 -left-3 rounded-2xl border border-white/10 bg-[#111C28] p-5 shadow-2xl sm:-left-7 sm:p-7">
              <FaTrophy className="mb-2 text-2xl text-[#FF8A00]" />

              <p className="font-heading text-2xl font-black uppercase">
                Stay Focused.
              </p>

              <p className="text-xs text-slate-400">Keep Getting Stronger.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================
          TRAINING PROGRAMS
      ======================================== */}

      <section id="training-programs" className="bg-[#0A111A] py-20 md:py-28">
        <div className="container-main">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14 max-w-2xl"
          >
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#00C8FF]">
              Find Your Training Style
            </p>

            <h2 className="font-heading text-5xl font-black uppercase sm:text-6xl md:text-7xl">
              Discover Your
              <br />
              <span className="text-[#FF8A00]">Strength.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              Explore different workout approaches and find a training style
              that works with your fitness goals.
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {trainingPrograms.map((program) => {
              const Icon = program.icon;

              return (
                <motion.article
                  key={program.number}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ y: -7 }}
                  className="group rounded-2xl border border-white/10 bg-[#101923] p-6 transition-colors hover:border-white/20 sm:p-8"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <span className="font-heading text-4xl font-black text-white/10">
                      {program.number}
                    </span>

                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-2xl text-xl"
                      style={{
                        backgroundColor: `${program.accent}15`,
                        color: program.accent,
                      }}
                    >
                      <Icon />
                    </div>
                  </div>

                  <h3 className="font-heading text-3xl font-black uppercase">
                    {program.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {program.description}
                  </p>

                  <div className="my-7 h-px bg-white/10" />

                  <ul className="space-y-4">
                    {program.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-3 text-sm text-slate-300"
                      >
                        <FaCheck className="shrink-0 text-xs text-[#00C8FF]" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-9 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-[#FF8A00] transition-colors hover:text-[#00C8FF]"
                  >
                    Enquire Now
                    <FaArrowRight />
                  </a>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================
          TRAINING PROCESS
      ======================================== */}

      <section className="py-20 md:py-28">
        <div className="container-main">
          <div className="mb-14 text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#FF8A00]">
              Your Fitness Journey
            </p>

            <h2 className="font-heading text-5xl font-black uppercase sm:text-6xl md:text-7xl">
              Progress
              <span className="text-[#00C8FF]"> With Purpose.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400">
              Build a routine, stay consistent and work towards your goals one
              workout at a time.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {trainingSteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative rounded-2xl border border-white/10 bg-[#0B121B] p-6 sm:p-7"
              >
                <span className="font-heading text-5xl font-black text-[#FF8A00]/20">
                  {step.number}
                </span>

                <h3 className="mt-6 font-heading text-2xl font-bold uppercase">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          TRAINING GALLERY
      ======================================== */}

      <section className="bg-[#0A111A] py-20 md:py-28">
        <div className="container-main">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#00C8FF]">
                Train. Improve. Repeat.
              </p>

              <h2 className="font-heading text-5xl font-black uppercase sm:text-6xl md:text-7xl">
                Built Through
                <br />
                <span className="text-[#FF8A00]">Discipline.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-slate-400">
              Every session is an opportunity to improve. Focus on technique,
              consistency and steady progress.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="col-span-2 overflow-hidden rounded-2xl sm:col-span-1"
            >
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=85"
                alt="Modern gym training area"
                loading="lazy"
                className="h-64 w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[420px]"
              />
            </motion.div>

            <div className="col-span-2 grid gap-3 sm:col-span-1 sm:gap-5">
              <motion.img
                initial={{ opacity: 0, x: 25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=85"
                alt="Strength training"
                loading="lazy"
                className="h-48 w-full rounded-2xl object-cover transition-transform duration-700 hover:scale-[1.02] sm:h-[200px]"
              />

              <motion.img
                initial={{ opacity: 0, x: 25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                src="https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?auto=format&fit=crop&w=900&q=85"
                alt="Gym workout equipment"
                loading="lazy"
                className="h-48 w-full rounded-2xl object-cover transition-transform duration-700 hover:scale-[1.02] sm:h-[200px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          FINAL CTA
      ======================================== */}

      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-[#00C8FF]/10 blur-[120px]" />

        <div className="container-main relative z-10 text-center">
          <FaDumbbell className="mx-auto mb-6 text-3xl text-[#FF8A00]" />

          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#00C8FF]">
            Make Your Move
          </p>

          <h2 className="font-heading text-5xl font-black uppercase sm:text-6xl md:text-7xl">
            Your Strength.
            <br />
            <span className="text-[#FF8A00]">Your Journey.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-slate-400">
            Start your training journey at Fitness Factory Gym. Connect with our
            team to learn about available programs.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-flex items-center justify-center gap-3 rounded-full bg-[#FF8A00] px-8 py-4 text-sm font-extrabold uppercase text-[#05080D] transition-all hover:bg-[#00C8FF]"
          >
            <FaWhatsapp className="text-xl" />
            Enquire On WhatsApp
            <FaArrowRight />
          </a>

          <div className="mt-8">
            <Link
              to="/"
              className="text-xs font-semibold uppercase tracking-widest text-slate-400 transition-colors hover:text-white"
            >
              ← Back to Fitness Factory
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
