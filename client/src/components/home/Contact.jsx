import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaClock,
  FaDumbbell,
  FaLocationDot,
  FaPhone,
  FaWhatsapp,
  FaArrowUpRightFromSquare,
  FaInstagram,
} from "react-icons/fa6";

import { FaCheckCircle } from "react-icons/fa";

// ========================================
// GYM CONTACT DETAILS
// ========================================

const PHONE_PRIMARY = "07756858520";
const PHONE_SECONDARY = "7774804883";
const WHATSAPP_NUMBER = "917756858520";

const ADDRESS =
  "Deepraj Complex, New, Navin Nagar Rd, Opp. Kute Hospital, Bagvan Pura, Sangamner, Maharashtra 422605";

// Exact Google Maps location CID from the gym listing
const GOOGLE_MAPS_URL = "https://www.google.com/maps?cid=3941621516455816008";

const MAP_EMBED_URL =
  "https://maps.google.com/maps?hl=en&z=17&output=embed&cid=3941621516455816008";

// ========================================
// ANIMATION SETTINGS
// ========================================

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#101923] px-4 py-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-slate-500 focus:border-[#00C8FF] focus:ring-2 focus:ring-[#00C8FF]/10";

// ========================================
// CONTACT ITEMS
// ========================================

const contactItems = [
  {
    icon: FaPhone,
    label: "Primary Contact",
    value: "077568 58520",
    description: "Call us for membership enquiries",
    href: `tel:+91${PHONE_PRIMARY.replace(/^0/, "")}`,
  },
  {
    icon: FaPhone,
    label: "Alternative Contact",
    value: "77748 04883",
    description: "We're happy to help",
    href: `tel:+91${PHONE_SECONDARY}`,
  },
  {
    icon: FaLocationDot,
    label: "Our Location",
    value: "Sangamner, Maharashtra",
    description: "Deepraj Complex, Bagvan Pura",
    href: GOOGLE_MAPS_URL,
  },
];

// Update with actual timings before publishing.
const openingHours = [
  {
    day: "Monday – Saturday",
    time: "Confirm timings",
  },
  {
    day: "Sunday",
    time: "Confirm timings",
  },
];

