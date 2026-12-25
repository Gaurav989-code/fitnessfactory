import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";

import {
  FaArrowRight,
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaLock,
} from "react-icons/fa6";

import AuthLayout from "../components/auth/AuthLayout";
import { useLoginMutation } from "../features/auth/authApi";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const user = useSelector((state) => state.auth.user);

  const [login, { isLoading }] = useLoginMutation();

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    loginId: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const loginId = formData.loginId.trim();
    const password = formData.password;

    if (!loginId || !password.trim()) {
      setError("Please enter your email/mobile number and password.");
      return;
    }

    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginId);
    const isMobile = /^\d{10}$/.test(loginId);

    if (!isEmail && !isMobile) {
      setError("Enter a valid email address or 10-digit mobile number.");
      return;
    }

    setError("");

    try {
      const result = await login({
        loginId,
        password,
      }).unwrap();

      const loggedInUser = result.user;

      if (!loggedInUser) {
        setError("Invalid server response. Please try again.");
        return;
      }

      // Redirect according to user role.
      const defaultPath =
        loggedInUser.role === "admin" ? "/admin/dashboard" : "/dashboard";

      const requestedPath = location.state?.from?.pathname;

      // Prevent redirecting to an unrelated or unauthorized page.
      const redirectPath =
        loggedInUser.role === "admin"
          ? requestedPath?.startsWith("/admin")
            ? requestedPath
            : defaultPath
          : requestedPath?.startsWith("/dashboard")
            ? requestedPath
            : defaultPath;

      navigate(redirectPath, { replace: true });
    } catch (err) {
      const errorCode = err?.data?.code;

      if (errorCode === "ACCOUNT_PENDING") {
        setError(
          "Your account is awaiting admin approval. Please try again after approval.",
        );
      } else if (errorCode === "ACCOUNT_REJECTED") {
        setError(
          "Your registration has been rejected. Please contact the gym administration.",
        );
      } else {
        setError(
          err?.data?.message ||
            "Login failed. Please check your credentials and try again.",
        );
      }
    }
  };

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.04] py-4 pl-12 pr-12 font-body text-sm text-white outline-none transition-all duration-300 placeholder:text-white/30 focus:border-energy focus:bg-white/[0.07] focus:ring-2 focus:ring-energy/10";

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Your fitness journey continues here. Let's get stronger."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Email or Mobile */}
        <div>
          <label className="mb-2 block font-body text-xs font-semibold uppercase tracking-wider text-white/70">
            Email Address / Mobile Number
          </label>

          <div className="relative">
            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-energy" />

            <input
              type="text"
              name="loginId"
              value={formData.loginId}
              onChange={handleChange}
              placeholder="Enter email or mobile number"
              autoComplete="username"
              disabled={isLoading}
              className={inputClass}
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="mb-2 block font-body text-xs font-semibold uppercase tracking-wider text-white/70">
            Password
          </label>

          <div className="relative">
            <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-energy" />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              autoComplete="current-password"
              disabled={isLoading}
              className={inputClass}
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

        {/* Remember Me & Forgot Password */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex cursor-pointer items-center gap-2 font-body text-xs text-muted">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 accent-energy"
            />
            Remember me
          </label>

          <Link
            to="/forgot-password"
            className="font-body text-xs font-semibold text-cyan transition hover:text-energy"
          >
            Forgot password?
          </Link>
        </div>

        {/* Error Message */}
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border border-energy/20 bg-energy/10 px-4 py-3 text-xs text-orange-300"
            role="alert"
          >
            {error}
          </motion.p>
        )}

        {/* Login Button */}
        <motion.button
          whileHover={!isLoading ? { scale: 1.02 } : {}}
          whileTap={!isLoading ? { scale: 0.98 } : {}}
          type="submit"
          disabled={isLoading}
          className="group flex w-full items-center justify-center gap-3 rounded-xl bg-energy px-6 py-4 font-body text-sm font-extrabold uppercase tracking-wider text-dark shadow-[0_8px_30px_rgba(255,138,0,0.18)] transition-all duration-300 hover:bg-energy-light disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? "Signing In..." : "Login to Account"}

          {!isLoading && (
            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          )}
        </motion.button>

        {/* Register Link */}
        <div className="border-t border-white/10 pt-6 text-center">
          <p className="font-body text-sm text-muted">
            Don't have an account?
            <Link
              to="/register"
              className="ml-2 font-bold text-energy transition hover:text-cyan"
            >
              Create Account
            </Link>
          </p>
        </div>
      </form>
    </AuthLayout>
  );
}
