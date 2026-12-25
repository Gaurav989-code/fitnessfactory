import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaArrowRight,
  FaExpand,
  FaXmark,
  FaDumbbell,
  FaImages,
} from "react-icons/fa6";

const galleryImages = [
  {
    id: 1,
    category: "Training",
    title: "Strength In Motion",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85",
    className: "md:row-span-2",
  },
  {
    id: 2,
    category: "Equipment",
    title: "Built For Performance",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1000&q=85",
    className: "",
  },
  {
    id: 3,
    category: "Workout",
    title: "Push Your Limits",
    image:
      "https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?auto=format&fit=crop&w=1000&q=85",
    className: "",
  },
  {
    id: 4,
    category: "Fitness",
    title: "Every Rep Counts",
    image:
      "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=1000&q=85",
    className: "",
  },
  {
    id: 5,
    category: "Training",
    title: "Stronger Every Day",
    image:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1000&q=85",
    className: "",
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

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#05080D] py-20 sm:py-24 lg:py-32"
    >
      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute -left-48 top-40 h-96 w-96 rounded-full bg-[#FF8A00]/10 blur-[140px]" />
      <div className="pointer-events-none absolute -right-48 bottom-20 h-96 w-96 rounded-full bg-[#00C8FF]/10 blur-[140px]" />

      <div className="container-main relative z-10">
        {/* SECTION HEADING */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-14 flex flex-col justify-between gap-7 md:mb-16 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#FF8A00]" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#00C8FF]">
                Inside Fitness Factory
              </span>
            </div>

            <h2 className="font-heading text-5xl font-black uppercase leading-[0.95] sm:text-6xl md:text-7xl lg:text-8xl">
              More Than
              <br />
              <span className="text-[#FF8A00]">Just A Gym.</span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-[#A3B0BD] sm:text-base">
              Explore the energy, equipment and atmosphere of Fitness Factory
              Gym. Every workout is another opportunity to become stronger.
            </p>
          </div>

          <div className="flex items-center gap-3 text-sm font-semibold text-[#A3B0BD]">
            <FaImages className="text-xl text-[#FF8A00]" />
            <span>Our Gym Gallery</span>
          </div>
        </motion.div>

        {/* MASONRY GALLERY */}
        <div className="grid auto-rows-[190px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-5 md:grid-cols-3">
          {galleryImages.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: index * 0.08 }}
              onClick={() => setSelectedImage(item)}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#101923] text-left ${item.className}`}
              aria-label={`View ${item.title}`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#05080D]/90 via-[#05080D]/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6">
                <span className="mb-2 text-[9px] font-bold uppercase tracking-[0.22em] text-[#00C8FF] sm:text-[10px]">
                  {item.category}
                </span>

                <div className="flex items-end justify-between gap-2">
                  <h3 className="font-heading text-xl font-bold uppercase text-white sm:text-2xl">
                    {item.title}
                  </h3>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                    <FaExpand className="text-xs" />
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* BOTTOM CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/10 bg-[#0B121B] p-6 sm:flex-row sm:p-8"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FF8A00]/10 text-xl text-[#FF8A00]">
              <FaDumbbell />
            </div>

            <div>
              <h3 className="font-heading text-2xl font-bold uppercase text-white">
                Be Part Of The Energy.
              </h3>
              <p className="mt-1 text-xs text-[#A3B0BD]">
                Your fitness journey starts here.
              </p>
            </div>
          </div>

          <a
            href="https://wa.me/917756858520?text=Hello%20Fitness%20Factory%20Gym!%20I%20would%20like%20to%20know%20more%20about%20membership."
            target="_blank"
            rel="noreferrer"
            className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#FF8A00] px-7 py-4 text-xs font-extrabold uppercase tracking-wider text-[#05080D] transition-all hover:bg-[#00C8FF] sm:w-auto"
          >
            Join Our Gym
            <FaArrowRight className="transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>

      {/* IMAGE LIGHTBOX */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-[#0B121B]"
            >
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                aria-label="Close image"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition-colors hover:bg-[#FF8A00] hover:text-black"
              >
                <FaXmark />
              </button>

              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="max-h-[75vh] w-full object-contain"
              />

              <div className="p-5 sm:p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#00C8FF]">
                  {selectedImage.category}
                </p>
                <h3 className="mt-2 font-heading text-3xl font-bold uppercase text-white">
                  {selectedImage.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
