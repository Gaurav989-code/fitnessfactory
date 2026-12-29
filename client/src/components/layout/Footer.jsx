import { motion } from "framer-motion";
import {
  FaDumbbell,
  FaArrowRight,
  FaPhone,
  FaLocationDot,
  FaWhatsapp,
  FaInstagram,
  FaArrowUp,
} from "react-icons/fa6";
import { Link } from "react-router-dom";

const PHONE_PRIMARY = "07756858520";
const PHONE_SECONDARY = "7774804883";
const WHATSAPP_NUMBER = "917756858520";

const INSTAGRAM_URL =
  "https://www.instagram.com/fitnessfactroygymsangamner?utm_source=ig_web_button_share_sheet&knvt=ZDNlZDc0MzIxNw==";

const navigationLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/#about" },
  { name: "Programs", href: "/#programs" },
  { name: "Trainers", href: "/#trainers" },
  { name: "Facilities", href: "/#facilities" },
  { name: "Gallery", href: "/#gallery" },
  { name: "Contact", href: "/#contact" },
];

const programLinks = [
  "Strength Training",
  "Muscle Building",
  "Weight Loss",
  "Cardio Training",
  "Personal Training",
  "Functional Fitness",
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#030609]">
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#FF8A00]/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-[#00C8FF]/10 blur-[130px]" />

      <div className="container-main relative z-10">
        {/* Top CTA */}
        <div className="flex flex-col justify-between gap-7 border-b border-white/10 py-12 md:flex-row md:items-center md:py-16">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#00C8FF]">
              Your Fitness Journey Starts Here
            </p>

            <h2 className="font-heading text-4xl font-extrabold uppercase leading-none text-white sm:text-5xl md:text-6xl">
              Ready To Become
              <br />
              <span className="text-[#FF8A00]">Stronger?</span>
            </h2>
          </div>

          <a
            href="/#contact"
            className="group inline-flex w-fit items-center gap-4 rounded-full bg-[#FF8A00] px-7 py-4 text-sm font-extrabold uppercase tracking-wider text-[#05080D] transition-all duration-300 hover:bg-[#00C8FF] hover:shadow-[0_0_30px_rgba(0,200,255,0.2)]"
          >
            Join Fitness Factory
            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        {/* Main footer */}
        <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1.1fr] lg:gap-10 lg:py-20">
          {/* Brand */}
          <div>
            <Link to="/" className="mb-6 inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FF8A00] text-xl text-[#05080D]">
                <FaDumbbell />
              </div>

              <div>
                <h3 className="font-heading text-2xl font-extrabold uppercase leading-none text-white">
                  FITNESS FACTORY
                </h3>
                <p className="mt-1 text-[10px] font-bold tracking-[0.25em] text-[#00C8FF]">
                  GYM & FITNESS
                </p>
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-7 text-[#A3B0BD]">
              Build strength, improve your fitness, and become the best version
              of yourself. Your transformation starts at Fitness Factory Gym.
            </p>

            <p className="mt-6 font-heading text-xl font-bold uppercase tracking-wider text-white">
              Train Hard.
              <span className="text-[#FF8A00]"> Stay Fit.</span>
              <br />
              <span className="text-[#00C8FF]">Live Strong.</span>
            </p>

            {/* Social links */}
            <div className="mt-7 flex items-center gap-3">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Fitness Factory Gym on WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#111C28] text-lg text-[#A3B0BD] transition-all duration-300 hover:border-[#00C8FF] hover:bg-[#00C8FF] hover:text-[#05080D]"
              >
                <FaWhatsapp />
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Fitness Factory Gym on Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#111C28] text-lg text-[#A3B0BD] transition-all duration-300 hover:border-[#FF8A00] hover:bg-[#FF8A00] hover:text-[#05080D]"
              >
                <FaInstagram />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="mb-7 font-heading text-xl font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>

            <ul className="space-y-4">
              {navigationLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="group flex w-fit items-center gap-2 text-sm text-[#A3B0BD] transition-colors duration-300 hover:text-[#FF8A00]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00C8FF] opacity-0 transition-all duration-300 group-hover:opacity-100" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="mb-7 font-heading text-xl font-bold uppercase tracking-wider text-white">
              Our Programs
            </h4>

            <ul className="space-y-4">
              {programLinks.map((program) => (
                <li key={program}>
                  <a
                    href="/#programs"
                    className="group flex w-fit items-center gap-2 text-sm text-[#A3B0BD] transition-colors duration-300 hover:text-[#00C8FF]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF8A00] opacity-0 transition-all duration-300 group-hover:opacity-100" />
                    {program}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-7 font-heading text-xl font-bold uppercase tracking-wider text-white">
              Get In Touch
            </h4>

            <div className="space-y-6">
              <a
                href={`tel:+91${PHONE_PRIMARY.replace(/^0/, "")}`}
                className="group flex items-start gap-3"
              >
                <FaPhone className="mt-1 text-[#00C8FF]" />
                <div>
                  <p className="text-sm font-semibold text-white transition-colors group-hover:text-[#FF8A00]">
                    077568 58520
                  </p>
                  <p className="mt-1 text-xs text-[#A3B0BD]">Primary contact</p>
                </div>
              </a>

              <a
                href={`tel:+91${PHONE_SECONDARY}`}
                className="group flex items-start gap-3"
              >
                <FaPhone className="mt-1 text-[#00C8FF]" />
                <div>
                  <p className="text-sm font-semibold text-white transition-colors group-hover:text-[#FF8A00]">
                    77748 04883
                  </p>
                  <p className="mt-1 text-xs text-[#A3B0BD]">
                    Alternative contact
                  </p>
                </div>
              </a>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Fitness+Factory+Gym+Deepraj+Complex+Sangamner+Maharashtra+422605"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3"
              >
                <FaLocationDot className="mt-1 shrink-0 text-[#FF8A00]" />
                <p className="text-sm leading-6 text-[#A3B0BD] transition-colors group-hover:text-white">
                  Deepraj Complex, New Navin Nagar Road, Opp. Kute Hospital,
                  Bagvan Pura, Sangamner, Maharashtra 422605
                </p>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-white/10 py-7 text-center md:flex-row md:text-left">
          <p className="text-xs text-[#A3B0BD]">
            © {new Date().getFullYear()} Fitness Factory Gym. All rights
            reserved.
          </p>

          <p className="text-sm text-[#A3B0BD]">
            Crafted with <span className="inline-block text-red-500">♥</span> by{" "}
            <a
              href="https://gtech-solutions.onrender.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-white! transition-colors duration-300 hover:text-lime-400!"
            >
              GTech Solutions Pvt Ltd
            </a>
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#111C28] text-[#00C8FF] transition-all duration-300 hover:border-[#FF8A00] hover:bg-[#FF8A00] hover:text-[#05080D]"
          >
            <FaArrowUp className="transition-transform group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </footer>
  );
}
