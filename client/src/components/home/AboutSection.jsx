import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaDumbbell,
  FaAward,
  FaUsers,
  FaHeartPulse,
  FaCheck,
} from "react-icons/fa6";

const features = [
  {
    icon: FaDumbbell,
    title: "Modern Equipment",
    description:
      "Quality strength and cardio equipment for every fitness level.",
    color: "text-cyan",
  },
  {
    icon: FaAward,
    title: "Expert Guidance",
    description: "Supportive trainers to help you achieve your fitness goals.",
    color: "text-energy",
  },
  {
    icon: FaUsers,
    title: "All Fitness Levels",
    description: "A welcoming training environment for everyone.",
    color: "text-cyan",
  },
  {
    icon: FaHeartPulse,
    title: "Complete Wellness",
    description: "Training and recovery focused on a healthier lifestyle.",
    color: "text-energy",
  },
];

const stats = [
  { value: "2012", label: "Established" },
  { value: "4.9★", label: "Google Rating" },
  { value: "77+", label: "Google Reviews" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const float = {
  y: [0, -12, 0],
  transition: {
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut",
  },
};

const AboutSection = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-dark section-padding"
    >
      {/* BACKGROUND GLOW */}
      <motion.div
        animate={{
          x: [0, 25, 0],
          y: [0, -20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute
        -left-40 top-40 h-96 w-96 rounded-full
        bg-cyan/10 blur-[150px]"
      />

      <motion.div
        animate={{
          x: [0, -25, 0],
          y: [0, 20, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute
        -right-40 bottom-10 h-96 w-96 rounded-full
        bg-energy/10 blur-[150px]"
      />

      {/* FLOATING BACKGROUND RING */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear",
        }}
        className="pointer-events-none absolute
        right-[-100px] top-32 h-72 w-72
        rounded-full border border-cyan/10"
      />

      <div className="container-main relative z-10">
        {/* SECTION HEADER */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mb-16 max-w-2xl"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-energy" />

            <span
              className="text-xs font-bold uppercase
              tracking-[0.35em] text-cyan sm:text-sm"
            >
              About Fitness Factory
            </span>
          </div>

          <h2
            className="font-heading text-5xl font-black
            uppercase leading-[0.95] sm:text-6xl md:text-7xl"
          >
            MORE THAN A<span className="text-energy"> GYM.</span>
            <br />A STRONGER
            <span className="text-cyan"> YOU.</span>
          </h2>

          <p
            className="mt-6 max-w-xl text-sm
            leading-7 text-gray-400 sm:text-base"
          >
            Your fitness journey deserves the right environment, the right
            equipment and the right motivation. Welcome to Fitness Factory Gym,
            Sangamner.
          </p>
        </motion.div>

        {/* MAIN CONTENT */}
        <div
          className="grid items-center gap-14
          lg:grid-cols-2 lg:gap-16"
        >
          {/* LEFT IMAGE AREA */}
          <motion.div
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-[600px]"
          >
            {/* MAIN IMAGE */}
            <div
              className="relative overflow-hidden
              rounded-2xl border border-white/10"
            >
              <motion.img
                src="https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=1400"
                alt="Athlete training with weights in a gym"
                loading="lazy"
                initial={{ scale: 1.12 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-[420px] w-full object-cover
                  transition-transform duration-700
                  hover:scale-105 sm:h-[540px]"
              />

              {/* IMAGE OVERLAY */}
              <div
                className="absolute inset-0
                bg-gradient-to-t from-black/80
                via-transparent to-transparent"
              />

              {/* IMAGE CAPTION */}
              <div className="absolute bottom-7 left-7">
                <p
                  className="text-xs font-bold uppercase
                  tracking-[0.3em] text-cyan"
                >
                  Your Fitness Destination
                </p>

                <h3
                  className="mt-2 font-heading
                  text-4xl font-black uppercase text-white"
                >
                  Fitness Factory
                </h3>

                <p className="mt-1 text-sm text-gray-300">
                  Sangamner, Maharashtra
                </p>
              </div>
            </div>

            {/* FLOATING EXPERIENCE CARD */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              animate={float}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="absolute -bottom-7 -right-3
                rounded-2xl border border-cyan/30
                bg-dark-card p-5 shadow-2xl
                sm:-right-7 sm:p-7"
            >
              <p
                className="font-heading text-5xl
                font-black text-energy sm:text-6xl"
              >
                2012
              </p>

              <p
                className="mt-1 text-xs font-semibold
                uppercase tracking-wider text-gray-300"
              >
                Established
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Building stronger lifestyles
              </p>
            </motion.div>

            {/* DECORATIVE CORNER */}
            <motion.div
              animate={{ rotate: [0, 4, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-3 -top-3
              -z-10 h-28 w-28 rounded-tl-2xl
              border-l-2 border-t-2 border-energy
              sm:-left-5 sm:-top-5"
            />

            {/* FLOATING CYAN ORB */}
            <motion.div
              animate={{
                y: [0, -18, 0],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute
              -left-3 top-1/3 h-5 w-5 rounded-full
              bg-cyan shadow-[0_0_25px_rgba(0,200,255,0.7)]"
            />
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.12 }}
            className="pt-3 lg:pt-0"
          >
            <motion.div variants={fadeUp}>
              <span
                className="text-xs font-bold uppercase
                tracking-[0.3em] text-energy"
              >
                Who We Are
              </span>

              <h3
                className="mt-4 font-heading
                text-4xl font-black uppercase
                leading-tight text-white sm:text-5xl"
              >
                BUILD YOUR BODY.
                <br />
                <span className="text-cyan">BUILD YOUR CONFIDENCE.</span>
              </h3>

              <p
                className="mt-6 text-sm leading-8
                text-gray-400 sm:text-base"
              >
                Fitness Factory Gym is a fitness destination in Sangamner, built
                for people who want to become stronger, healthier and more
                confident. Since 2012, our focus has been on creating a
                motivating environment for strength training, cardio and overall
                fitness.
              </p>

              <p
                className="mt-4 text-sm leading-8
                text-gray-400 sm:text-base"
              >
                Whether your goal is fat loss, muscle gain, improved endurance
                or a healthier lifestyle, take the next step towards becoming
                your strongest self.
              </p>
            </motion.div>

            {/* FEATURES */}
            <div className="mt-9 grid gap-6 sm:grid-cols-2">
              {features.map((item, index) => (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  whileHover={{ y: -6 }}
                  className="group flex gap-4"
                >
                  <motion.div
                    animate={{
                      y: [0, -5, 0],
                    }}
                    transition={{
                      duration: 3 + index * 0.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.3,
                    }}
                    className={`flex h-12 w-12 shrink-0
                    items-center justify-center rounded-xl
                    border border-white/10 bg-dark-card
                    text-xl transition-all duration-300
                    group-hover:border-cyan/50
                    group-hover:bg-cyan/10 ${item.color}`}
                  >
                    <item.icon />
                  </motion.div>

                  <div>
                    <h4
                      className="text-sm font-bold
                      text-white transition-colors
                      group-hover:text-cyan"
                    >
                      {item.title}
                    </h4>

                    <p
                      className="mt-2 text-xs
                      leading-6 text-gray-500"
                    >
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div variants={fadeUp} className="mt-10">
              <a
                href="#programs"
                className="group inline-flex items-center
                  gap-4 rounded-full bg-cyan
                  px-7 py-4 text-sm font-bold
                  text-dark transition-all duration-300
                  hover:-translate-y-1 hover:bg-energy
                  hover:shadow-[0_0_30px_rgba(0,200,255,0.2)]"
              >
                Explore Our Programs
                <FaArrowRight
                  className="transition-transform
                  duration-300 group-hover:translate-x-1"
                />
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* BOTTOM STATS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-24 flex flex-row items-center
            justify-between gap-2 border-t border-white/10
            pt-10 sm:gap-5"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -6 }}
              className={`flex min-w-0 flex-1 flex-col
                items-center text-center ${
                  index !== 2 ? "sm:border-r sm:border-white/10" : ""
                }`}
            >
              <h3
                className={`font-heading text-3xl
                font-black sm:text-6xl ${
                  index === 1 ? "text-energy" : "text-cyan"
                }`}
              >
                {stat.value}
              </h3>

              <p
                className="mt-2 text-[9px] font-semibold
                uppercase tracking-wider text-gray-500
                sm:text-xs sm:tracking-[0.2em]"
              >
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
