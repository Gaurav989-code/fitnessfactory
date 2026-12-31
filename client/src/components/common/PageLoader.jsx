import { useEffect } from "react";
import { motion } from "framer-motion";

const PageLoader = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete?.();
    }, 1800);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[9999] flex min-h-screen items-center justify-center overflow-hidden bg-[#080808]"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF8A00]/10 blur-[120px]" />

        <div className="absolute left-[15%] top-[20%] h-40 w-40 rounded-full bg-[#00C8FF]/10 blur-[100px]" />

        <div className="absolute bottom-[10%] right-[15%] h-40 w-40 rounded-full bg-[#FF8A00]/10 blur-[100px]" />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Animated rings */}
        <div className="relative mb-10 flex h-32 w-32 items-center justify-center">
          <motion.div
            className="absolute inset-0 rounded-full border border-[#FF8A00]/20"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />

          <motion.div
            className="absolute inset-3 rounded-full border-2 border-transparent border-t-[#FF8A00] border-r-[#00C8FF]/70"
            animate={{ rotate: -360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />

          <motion.div
            className="absolute inset-7 rounded-full border border-[#00C8FF]/30"
            animate={{ scale: [1, 1.12, 1], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-[#FF8A00]/40 bg-[#111111] p-3 shadow-[0_0_30px_rgba(255,138,0,0.2)]"
          >
            <img
              src="/fitnessfactorylogo.png"
              alt="Fitness Factory Gym"
              width="80"
              height="80"
              fetchPriority="high"
              className="h-full w-full rounded-full object-contain"
            />
          </motion.div>

          {/* Orbiting dot */}
          <motion.div
            className="absolute left-1/2 top-0 h-2.5 w-2.5 rounded-full bg-[#00C8FF] shadow-[0_0_15px_#00C8FF]"
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "0px 64px" }}
          />
        </div>

        {/* Brand */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-3xl font-black tracking-[0.12em] text-white sm:text-4xl">
            FITNESS <span className="text-[#FF8A00]">FACTORY</span>
          </h1>

          <p className="mt-2 text-xs font-semibold tracking-[0.45em] text-white/40">
            GYM
          </p>
        </motion.div>

        {/* Loading bar */}
        <div className="mt-10 h-[3px] w-48 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#FF8A00] to-[#00C8FF]"
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <motion.p
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="mt-5 text-[10px] font-semibold tracking-[0.3em] text-white/40"
        >
          PREPARING YOUR EXPERIENCE
        </motion.p>
      </div>
    </motion.div>
  );
};

export default PageLoader;
