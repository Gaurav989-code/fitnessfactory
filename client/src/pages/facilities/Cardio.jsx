import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCheck,
  FaHeartPulse,
  FaPersonRunning,
  FaBicycle,
  FaFire,
  FaStopwatch,
  FaDumbbell,
  FaWhatsapp,
  FaBolt,
  FaLungs,
} from "react-icons/fa6";

const WHATSAPP_NUMBER = "917756858520";

const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello Fitness Factory Gym! I would like to know more about your cardio training facilities.",
)}`;

const cardioPrograms = [
  {
    number: "01",
    title: "Treadmill Training",
    description:
      "Improve cardiovascular endurance with walking, jogging and running sessions.",
    icon: FaPersonRunning,
    accent: "#FF8A00",
    points: [
      "Walking sessions",
      "Jogging workouts",
      "Incline training",
      "Running endurance",
    ],
  },
  {
    number: "02",
    title: "Cycling",
    description:
      "Enjoy low-impact cardio sessions that challenge your stamina and fitness.",
    icon: FaBicycle,
    accent: "#00C8FF",
    points: [
      "Steady cycling",
      "Resistance variations",
      "Endurance sessions",
      "Pace control",
    ],
  },
  {
    number: "03",
    title: "Cardio Conditioning",
    description:
      "Combine different cardio movements to develop stamina and overall conditioning.",
    icon: FaHeartPulse,
    accent: "#FF8A00",
    points: [
      "Structured cardio sessions",
      "Fitness conditioning",
      "Progressive intensity",
      "Recovery intervals",
    ],
  },
];

const benefits = [
  {
    icon: FaHeartPulse,
    title: "Heart Health",
    description: "Regular aerobic activity supports cardiovascular health.",
  },
  {
    icon: FaLungs,
    title: "Better Stamina",
    description: "Build your ability to sustain physical activity over time.",
  },
  {
    icon: FaFire,
    title: "Energy & Fitness",
    description:
      "Support general fitness and energy expenditure through movement.",
  },
  {
    icon: FaBolt,
    title: "Daily Performance",
    description: "Improve physical conditioning for everyday activities.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function Cardio() {
  return (
    <main className="overflow-hidden bg-[#05080D] text-white">
      {/* ========================================
          HERO
      ======================================== */}

      <section className="relative flex min-h-[650px] items-center overflow-hidden pt-28 sm:min-h-[720px] lg:min-h-[780px]">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2000&q=90"
          alt="Modern gym cardio training area"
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
                Fitness Factory Cardio
              </span>
            </div>

            <h1 className="font-heading text-6xl font-black uppercase leading-[0.9] sm:text-7xl md:text-8xl lg:text-9xl">
              Move More.
              <br />
              <span className="text-[#FF8A00]">Push Further.</span>
              <br />
              Feel Strong.
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
              Build endurance, improve stamina and make movement part of your
              lifestyle. Find your rhythm with cardio training at Fitness
              Factory Gym.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#FF8A00] px-7 py-4 text-sm font-extrabold uppercase text-[#05080D] transition-all hover:bg-[#00C8FF]"
              >
                Explore Cardio Training
                <FaArrowRight className="transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#cardio-programs"
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-4 text-sm font-bold uppercase text-white transition-colors hover:border-[#00C8FF] hover:text-[#00C8FF]"
              >
                Discover More
              </a>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-8 right-8 hidden text-right md:block">
          <p className="font-heading text-5xl font-black text-white/10">
            ENDURANCE
          </p>
          <p className="text-xs tracking-[0.3em] text-[#00C8FF]">
            KEEP MOVING FORWARD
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
              Build Your Endurance
            </p>

            <h2 className="font-heading text-5xl font-black uppercase leading-[0.95] sm:text-6xl md:text-7xl">
              Stronger
              <br />
              Heart.
              <br />
              <span className="text-[#00C8FF]">Stronger You.</span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-slate-400 sm:text-base">
              Cardio training gets your body moving and challenges your heart
              and lungs. Consistent aerobic activity can support cardiovascular
              health, stamina and general fitness.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Improve cardiovascular endurance",
                "Build stamina progressively",
                "Support everyday physical fitness",
                "Develop consistent workout habits",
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
              src="https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=1100&q=85"
              alt="Cardio workout in a gym"
              loading="lazy"
              className="relative h-[380px] w-full rounded-3xl object-cover sm:h-[480px]"
            />

            <div className="absolute -bottom-5 -left-3 rounded-2xl border border-white/10 bg-[#111C28] p-5 shadow-2xl sm:-left-7 sm:p-7">
              <FaHeartPulse className="mb-2 text-2xl text-[#FF8A00]" />
              <p className="font-heading text-2xl font-black uppercase">
                Stay Active.
              </p>
              <p className="text-xs text-slate-400">Keep Progressing.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================
          CARDIO PROGRAMS
      ======================================== */}

      <section id="cardio-programs" className="bg-[#0A111A] py-20 md:py-28">
        <div className="container-main">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14 max-w-2xl"
          >
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#00C8FF]">
              Find Your Rhythm
            </p>

            <h2 className="font-heading text-5xl font-black uppercase sm:text-6xl md:text-7xl">
              Train Your
              <br />
              <span className="text-[#FF8A00]">Way.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              Explore different cardio activities and choose sessions that match
              your current fitness level and goals.
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {cardioPrograms.map((program) => {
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
          BENEFITS
      ======================================== */}

      <section className="py-20 md:py-28">
        <div className="container-main">
          <div className="mb-14 text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#FF8A00]">
              Why Cardio Matters
            </p>

            <h2 className="font-heading text-5xl font-black uppercase sm:text-6xl md:text-7xl">
              Benefits That
              <br />
              <span className="text-[#00C8FF]">Go Beyond.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400">
              Cardio isn't just about the workout. It is about building a
              healthier and more active lifestyle.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="rounded-2xl border border-white/10 bg-[#0B121B] p-6 sm:p-7"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#00C8FF]/10 text-xl text-[#00C8FF]">
                    <Icon />
                  </div>

                  <h3 className="font-heading text-2xl font-bold uppercase">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================
          TRAINING ROUTINE
      ======================================== */}

      <section className="bg-[#0A111A] py-20 md:py-28">
        <div className="container-main grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#FF8A00]">
              Consistency Is Everything
            </p>

            <h2 className="font-heading text-5xl font-black uppercase leading-[0.95] sm:text-6xl md:text-7xl">
              Every Step
              <br />
              Counts.
              <br />
              <span className="text-[#00C8FF]">Keep Going.</span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-slate-400">
              Start with a manageable cardio routine and build gradually. Choose
              activities you enjoy, allow time for recovery and make consistency
              your priority.
            </p>

            <div className="mt-8 flex items-start gap-4 rounded-2xl border border-[#00C8FF]/20 bg-[#00C8FF]/5 p-5">
              <FaStopwatch className="mt-1 shrink-0 text-xl text-[#00C8FF]" />

              <p className="text-sm leading-7 text-slate-300">
                Your workout duration and intensity should suit your current
                fitness level. Increase activity progressively rather than
                rushing into intense sessions.
              </p>
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#FF8A00] px-7 py-4 text-sm font-extrabold uppercase text-[#05080D] transition-all hover:bg-[#00C8FF]"
            >
              Talk To Our Team
              <FaArrowRight />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=1100&q=85"
              alt="Fitness cardio training"
              loading="lazy"
              className="h-[380px] w-full rounded-3xl object-cover sm:h-[470px]"
            />
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-[#05080D]/60 to-transparent" />
          </motion.div>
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
            Take The First Step
          </p>

          <h2 className="font-heading text-5xl font-black uppercase sm:text-6xl md:text-7xl">
            Move Your
            <span className="text-[#FF8A00]"> Limits.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-slate-400">
            Visit Fitness Factory Gym and make cardio training part of your
            fitness journey.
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