// ========================================
// CONTACT COMPONENT
// ========================================

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    goal: "Muscle Building",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  // FORM INPUT HANDLER
  const handleChange = (e) => {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));

    setSubmitted(false);
  };

  // WHATSAPP SUBMISSION
  const handleSubmit = (e) => {
    e.preventDefault();

    const message = [
      "Hello Fitness Factory Gym!",
      "",
      "I am interested in joining your gym.",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Fitness Goal: ${form.goal}`,
      `Message: ${form.message || "Please share your membership details."}`,
    ].join("\n");

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-[#05080D] py-20 sm:py-24 lg:py-32"
    >
      {/* BACKGROUND GLOWS */}

      <div className="pointer-events-none absolute -left-52 top-40 h-[450px] w-[450px] rounded-full bg-[#FF8A00]/10 blur-[150px]" />

      <div className="pointer-events-none absolute -right-52 bottom-20 h-[450px] w-[450px] rounded-full bg-[#00C8FF]/10 blur-[150px]" />

      <div className="container-main relative z-10">
        {/* ========================================
            SECTION INTRO
        ======================================== */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-14 max-w-3xl md:mb-20"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#FF8A00]" />

            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#00C8FF]">
              Get In Touch
            </span>
          </div>

          <h2 className="font-heading text-5xl font-extrabold uppercase leading-[0.95] text-white sm:text-6xl md:text-7xl lg:text-8xl">
            Let's Make
            <br />
            <span className="text-[#FF8A00]">You Stronger.</span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-[#A3B0BD] md:text-base">
            Every transformation starts with one decision. Connect with Fitness
            Factory Gym and take your first step towards a stronger, healthier
            lifestyle.
          </p>
        </motion.div>

        {/* ========================================
            CONTACT + FORM
        ======================================== */}

        <div className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          {/* LEFT CONTACT PANEL */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0B121B] p-6 sm:p-8 lg:p-10"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#FF8A00]/10 blur-[100px]" />

            <div className="relative">
              {/* BRAND */}

              <div className="mb-10 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FF8A00]/10 text-2xl text-[#FF8A00]">
                  <FaDumbbell />
                </div>

                <div>
                  <h3 className="font-heading text-2xl font-extrabold uppercase text-white sm:text-3xl">
                    FITNESS FACTORY
                  </h3>

                  <p className="mt-1 text-[10px] font-bold tracking-[0.25em] text-[#00C8FF]">
                    TRAIN HARD. STAY FIT. LIVE STRONG.
                  </p>
                </div>
              </div>

              {/* CONTACT INFORMATION */}

              <div className="space-y-4">
                {contactItems.map((item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target={index === 2 ? "_blank" : undefined}
                    rel={index === 2 ? "noopener noreferrer" : undefined}
                    variants={fadeUp}
                    className="group flex items-center gap-4 rounded-2xl border border-white/5 bg-[#101923] p-4 transition-all duration-300 hover:border-[#00C8FF]/40 hover:bg-[#111F2B]"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#00C8FF]/10 text-lg text-[#00C8FF] transition-all duration-300 group-hover:bg-[#FF8A00]/10 group-hover:text-[#FF8A00]">
                      <item.icon />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#00C8FF]">
                        {item.label}
                      </p>

                      <p className="break-words font-heading text-xl font-bold text-white transition-colors group-hover:text-[#FF8A00]">
                        {item.value}
                      </p>

                      <p className="mt-1 text-xs text-[#A3B0BD]">
                        {item.description}
                      </p>
                    </div>

                    <FaArrowUpRightFromSquare className="shrink-0 text-xs text-slate-500 transition-colors group-hover:text-[#00C8FF]" />
                  </motion.a>
                ))}
              </div>

              {/* DIVIDER */}

              <div className="my-8 h-px bg-white/10" />

              {/* OPENING HOURS */}

              <div>
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF8A00]/10 text-[#FF8A00]">
                    <FaClock />
                  </div>

                  <h4 className="font-heading text-xl font-bold uppercase text-white">
                    Opening Hours
                  </h4>
                </div>

                <div className="space-y-4">
                  {openingHours.map((item) => (
                    <div
                      key={item.day}
                      className="flex items-center justify-between gap-4 text-sm"
                    >
                      <span className="text-[#A3B0BD]">{item.day}</span>

                      <span className="text-right font-semibold text-white">
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* WHATSAPP CTA */}

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 flex w-full items-center justify-center gap-3 rounded-xl bg-[#00C8FF] px-6 py-4 text-sm font-extrabold uppercase tracking-wider text-[#05080D] transition-all duration-300 hover:bg-[#FF8A00]"
              >
                <FaWhatsapp className="text-xl" />
                Chat With Us
                <FaArrowRight />
              </a>
            </div>
          </motion.div>

          {/* RIGHT ENQUIRY FORM */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: 0.12 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0B121B] p-6 sm:p-8 lg:p-10"
          >
            <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-[#00C8FF]/10 blur-[100px]" />

            <div className="relative">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#FF8A00]">
                Membership Enquiry
              </p>

              <h3 className="font-heading text-4xl font-extrabold uppercase leading-[1.05] text-white sm:text-5xl">
                Start Your
                <br />
                <span className="text-[#00C8FF]">Transformation.</span>
              </h3>

              <p className="mb-8 mt-5 text-sm leading-7 text-[#A3B0BD]">
                Fill in your details and send us an enquiry. Our team will
                connect with you on WhatsApp.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* NAME */}

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-300">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    className={inputClass}
                    required
                  />
                </div>

                {/* PHONE */}

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-300">
                    Mobile Number *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter your mobile number"
                    autoComplete="tel"
                    inputMode="numeric"
                    pattern="[0-9+\-\s]{10,16}"
                    title="Enter a valid phone number"
                    className={inputClass}
                    required
                  />
                </div>

                {/* GOAL */}

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-300">
                    Fitness Goal
                  </label>

                  <select
                    name="goal"
                    value={form.goal}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option>Muscle Building</option>
                    <option>Weight Loss</option>
                    <option>Strength Training</option>
                    <option>General Fitness</option>
                    <option>Personal Training</option>
                    <option>Other</option>
                  </select>
                </div>

                {/* MESSAGE */}

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-300">
                    Message
                  </label>

                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your fitness goals..."
                    rows={4}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* SUBMIT */}

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#FF8A00] px-6 py-4 text-sm font-extrabold uppercase tracking-wider text-[#05080D] transition-all duration-300 hover:bg-[#00C8FF] hover:shadow-[0_0_30px_rgba(0,200,255,0.15)]"
                >
                  <FaWhatsapp className="text-xl" />
                  Send Enquiry
                  <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                </button>

                {submitted && (
                  <p className="flex items-center gap-2 text-xs text-[#00C8FF]">
                    <FaCheckCircle />
                    WhatsApp opened. Please send your enquiry there.
                  </p>
                )}
              </form>
            </div>
          </motion.div>
        </div>

        {/* ========================================
            FULL WIDTH LOCATION SECTION
        ======================================== */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-[#0B121B]"
        >
          {/* LOCATION HEADER */}

          <div className="flex flex-col gap-5 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FF8A00]/10 text-xl text-[#FF8A00]">
                <FaLocationDot />
              </div>

              <div className="min-w-0">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#FF8A00] sm:text-xs">
                  Find Your Fitness Destination
                </p>

                <h3 className="font-heading text-3xl font-bold uppercase text-white sm:text-4xl">
                  Visit Our Gym
                </h3>

                <p className="mt-3 max-w-2xl break-words text-sm leading-6 text-[#A3B0BD]">
                  {ADDRESS}
                </p>
              </div>
            </div>

            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full shrink-0 items-center justify-center gap-3 rounded-full border border-[#00C8FF]/40 px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#00C8FF] transition-all duration-300 hover:bg-[#00C8FF] hover:text-[#05080D] sm:w-fit"
            >
              Get Directions
              <FaArrowUpRightFromSquare />
            </a>
          </div>

          {/* MAP */}

          <div className="relative h-[280px] min-h-[280px] w-full overflow-hidden rounded-b-2xl bg-[#111C28] sm:h-[380px] md:h-[450px] lg:h-[500px]">
            <iframe
              title="Fitness Factory Gym - Sangamner Location"
              src={MAP_EMBED_URL}
              style={{ width: "100%", height: "100%", border: 0 }}
              className="absolute inset-0 block !h-full !w-full"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.div>

        {/* ========================================
            BOTTOM BRAND MESSAGE
        ======================================== */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-16 flex flex-col items-center text-center"
        >
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#FF8A00]/20 bg-[#FF8A00]/10 text-2xl text-[#FF8A00]">
            <FaDumbbell />
          </div>

          <h3 className="font-heading text-3xl font-extrabold uppercase text-white sm:text-4xl">
            Your Transformation
            <span className="text-[#FF8A00]"> Starts Here.</span>
          </h3>

          <p className="mt-3 text-xs font-semibold tracking-[0.25em] text-[#A3B0BD]">
            FITNESS FACTORY GYM · SANGAMNER
          </p>
        </motion.div>
      </div>
    </section>
  );
}
