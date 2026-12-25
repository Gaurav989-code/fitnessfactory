import { motion } from "framer-motion";
import { FaArrowLeft, FaHouse, FaDumbbell } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <section
      className="relative min-h-screen overflow-hidden
      flex items-center justify-center bg-dark px-5 py-24"
    >
      {/* Background Glow */}
      <div
        className="absolute -top-40 -left-40
        h-96 w-96 rounded-full bg-energy/10
        blur-[120px]"
      />

      <div
        className="absolute -bottom-40 -right-40
        h-96 w-96 rounded-full bg-energy/10
        blur-[120px]"
      />

      {/* Background Grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#00c8ff 1px, transparent 1px), linear-gradient(90deg, #00c8ff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mx-auto w-full max-w-2xl
          text-center"
      >
        {/* Icon */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mx-auto mb-8 flex h-20 w-20
            items-center justify-center rounded-2xl
            border border-energy/30 bg-energy/10"
        >
          <FaDumbbell className="text-3xl text-energy" />
        </motion.div>

        {/* 404 */}
        <h1
          className="font-heading text-[120px]
          font-black leading-none tracking-tight
          text-gradient sm:text-[180px]"
        >
          404
        </h1>

        {/* Heading */}
        <h2
          className="mt-5 font-heading
          text-3xl font-bold uppercase tracking-wide
          text-white sm:text-5xl"
        >
          Looks Like You're
          <span className="block text-energy">Off Track!</span>
        </h2>

        {/* Description */}
        <p
          className="mx-auto mt-5 max-w-md
          text-sm leading-7 text-muted sm:text-base"
        >
          This page couldn't be found. Looks like you've taken a wrong turn.
          Let's get you back to Fitness Factory Gym.
        </p>

        {/* Buttons */}
        <div
          className="mt-9 flex flex-wrap
          justify-center gap-4"
        >
          <Link
            to="/"
            className="group inline-flex items-center
              gap-3 rounded-full bg-energy
              px-7 py-4 text-sm font-bold
              text-dark transition-all duration-300
              hover:-translate-y-1 hover:bg-energy-light
              hover:shadow-[0_0_30px_rgba(0,200,255,0.25)]"
          >
            <FaHouse />
            Back To Home
          </Link>

          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-3
              rounded-full border border-white/20
              px-7 py-4 text-sm font-semibold
              text-white transition-all duration-300
              hover:border-energy hover:text-energy"
          >
            <FaArrowLeft />
            Go Back
          </button>
        </div>

        {/* Footer Label */}
        <div
          className="mt-16 flex items-center
          justify-center gap-3"
        >
          <span className="h-px w-8 bg-energy/50" />

          <span
            className="text-[10px] font-bold
            uppercase tracking-[0.3em] text-gray-500"
          >
            Fitness Factory Gym · Sangamner
          </span>

          <span className="h-px w-8 bg-energy/50" />
        </div>
      </motion.div>
    </section>
  );
}
