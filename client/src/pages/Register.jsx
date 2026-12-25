import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  FaArrowRight,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa6";

import AuthLayout from "../components/auth/AuthLayout";
import { useRegisterMutation } from "../features/auth/authApi";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const [register, { isLoading }] = useRegisterMutation();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setError("");
    setSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const fullName = formData.fullName.trim();
    const email = formData.email.trim().toLowerCase();
    const phone = formData.phone.trim();
    const password = formData.password;

    if (!fullName || !email || !phone || !password) {
      setError("Please complete all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (!formData.agree) {
      setError("Please accept the terms and conditions.");
      return;
    }

    try {
      await register({
        fullName,
        email,
        phone,
        password,
      }).unwrap();

      setSuccess(true);

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        password: "",
        agree: false,
      });

      setShowPassword(false);
    } catch (err) {
      setError(err?.data?.message || "Registration failed. Please try again.");
    }
  };

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.04] py-4 pl-12 pr-4 font-body text-sm text-white outline-none transition-all duration-300 placeholder:text-white/30 focus:border-energy focus:bg-white/[0.07] focus:ring-2 focus:ring-energy/10 disabled:opacity-50";

  const labelClass =
    "mb-2 block font-body text-xs font-semibold uppercase tracking-wider text-white/70";

  return (
    <AuthLayout
      title="Join The Factory"
      subtitle="Create your account and take the first step towards a stronger you."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Full Name */}
        <div>
          <label className={labelClass}>Full Name *</label>

          <div className="relative">
            <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-energy" />

            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              autoComplete="name"
              disabled={isLoading || success}
              className={inputClass}
            />
          </div>
        </div>

        {/* Mobile Number */}
        <div>
          <label className={labelClass}>Mobile Number *</label>

          <div className="relative">
            <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-energy" />

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter 10-digit mobile number"
              inputMode="numeric"
              maxLength={10}
              autoComplete="tel-national"
              disabled={isLoading || success}
              className={inputClass}
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className={labelClass}>Email Address *</label>

          <div className="relative">
            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-energy" />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              autoComplete="email"
              disabled={isLoading || success}
              className={inputClass}
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className={labelClass}>Password *</label>

          <div className="relative">
            <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-energy" />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password (8+ characters)"
              autoComplete="new-password"
              disabled={isLoading || success}
              className={`${inputClass} pr-12`}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted transition hover:text-cyan"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
        </div>

        {/* Terms */}
        <label className="flex cursor-pointer items-start gap-3 font-body text-xs leading-6 text-muted">
          <input
            type="checkbox"
            name="agree"
            checked={formData.agree}
            onChange={handleChange}
            disabled={isLoading || success}
            className="mt-1 h-4 w-4 shrink-0 accent-energy"
          />

          <span>
            I agree to the{" "}
            <Link
              to="/terms"
              className="font-semibold text-cyan hover:text-energy"
            >
              Terms & Conditions
            </Link>{" "}
            and{" "}
            <Link
              to="/privacy"
              className="font-semibold text-cyan hover:text-energy"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>

        {/* Error */}
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs text-red-300"
            role="alert"
          >
            {error}
          </motion.p>
        )}

        {/* Success */}
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border border-cyan/20 bg-cyan/10 px-4 py-4"
            role="status"
          >
            <p className="mb-2 font-bold text-cyan">Registration Successful!</p>

            <p className="text-xs leading-6 text-white/70">
              Your account has been created successfully and is now awaiting
              admin approval. Once approved, you can log in using your email or
              mobile number.
            </p>

            <Link
              to="/login"
              className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-energy hover:text-cyan"
            >
              Go to Login <FaArrowRight />
            </Link>
          </motion.div>
        )}

        {/* Register Button */}
        {!success && (
          <motion.button
            whileHover={!isLoading ? { scale: 1.02 } : {}}
            whileTap={!isLoading ? { scale: 0.98 } : {}}
            type="submit"
            disabled={isLoading}
            className="group flex w-full items-center justify-center gap-3 rounded-xl bg-energy px-6 py-4 font-body text-sm font-extrabold uppercase tracking-wider text-dark shadow-[0_8px_30px_rgba(255,138,0,0.18)] transition-all duration-300 hover:bg-energy-light disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Creating Account..." : "Create My Account"}

            {!isLoading && (
              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            )}
          </motion.button>
        )}

        {/* Login Link */}
        <div className="border-t border-white/10 pt-6 text-center">
          <p className="font-body text-sm text-muted">
            Already a member?
            <Link
              to="/login"
              className="ml-2 font-bold text-energy transition hover:text-cyan"
            >
              Login Here
            </Link>
          </p>
        </div>
      </form>
    </AuthLayout>
  );
}
