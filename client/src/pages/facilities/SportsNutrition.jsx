import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCheck,
  FaDumbbell,
  FaBolt,
  FaDroplet,
  FaAppleWhole,
  FaClock,
  FaWhatsapp,
  FaShieldHalved,
  FaPersonRunning,
} from "react-icons/fa6";

const WHATSAPP_NUMBER = "917756858520";

const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello Fitness Factory Gym! I would like to know more about sports nutrition guidance.",
)}`;

const nutritionTopics = [
  {
    number: "01",
    title: "Protein & Recovery",
    description:
      "Understand how protein supports muscle repair, recovery and everyday training.",
    icon: FaDumbbell,
    accent: "#FF8A00",
    points: [
      "Protein-rich food choices",
      "Daily protein requirements",
      "Post-workout nutrition",
      "Recovery meal ideas",
    ],
  },
  {
    number: "02",
    title: "Workout Energy",
    description:
      "Learn how balanced meals and carbohydrates help support training performance.",
    icon: FaBolt,
    accent: "#00C8FF",
    points: [
      "Pre-workout meal ideas",
      "Carbohydrate sources",
      "Workout energy support",
      "Meal timing guidance",
    ],
  },
  {
    number: "03",
    title: "Hydration",
    description:
      "Build practical hydration habits to support exercise and daily activity.",
    icon: FaDroplet,
    accent: "#FF8A00",
    points: [
      "Daily fluid intake",
      "Workout hydration",
      "Electrolyte awareness",
      "Hydration habits",
    ],
  },
];

const nutritionFoods = [
  {
    title: "Protein Sources",
    description: "Eggs, paneer, milk, curd, dal and chicken.",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Energy Foods",
    description: "Rice, oats, roti, bananas and potatoes.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Healthy Fats",
    description: "Nuts, seeds, peanuts and balanced cooking oils.",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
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

export default function SportsNutrition() {
  return (
    <main className="overflow-hidden bg-[#05080D] text-white">
      {/* ========================================
          HERO
      ======================================== */}

      <section className="relative flex min-h-[650px] items-center overflow-hidden pt-28 sm:min-h-[720px] lg:min-h-[780px]">
        <img
          src="https://images.unsplash.com/photo-1532384748853-8f54a8f476e2?auto=format&fit=crop&w=2000&q=90"
          alt="Athlete training in a gym"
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
                Fitness Factory Nutrition
              </span>
            </div>

            <h1 className="font-heading text-6xl font-black uppercase leading-[0.9] sm:text-7xl md:text-8xl lg:text-9xl">
              Fuel Your
              <br />
              <span className="text-[#FF8A00]">Performance.</span>
              <br />
              Build Strength.
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
              Train with purpose and support your body with the right nutrition.
              Explore practical sports nutrition guidance for energy, recovery
              and performance.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#FF8A00] px-7 py-4 text-sm font-extrabold uppercase text-[#05080D] transition-all hover:bg-[#00C8FF]"
              >
                Get Nutrition Guidance
                <FaArrowRight className="transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#nutrition-topics"
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-4 text-sm font-bold uppercase text-white transition-colors hover:border-[#00C8FF] hover:text-[#00C8FF]"
              >
                Explore Nutrition
              </a>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-8 right-8 hidden text-right md:block">
          <p className="font-heading text-5xl font-black text-white/10">
            PERFORMANCE
          </p>
          <p className="text-xs tracking-[0.3em] text-[#00C8FF]">
            FUEL YOUR POTENTIAL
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
              Nutrition Meets Training
            </p>

            <h2 className="font-heading text-5xl font-black uppercase leading-[0.95] sm:text-6xl md:text-7xl">
              Train Hard.
              <br />
              Recover
              <br />
              <span className="text-[#00C8FF]">Smarter.</span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-slate-400 sm:text-base">
              Sports nutrition is about giving your body the nutrients it needs
              to support training, recovery and everyday performance.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Understand your nutritional requirements",
                "Support muscle repair and recovery",
                "Build consistent hydration habits",
                "Make informed food and supplement choices",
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
              src="https://images.unsplash.com/photo-1532384748853-8f54a8f476e2?auto=format&fit=crop&w=1100&q=85"
              alt="Athlete working out"
              className="relative h-[380px] w-full rounded-3xl object-cover sm:h-[480px]"
              loading="lazy"
            />

            <div className="absolute -bottom-5 -left-3 rounded-2xl border border-white/10 bg-[#111C28] p-5 shadow-2xl sm:-left-7 sm:p-7">
              <FaBolt className="mb-2 text-2xl text-[#FF8A00]" />
              <p className="font-heading text-2xl font-black uppercase">
                Fuel Up.
              </p>
              <p className="text-xs text-slate-400">Perform Better.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================
          NUTRITION TOPICS
      ======================================== */}

      <section id="nutrition-topics" className="bg-[#0A111A] py-20 md:py-28">
        <div className="container-main">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14 max-w-2xl"
          >
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#00C8FF]">
              The Fundamentals
            </p>

            <h2 className="font-heading text-5xl font-black uppercase sm:text-6xl md:text-7xl">
              Build Your
              <br />
              <span className="text-[#FF8A00]">Foundation.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              Understand the essential parts of sports nutrition and how they
              complement your workout routine.
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {nutritionTopics.map((topic) => {
              const Icon = topic.icon;

              return (
                <motion.article
                  key={topic.number}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ y: -7 }}
                  className="group rounded-2xl border border-white/10 bg-[#101923] p-6 transition-colors hover:border-white/20 sm:p-8"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <span className="font-heading text-4xl font-black text-white/10">
                      {topic.number}
                    </span>

                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-2xl text-xl"
                      style={{
                        backgroundColor: `${topic.accent}15`,
                        color: topic.accent,
                      }}
                    >
                      <Icon />
                    </div>
                  </div>

                  <h3 className="font-heading text-3xl font-black uppercase">
                    {topic.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {topic.description}
                  </p>

                  <div className="my-7 h-px bg-white/10" />

                  <ul className="space-y-4">
                    {topic.points.map((point) => (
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
          FOOD SOURCES
      ======================================== */}

      <section className="py-20 md:py-28">
        <div className="container-main">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#FF8A00]">
                Everyday Food Choices
              </p>

              <h2 className="font-heading text-5xl font-black uppercase sm:text-6xl md:text-7xl">
                Real Food.
                <br />
                <span className="text-[#00C8FF]">Real Fuel.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-slate-400">
              A balanced nutrition routine can include familiar Indian foods.
              Choose variety and balance rather than relying on supplements
              alone.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {nutritionFoods.map((food, index) => (
              <motion.article
                key={food.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0B121B]"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={food.image}
                    alt={food.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#05080D]/70 to-transparent" />
                </div>

                <div className="p-6">
                  <h3 className="font-heading text-2xl font-bold uppercase">
                    {food.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {food.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          WORKOUT NUTRITION TIMING
      ======================================== */}

      <section className="bg-[#0A111A] py-20 md:py-28">
        <div className="container-main">
          <div className="mb-12 text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#00C8FF]">
              Plan Your Routine
            </p>

            <h2 className="font-heading text-5xl font-black uppercase sm:text-6xl md:text-7xl">
              Nutrition Around
              <br />
              <span className="text-[#FF8A00]">Your Workout.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400">
              Make thoughtful food and hydration choices before and after
              exercise.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                icon: FaAppleWhole,
                title: "Before Training",
                time: "PRE-WORKOUT",
                description:
                  "Choose a comfortable, balanced meal or snack with carbohydrates and some protein.",
              },
              {
                icon: FaBolt,
                title: "During Training",
                time: "WORKOUT",
                description:
                  "Drink water regularly. Longer or intense sessions may need additional hydration planning.",
              },
              {
                icon: FaClock,
                title: "After Training",
                time: "POST-WORKOUT",
                description:
                  "Have a balanced meal with protein and carbohydrates to support recovery.",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-2xl border border-white/10 bg-[#101923] p-7 text-center sm:p-9"
                >
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#00C8FF]/10 text-2xl text-[#00C8FF]">
                    <Icon />
                  </div>

                  <p className="mb-3 text-[10px] font-bold tracking-[0.25em] text-[#FF8A00]">
                    {item.time}
                  </p>

                  <h3 className="font-heading text-3xl font-black uppercase">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================
          SUPPLEMENT GUIDANCE
      ======================================== */}

      <section className="py-20 md:py-28">
        <div className="container-main grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=1100&q=85"
              alt="Sports nutrition products"
              loading="lazy"
              className="h-[350px] w-full rounded-3xl object-cover sm:h-[450px]"
            />
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-[#05080D]/50 to-transparent" />
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#FF8A00]">
              Make Informed Choices
            </p>

            <h2 className="font-heading text-5xl font-black uppercase leading-[0.95] sm:text-6xl md:text-7xl">
              Supplements
              <br />
              Are Not
              <br />
              <span className="text-[#00C8FF]">Everything.</span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-slate-400 sm:text-base">
              Supplements are not a replacement for balanced meals, adequate
              sleep and consistent training. Learn about products carefully and
              make informed choices based on your needs.
            </p>

            <div className="mt-7 flex items-start gap-4 rounded-2xl border border-[#00C8FF]/20 bg-[#00C8FF]/5 p-5">
              <FaShieldHalved className="mt-1 shrink-0 text-xl text-[#00C8FF]" />

              <p className="text-sm leading-7 text-slate-300">
                Check product quality, ingredients and suitability. Seek
                qualified medical or nutrition advice before using supplements
                if you have health concerns or take medication.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================
          FINAL CTA
      ======================================== */}

      <section className="relative overflow-hidden bg-[#0A111A] py-20 md:py-28">
        <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-[#00C8FF]/10 blur-[120px]" />

        <div className="container-main relative z-10 text-center">
          <FaPersonRunning className="mx-auto mb-6 text-3xl text-[#FF8A00]" />

          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#00C8FF]">
            Your Next Level Starts Here
          </p>

          <h2 className="font-heading text-5xl font-black uppercase sm:text-6xl md:text-7xl">
            Fuel Your
            <span className="text-[#FF8A00]"> Potential.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-slate-400">
            Connect with Fitness Factory Gym to discuss nutrition guidance that
            complements your training routine.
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
