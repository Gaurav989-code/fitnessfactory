import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { AnimatePresence, motion } from "framer-motion";

import {
  FaArrowRight,
  FaBarsStaggered,
  FaChevronDown,
  FaUser,
} from "react-icons/fa6";

import { IoClose } from "react-icons/io5";

// NAVIGATION LINKS
const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Programs", href: "#programs" },
  { name: "Trainers", href: "#trainers" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

// FACILITIES LINKS
const facilityLinks = [
  { name: "Custom Diet Plans", path: "/facilities/diet-plans" },
  { name: "Sports Nutrition", path: "/facilities/sports-nutrition" },
  { name: "Cardio", path: "/facilities/cardio" },
  { name: "Training", path: "/facilities/training" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [facilitiesOpen, setFacilitiesOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");

  const navigate = useNavigate();
  const location = useLocation();

  // SCROLL STATE AND ACTIVE SECTION TRACKING
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      if (location.pathname !== "/") return;

      const sections = navLinks
        .map((link) => document.querySelector(link.href))
        .filter(Boolean);

      let current = "#home";

      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 150) {
          current = `#${section.id}`;
        }
      });

      setActiveLink(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  // ROUTE AND HASH NAVIGATION
  useEffect(() => {
    setMenuOpen(false);
    setFacilitiesOpen(false);

    if (location.pathname === "/" && location.hash) {
      const timer = window.setTimeout(() => {
        document.querySelector(location.hash)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);

      return () => window.clearTimeout(timer);
    }

    if (location.pathname === "/") {
      setActiveLink("#home");
    }
  }, [location.pathname, location.hash]);

  // LOCK BACKGROUND SCROLLING
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // HANDLE NAVIGATION
  const handleNavigation = (href) => {
    setMenuOpen(false);
    setFacilitiesOpen(false);
    setActiveLink(href);

    if (href === "#home") {
      navigate("/");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (location.pathname !== "/") {
      navigate(`/${href}`);
      return;
    }

    navigate(`/${href}`);

    window.setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);
  };

  const closeMobileMenu = () => {
    setMenuOpen(false);
    setFacilitiesOpen(false);
  };

  return (
    <>
      {/* ========================================
          MAIN NAVBAR
      ======================================== */}

      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`fixed left-0 top-0 z-50 w-full
          border-b border-white/10
          backdrop-blur-3xl backdrop-saturate-250
          transition-all duration-500 ${
            scrolled
              ? "bg-[#05080D]/85 py-3 shadow-[0_10px_40px_rgba(0,0,0,0.25)]"
              : "bg-[#05080D]/65 py-4 sm:py-5"
          }`}
      >
        <div
          className="container-padding mx-auto flex w-full
          max-w-[1600px] items-center justify-between"
        >
          {/* ========================================
              LOGO + BRAND NAME
          ======================================== */}

          <Link
            to="/"
            onClick={() => {
              closeMobileMenu();
              setActiveLink("#home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="group flex shrink-0 items-center gap-3"
          >
            {/* LOGO */}
            <div
              className="flex h-11 w-11 shrink-0 items-center
    justify-center overflow-hidden rounded-xl
    border-2 border-energy bg-white
    transition-all duration-300
    group-hover:border-cyan
    group-hover:shadow-[0_0_18px_rgba(0,200,255,0.2)]
    sm:h-12 sm:w-12"
            >
              <img
                src="/fitnessfactorylogo.png"
                alt="Fitness Factory Gym"
                width="48"
                height="48"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="h-full w-full object-contain p-1"
              />
            </div>

            {/* BRAND NAME */}
            <div className="flex flex-col justify-center leading-[1.05]">
              <span
                className="font-body text-[17px] font-extrabold
      uppercase tracking-[-0.7px] text-white
      transition-colors duration-300
      group-hover:text-cyan sm:text-xl"
              >
                FITNESS
              </span>

              <span
                className="mt-1 font-body text-[17px] font-extrabold
      uppercase tracking-[-0.7px] text-energy
      sm:text-xl"
              >
                FACTORY
              </span>
            </div>
          </Link>

          {/* ========================================
              DESKTOP NAVIGATION
          ======================================== */}

          <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
            {navLinks.slice(0, 2).map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavigation(link.href)}
                className={`group relative whitespace-nowrap
                  py-2 text-[13px] font-semibold transition-colors ${
                    location.pathname === "/" && activeLink === link.href
                      ? "text-energy"
                      : "text-gray-300 hover:text-white"
                  }`}
              >
                {link.name}

                <span
                  className={`absolute bottom-0 left-0
                    h-[2px] bg-energy transition-all duration-300 ${
                      location.pathname === "/" && activeLink === link.href
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                />
              </button>
            ))}

            {/* FACILITIES DROPDOWN */}

            <div className="group relative">
              <button
                type="button"
                aria-haspopup="true"
                className={`flex items-center gap-2
                  whitespace-nowrap py-2 text-[13px]
                  font-semibold transition-colors ${
                    location.pathname.startsWith("/facilities")
                      ? "text-energy"
                      : "text-gray-300 group-hover:text-white"
                  }`}
              >
                Facilities
                <FaChevronDown
                  className="text-[10px] transition-transform
                  duration-300 group-hover:rotate-180"
                />
              </button>

              <div
                className="invisible absolute left-0 top-full
                  w-60 translate-y-3 pt-4 opacity-0
                  transition-all duration-300
                  group-hover:visible group-hover:translate-y-0
                  group-hover:opacity-100
                  group-focus-within:visible
                  group-focus-within:translate-y-0
                  group-focus-within:opacity-100"
              >
                <div
                  className="overflow-hidden rounded-xl
                    border border-white/10 bg-[#0B1119]/95
                    p-2 shadow-2xl backdrop-blur-2xl"
                >
                  {facilityLinks.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`block rounded-lg px-4 py-3
                        text-sm transition-all
                        hover:bg-energy/10 hover:text-energy ${
                          location.pathname === item.path
                            ? "bg-energy/10 text-energy"
                            : "text-gray-300"
                        }`}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* REMAINING LINKS */}

            {navLinks.slice(2).map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavigation(link.href)}
                className={`group relative whitespace-nowrap
                  py-2 text-[13px] font-semibold
                  transition-colors ${
                    location.pathname === "/" && activeLink === link.href
                      ? "text-energy"
                      : "text-gray-300 hover:text-white"
                  }`}
              >
                {link.name}

                <span
                  className={`absolute bottom-0 left-0
                    h-[2px] bg-energy transition-all duration-300 ${
                      location.pathname === "/" && activeLink === link.href
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                />
              </button>
            ))}
          </nav>

          {/* ========================================
              DESKTOP ACTIONS
          ======================================== */}

          <div className="hidden shrink-0 items-center gap-5 lg:flex">
            {/* LOGIN */}

            <Link
              to="/login"
              className="group flex items-center gap-2
                whitespace-nowrap text-sm font-semibold
                text-gray-200 transition-colors hover:text-energy"
            >
              <FaUser
                className="text-base transition-transform
                duration-300 group-hover:-translate-y-0.5"
              />
              Login
            </Link>

            {/* JOIN NOW */}

            <button
              onClick={() => handleNavigation("#contact")}
              className="group flex items-center gap-3
                whitespace-nowrap rounded-full
                bg-energy px-6 py-3.5 text-sm
                font-bold text-dark transition-all duration-300
                hover:-translate-y-1 hover:bg-white
                hover:shadow-[0_0_25px_rgba(255,138,0,0.3)]"
            >
              Join Now
              <FaArrowRight
                className="transition-transform
                duration-300 group-hover:translate-x-1"
              />
            </button>
          </div>

          {/* ========================================
              MOBILE ACTIONS
              LOGIN ICON + MENU BUTTON
          ======================================== */}

          <div className="flex shrink-0 items-center gap-4 lg:hidden">
            {/* MOBILE LOGIN ICON */}

            <Link
              to="/login"
              onClick={closeMobileMenu}
              aria-label="Login"
              title="Login"
              className="flex h-10 w-10 items-center
                justify-center rounded-full
                border border-white/15 bg-white/[0.04]
                text-base text-white transition-all duration-300
                hover:border-energy hover:bg-energy/10
                hover:text-energy sm:h-11 sm:w-11"
            >
              <FaUser />
            </Link>

            {/* MOBILE MENU BUTTON */}

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center
                justify-center 
                
                text-xl text-white transition-all duration-300
                hover:border-energy hover:bg-energy/10
                hover:text-energy sm:h-11 sm:w-11"
            >
              {menuOpen ? <IoClose /> : <FaBarsStaggered />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* ========================================
          MOBILE NAVIGATION
      ======================================== */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{
              opacity: 0,
              clipPath: "inset(0 0 100% 0)",
            }}
            animate={{
              opacity: 1,
              clipPath: "inset(0 0 0% 0)",
            }}
            exit={{
              opacity: 0,
              clipPath: "inset(0 0 100% 0)",
            }}
            transition={{
              duration: 0.4,
              ease: "easeInOut",
            }}
            className="fixed inset-0 z-40 flex flex-col
              overflow-y-auto bg-[#05080D]/95
              px-6 pb-10 pt-28 backdrop-blur-2xl
              sm:px-8 lg:hidden"
          >
            {/* AMBIENT LIGHT */}

            <div
              className="pointer-events-none absolute
                right-[-100px] top-20 h-72 w-72
                rounded-full bg-energy/10 blur-[100px]"
            />

            <div
              className="pointer-events-none absolute
                bottom-20 left-[-100px] h-72 w-72
                rounded-full bg-cyan/10 blur-[100px]"
            />

            <div className="relative mx-auto w-full max-w-lg">
              <p
                className="mb-6 text-xs font-bold
                  uppercase tracking-[0.4em] text-energy"
              >
                Explore Fitness Factory
              </p>

              {/* MOBILE LINKS */}

              <nav className="flex flex-col">
                {navLinks.slice(0, 2).map((link, index) => (
                  <motion.button
                    key={link.name}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.07 }}
                    onClick={() => handleNavigation(link.href)}
                    className={`flex items-center justify-between
                      border-b border-white/10 py-4
                      text-left font-heading text-3xl
                      font-bold ${
                        location.pathname === "/" && activeLink === link.href
                          ? "text-energy"
                          : "text-white"
                      }`}
                  >
                    {link.name}
                    <FaArrowRight className="text-sm" />
                  </motion.button>
                ))}

                {/* MOBILE FACILITIES */}

                <div className="border-b border-white/10">
                  <button
                    type="button"
                    onClick={() => setFacilitiesOpen(!facilitiesOpen)}
                    aria-expanded={facilitiesOpen}
                    className={`flex w-full items-center
                      justify-between py-4 text-left
                      font-heading text-3xl font-bold ${
                        location.pathname.startsWith("/facilities")
                          ? "text-energy"
                          : "text-white"
                      }`}
                  >
                    Facilities
                    <FaChevronDown
                      className={`text-sm transition-transform
                        duration-300 ${
                          facilitiesOpen ? "rotate-180 text-energy" : ""
                        }`}
                    />
                  </button>

                  <AnimatePresence>
                    {facilitiesOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-1 pb-4 pl-4">
                          {facilityLinks.map((item) => (
                            <Link
                              key={item.path}
                              to={item.path}
                              onClick={closeMobileMenu}
                              className={`block rounded-lg
                                px-4 py-3 text-sm transition-colors ${
                                  location.pathname === item.path
                                    ? "bg-energy/10 text-energy"
                                    : "text-gray-300 hover:bg-white/5 hover:text-energy"
                                }`}
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* OTHER LINKS */}

                {navLinks.slice(2).map((link, index) => (
                  <motion.button
                    key={link.name}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (index + 3) * 0.07 }}
                    onClick={() => handleNavigation(link.href)}
                    className={`flex items-center justify-between
                      border-b border-white/10 py-4
                      text-left font-heading text-3xl
                      font-bold ${
                        location.pathname === "/" && activeLink === link.href
                          ? "text-energy"
                          : "text-white"
                      }`}
                  >
                    {link.name}
                    <FaArrowRight className="text-sm" />
                  </motion.button>
                ))}
              </nav>

              {/* MOBILE LOGIN */}

              <Link
                to="/login"
                onClick={closeMobileMenu}
                className="mt-8 flex items-center
                  justify-center gap-3 rounded-full
                  border border-white/20 py-4
                  text-sm font-semibold text-white
                  transition-all hover:border-energy
                  hover:text-energy"
              >
                <FaUser />
                Login
              </Link>

              {/* MOBILE JOIN BUTTON */}

              <button
                onClick={() => handleNavigation("#contact")}
                className="mt-4 flex w-full items-center
                  justify-center gap-3 rounded-full
                  bg-energy py-4 font-bold text-dark
                  transition-all hover:bg-energy-light"
              >
                Join Now
                <FaArrowRight />
              </button>

              {/* MOBILE FOOTER */}

              <p
                className="mt-10 text-center
                  text-xs tracking-widest text-gray-500"
              >
                TRAIN HARD. STAY FIT. LIVE STRONG.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
