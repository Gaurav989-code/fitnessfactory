import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

const trainers = [
  {
    name: "Strength Coach",
    role: "STRENGTH & CONDITIONING",
    image:
      "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=900&q=85",
    number: "01",
  },
  {
    name: "Fitness Coach",
    role: "PERSONAL TRAINING",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=85",
    number: "02",
  },
  {
    name: "Workout Coach",
    role: "FITNESS & WELLNESS",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=85",
    number: "03",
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

export default function Trainers() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  return (
    <section
      id="trainers"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#05080D] py-24 sm:py-28 lg:py-36"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-cyan/10 blur-[150px]" />

      <div className="container-main relative z-10">
        {/* Heading */}
        <div className="mb-14 grid gap-8 lg:mb-20 lg:grid-cols-[1fr_0.6fr] lg:items-end">
          <motion.div
            variants={reveal}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <div className="mb-6 flex items-center gap-4">
              <span className="h-[2px] w-12 bg-energy" />
              <span className="text-xs font-bold uppercase tracking-[0.35em] text-cyan">
                Meet The Team
              </span>
              <span className="text-xs text-white/30">03 / TRAINERS</span>
            </div>

            <h2 className="font-heading text-6xl font-extrabold uppercase leading-[0.85] text-white sm:text-7xl lg:text-8xl">
              TRAIN WITH
              <br />
              <span className="text-energy">PURPOSE.</span>
            </h2>
          </motion.div>

          <motion.p
            variants={reveal}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ delay: 0.15 }}
            className="max-w-md text-sm leading-8 text-white/50 lg:justify-self-end"
          >
            The right guidance can make every workout count. Find motivation,
            support and direction throughout your fitness journey.
          </motion.p>
        </div>

        {/* Trainer cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trainers.map((trainer, index) => (
            <motion.article
              key={trainer.number}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.15 + index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              <div className="relative h-[420px] overflow-hidden bg-[#111923] sm:h-[480px]">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-1000 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#05080D] via-[#05080D]/10 to-transparent" />

                <span className="absolute left-6 top-6 font-heading text-3xl font-bold text-white/60">
                  {trainer.number}
                </span>

                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <p className="mb-3 text-[10px] font-bold tracking-[0.25em] text-cyan">
                    {trainer.role}
                  </p>

                  <h3 className="font-heading text-4xl font-bold uppercase text-white">
                    {trainer.name}
                  </h3>

                  <div className="mt-4 h-[2px] w-12 bg-energy transition-all duration-500 group-hover:w-24 group-hover:bg-cyan" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          variants={reveal}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ delay: 0.6 }}
          className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center"
        >
          <p className="font-heading text-2xl font-bold uppercase text-white sm:text-3xl">
            YOUR GOALS. <span className="text-cyan">OUR GUIDANCE.</span>
          </p>

          <a
            href="#contact"
            className="group inline-flex items-center gap-4 rounded-full bg-energy px-7 py-4 text-xs font-extrabold uppercase tracking-wider text-dark transition-all duration-300 hover:bg-cyan"
          >
            Start Training
            <FaArrowUpRightFromSquare className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
