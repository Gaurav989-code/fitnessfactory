import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaDumbbell,
  FaBolt,
  FaHeart,
  FaPlay,
  FaArrowDown,
} from "react-icons/fa6";

const highlights = [
  {
    icon: FaDumbbell,
    title: "Modern",
    subtitle: "Equipment",
  },
  {
    icon: FaBolt,
    title: "Expert",
    subtitle: "Training",
  },
  {
    icon: FaHeart,
    title: "Healthy",
    subtitle: "Lifestyle",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-dark"
    >
      {/* Optimized Hero Background Image */}

      <img
        src="https://images.pexels.com/photos/38055044/pexels-photo-38055044/free-photo-of-intense-gym-workout-with-dumbbells.jpeg?auto=compress&cs=tinysrgb&w=1920"
        srcSet="
    https://images.pexels.com/photos/38055044/pexels-photo-38055044/free-photo-of-intense-gym-workout-with-dumbbells.jpeg?auto=compress&cs=tinysrgb&w=768 768w,
    https://images.pexels.com/photos/38055044/pexels-photo-38055044/free-photo-of-intense-gym-workout-with-dumbbells.jpeg?auto=compress&cs=tinysrgb&w=1280 1280w,
    https://images.pexels.com/photos/38055044/pexels-photo-38055044/free-photo-of-intense-gym-workout-with-dumbbells.jpeg?auto=compress&cs=tinysrgb&w=1920 1920w
  "
        sizes="100vw"
        alt="Fitness Factory Gym workout area"
        aria-hidden="true"
        width="1920"
        height="1280"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-black/30" />

      {/* Orange Ambient Light */}
      <div className="absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-energy/20 blur-[140px]" />

      {/* Decorative Line */}
      <div className="absolute right-[12%] top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-energy/40 to-transparent lg:block" />

      {/* Content */}
      <div className="container-padding relative z-10 mx-auto w-full pb-20 pt-32">
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.15 }}
          className="max-w-4xl"
        >
          {/* Eyebrow */}
          <motion.div
            variants={fadeUp}
            className="mb-7 flex items-center gap-3"
          >
            <span className="h-[2px] w-10 bg-[#00c8ff]" />
            <span className="text-xs font-bold uppercase tracking-[0.35em] text-[#00c8ff] sm:text-sm">
              Fitness Factory Gym.
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={fadeUp}
            className="font-heading text-7xl font-black uppercase leading-[0.82] tracking-tight sm:text-8xl md:text-[110px] lg:text-[135px]"
          >
            <span className="block text-[#ff8a00]">Train Hard</span>
            <span className="block text-gradient">Stay Fit</span>
            <span className="block text-white">
              Live Strong<span className="text-energy">.</span>
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            className="mt-8 max-w-lg text-sm leading-7 text-gray-300 sm:text-base"
          >
            Build strength, improve endurance and transform your lifestyle with
            professional guidance and modern fitness facilities at{" "}
            <span className="font-bold text-[#00c8ff]">
              Fitness Factory Gym, Sangamner.
            </span>
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="group flex items-center gap-4 rounded-full bg-[#00c8ff] px-7 py-4 text-sm font-bold text-black! transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_0_35px_rgba(255,138,0,0.35)]"
            >
              Get Started
              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#about"
              className="group flex items-center gap-3 rounded-full border border-white/30 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-energy hover:text-energy"
            >
              <FaPlay className="text-xs" />
              Explore More
            </a>
          </motion.div>

          {/* Highlights */}
          <motion.div
            variants={fadeUp}
            className="mt-16 flex flex-wrap gap-7 sm:gap-10"
          >
            {highlights.map((item) => (
              <div key={item.title} className="flex items-center gap-3">
                <item.icon className="text-2xl text-[#00c8ff]" />
                <div>
                  <p className="text-sm font-bold text-white">{item.title}</p>
                  <p className="text-xs text-gray-400">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Side Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-12 right-8 z-10 hidden flex-col items-center gap-3 text-gray-400 lg:flex"
      >
        <span className="text-[9px] font-semibold uppercase tracking-[0.35em] [writing-mode:vertical-rl]">
          Scroll to Explore
        </span>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <FaArrowDown className="text-energy" />
        </motion.div>
      </motion.a>

      {/* Bottom Orange Line */}
      <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-energy to-transparent" />
    </section>
  );
};

export default Hero;
