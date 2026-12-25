import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaCheck,
  FaDumbbell,
  FaLeaf,
  FaFire,
  FaAppleWhole,
  FaUtensils,
  FaWhatsapp,
} from "react-icons/fa6";
import { Link } from "react-router-dom";

const WHATSAPP_NUMBER = "917756858520";

const plans = [
  {
    number: "01",
    title: "Weight Loss",
    description:
      "Build healthier eating habits with balanced meals designed around your fitness goals.",
    icon: FaFire,
    accent: "#FF8A00",
    items: [
      "Balanced calorie intake",
      "Protein-rich food choices",
      "Indian meal suggestions",
      "Sustainable eating habits",
    ],
  },
  {
    number: "02",
    title: "Muscle Building",
    description:
      "Support muscle development with nutritious meals and adequate daily protein.",
    icon: FaDumbbell,
    accent: "#00C8FF",
    items: [
      "Protein-focused meals",
      "Carbohydrate balance",
      "Pre-workout nutrition",
      "Post-workout meal guidance",
    ],
  },
  {
    number: "03",
    title: "General Fitness",
    description:
      "Improve your everyday nutrition with practical and balanced meal planning.",
    icon: FaLeaf,
    accent: "#FF8A00",
    items: [
      "Balanced daily meals",
      "Fruit and vegetable intake",
      "Hydration guidance",
      "Healthy food habits",
    ],
  },
];

const mealExamples = [
  {
    time: "BREAKFAST",
    title: "Start Strong",
    description: "Poha, oats, eggs, milk or paneer.",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=85",
  },
  {
    time: "LUNCH",
    title: "Fuel Your Day",
    description: "Roti, dal, rice, vegetables and curd.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
  },
  {
    time: "EVENING",
    title: "Smart Snacking",
    description: "Fruit, sprouts, roasted chana or nuts.",
    image:
      "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=85",
  },
  {
    time: "DINNER",
    title: "Recover Better",
    description: "Paneer, dal, vegetables and roti.",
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

export default function CustomDietPlans() {
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hello Fitness Factory Gym! I would like to know more about your custom diet plans.",
  )}`;

  return (
    <main className="overflow-hidden bg-[#05080D] text-white">
      {/* HERO */}
      <section className="relative flex min-h-[650px] items-center overflow-hidden pt-28 sm:min-h-[720px] lg:min-h-[780px]">
        <img
          src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=2000&q=90"
          alt="Healthy nutritious meal"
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
              Eat Better.
              <br />
              <span className="text-[#FF8A00]">Train Better.</span>
              <br />
              Live Strong.
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
              Your nutrition should work with your training. Explore balanced,
              practical meal-planning guidance designed around your lifestyle
              and fitness goals.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#FF8A00] px-7 py-4 text-sm font-extrabold uppercase text-[#05080D] transition-all hover:bg-[#00C8FF]"
              >
                Get Your Diet Plan
                <FaArrowRight className="transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#diet-plans"
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-4 text-sm font-bold uppercase text-white transition-colors hover:border-[#00C8FF] hover:text-[#00C8FF]"
              >
                Explore Plans
              </a>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-8 right-8 hidden text-right md:block">
          <p className="font-heading text-5xl font-black text-white/10">
            NUTRITION
          </p>
          <p className="text-xs tracking-[0.3em] text-[#00C8FF]">
            FUEL YOUR POTENTIAL
          </p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="relative py-20 md:py-28">
        <div className="container-main grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#FF8A00]">
              Nutrition Matters
            </p>

            <h2 className="font-heading text-5xl font-black uppercase leading-[0.95] sm:text-6xl md:text-7xl">
              Your Results
              <br />
              Start With
              <br />
              <span className="text-[#00C8FF]">Your Plate.</span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-slate-400 sm:text-base">
              Exercise and nutrition work together. A balanced diet provides the
              energy, nutrients and recovery support needed to make progress
              towards your fitness goals.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Practical Indian food options",
                "Guidance based on your fitness goals",
                "Balanced and sustainable eating habits",
                "Nutrition that complements your workouts",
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
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1100&q=85"
              alt="Healthy balanced food"
              className="relative h-[380px] w-full rounded-3xl object-cover sm:h-[480px]"
              loading="lazy"
            />

            <div className="absolute -bottom-5 -left-3 rounded-2xl border border-white/10 bg-[#111C28] p-5 shadow-2xl sm:-left-7 sm:p-7">
              <FaAppleWhole className="mb-2 text-2xl text-[#FF8A00]" />
              <p className="font-heading text-2xl font-black uppercase">
                Eat Smart.
              </p>
              <p className="text-xs text-slate-400">Live Strong.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* DIET PLAN CATEGORIES */}
      <section id="diet-plans" className="bg-[#0A111A] py-20 md:py-28">
        <div className="container-main">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14 max-w-2xl"
          >
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#00C8FF]">
              Find Your Direction
            </p>

            <h2 className="font-heading text-5xl font-black uppercase sm:text-6xl md:text-7xl">
              Nutrition For
              <br />
              <span className="text-[#FF8A00]">Every Goal.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              Different fitness goals need different nutrition strategies. Start
              with the approach that matches your journey.
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan) => {
              const Icon = plan.icon;

              return (
                <motion.article
                  key={plan.number}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ y: -7 }}
                  className="group rounded-2xl border border-white/10 bg-[#101923] p-6 transition-colors hover:border-white/20 sm:p-8"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <span className="font-heading text-4xl font-black text-white/10">
                      {plan.number}
                    </span>

                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-2xl text-xl"
                      style={{
                        backgroundColor: `${plan.accent}15`,
                        color: plan.accent,
                      }}
                    >
                      <Icon />
                    </div>
                  </div>

                  <h3 className="font-heading text-3xl font-black uppercase">
                    {plan.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {plan.description}
                  </p>

                  <div className="my-7 h-px bg-white/10" />

                  <ul className="space-y-4">
                    {plan.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-sm text-slate-300"
                      >
                        <FaCheck className="shrink-0 text-xs text-[#00C8FF]" />
                        {item}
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

      {/* INDIAN MEAL IDEAS */}
      <section className="py-20 md:py-28">
        <div className="container-main">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#FF8A00]">
                Everyday Nutrition
              </p>

              <h2 className="font-heading text-5xl font-black uppercase sm:text-6xl md:text-7xl">
                Eat Local.
                <br />
                <span className="text-[#00C8FF]">Get Strong.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-slate-400">
              Healthy nutrition doesn't have to be complicated. Build balanced
              meals with familiar Indian foods.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {mealExamples.map((meal, index) => (
              <motion.div
                key={meal.time}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0B121B]"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={meal.image}
                    alt={meal.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#05080D]/80 to-transparent" />

                  <span className="absolute bottom-4 left-5 text-[10px] font-bold tracking-[0.25em] text-[#00C8FF]">
                    {meal.time}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="font-heading text-2xl font-bold uppercase">
                    {meal.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {meal.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#0A111A] py-20 md:py-28">
        <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-[#00C8FF]/10 blur-[120px]" />

        <div className="container-main relative z-10 text-center">
          <FaUtensils className="mx-auto mb-6 text-3xl text-[#FF8A00]" />

          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#00C8FF]">
            Take The First Step
          </p>

          <h2 className="font-heading text-5xl font-black uppercase sm:text-6xl md:text-7xl">
            Fuel Your
            <span className="text-[#FF8A00]"> Ambition.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-slate-400">
            Contact Fitness Factory Gym to discuss your fitness goals and
            available nutrition guidance.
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
