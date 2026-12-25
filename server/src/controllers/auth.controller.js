import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { registerSchema, loginSchema } from "../validators/auth.validator.js";

// Generate JWT token
const generateToken = (user) => {
  return jwt.sign(
    {
      userId: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    },
  );
};

// Safe user response
// Safe user response
const getSafeUser = (user) => ({
  id: user._id,
  fullName: user.fullName,
  email: user.email,
  phone: user.phone,
  role: user.role,
  accountStatus: user.accountStatus,
  createdAt: user.createdAt,

  // Membership details
  membershipPlan: user.membershipPlan,
  membershipDurationDays: user.membershipDurationDays,
  membershipStartDate: user.membershipStartDate,
  membershipEndDate: user.membershipEndDate,
  membershipStatus: user.membershipStatus,
  lastRenewedAt: user.lastRenewedAt,
});

// REGISTER MEMBER
export const register = async (req, res) => {
  try {
    const validation = registerSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Please check your registration details.",
        errors: validation.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    const { fullName, email, phone, password } = validation.data;

    // Check duplicate email or mobile
    const existingUser = await User.findOne({
      $or: [{ email }, { phone }],
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message:
          existingUser.email === email
            ? "An account with this email already exists."
            : "An account with this mobile number already exists.",
      });
    }

    // Always create a pending member.
    // Never accept role or accountStatus from public registration.
    const user = await User.create({
      fullName,
      email,
      phone,
      password,
      role: "member",
      accountStatus: "pending",
    });

    return res.status(201).json({
      success: true,
      message:
        "Registration successful. Your account is waiting for admin approval.",
      user: getSafeUser(user),
    });
  } catch (error) {
    // Handle duplicate-key race conditions
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern || {})[0];

      return res.status(409).json({
        success: false,
        message:
          field === "email"
            ? "This email is already registered."
            : "This mobile number is already registered.",
      });
    }

    console.error("Registration error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to register your account. Please try again.",
    });
  }
};

// LOGIN MEMBER OR ADMIN
export const login = async (req, res) => {
  try {
    const validation = loginSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid login details.",
        errors: validation.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    const { loginId, password } = validation.data;

    const isEmail = loginId.includes("@");

    const user = await User.findOne(
      isEmail ? { email: loginId.toLowerCase() } : { phone: loginId },
    ).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email/mobile number or password.",
      });
    }

    // Verify password
    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email/mobile number or password.",
      });
    }

    // Check account approval
    if (user.accountStatus === "pending") {
      return res.status(403).json({
        success: false,
        code: "ACCOUNT_PENDING",
        message: "Your account is waiting for admin approval.",
      });
    }

    if (user.accountStatus === "rejected") {
      return res.status(403).json({
        success: false,
        code: "ACCOUNT_REJECTED",
        message: "Your registration has been rejected. Please contact the gym.",
      });
    }

    // Only approved accounts receive a token
    if (user.accountStatus !== "approved") {
      return res.status(403).json({
        success: false,
        message: "Your account is not authorized to log in.",
      });
    }

    const token = generateToken(user);

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      token,
      user: getSafeUser(user),
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to log in. Please try again.",
    });
  }
};

// GET CURRENT LOGGED-IN USER
export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    return res.status(200).json({
      success: true,
      user: getSafeUser(user),
    });
  } catch (error) {
    console.error("Get current user error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch user details.",
    });
  }
};
