import { motion } from "framer-motion";

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-dark px-4 py-28 text-white">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-energy/10 blur-[130px]" />
        <div className="absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-cyan/10 blur-[130px]" />

        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.12]"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=1920')",
          }}
        />

        <div className="absolute inset-0 bg-dark/85" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 w-full max-w-lg"
      >
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-energy/50 bg-white shadow-[0_0_35px_rgba(255,138,0,0.15)]">
            <img
              src="/fitnessfactorylogo.png"
              alt="Fitness Factory"
              className="h-full w-full object-contain p-1"
            />
          </div>

          <p className="mb-2 font-body text-xs font-bold tracking-[0.35em] text-energy">
            FITNESS FACTORY GYM
          </p>

          <h1 className="font-heading text-5xl font-bold uppercase sm:text-6xl">
            {title}
          </h1>

          <p className="mt-3 font-body text-sm text-muted">{subtitle}</p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#0B121C]/90 p-6 shadow-2xl backdrop-blur-2xl sm:p-9">
          {children}
        </div>

        <p className="mt-6 text-center font-body text-xs text-muted">
          TRAIN HARD. STAY FIT. LIVE STRONG.
        </p>
      </motion.div>
    </main>
  );
}
