
import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Verify JWT and authenticate user
export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication required. Please log in.",
      });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Invalid authentication token.",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.userId).select("-password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Account not found. Please log in again.",
      });
    }

    if (user.accountStatus !== "approved") {
      return res.status(403).json({
        success: false,
        message: "Your account is not approved.",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    if (
      error.name === "TokenExpiredError" ||
      error.name === "JsonWebTokenError"
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired token. Please log in again.",
      });
    }

    console.error("Authentication error:", error);

    return res.status(500).json({
      success: false,
      message: "Authentication failed.",
    });
  }
};

// Require an active membership for restricted actions
export const activeMembership = (req, res, next) => {
  // Admins are not restricted by member membership expiry.
  if (req.user?.role === "admin") {
    return next();
  }

  const endDate = req.user?.membershipEndDate
    ? new Date(req.user.membershipEndDate)
    : null;

  const hasValidEndDate =
    endDate && !Number.isNaN(endDate.getTime());

  const isActive =
    req.user?.membershipStatus === "active" &&
    hasValidEndDate &&
    endDate.getTime() > Date.now();

  if (!isActive) {
    const expired =
      hasValidEndDate && endDate.getTime() <= Date.now();

    return res.status(403).json({
      success: false,
      code: expired ? "MEMBERSHIP_EXPIRED" : "MEMBERSHIP_INACTIVE",
      message: expired
        ? "Your gym membership has expired. Please renew your membership to continue."
        : "You need an active membership to perform this action.",
      membershipStatus: expired ? "expired" : "inactive",
      membershipEndDate: hasValidEndDate ? endDate : null,
    });
  }

  next();
};

// Admin-only authorization
export const adminOnly = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Access denied. Admin permission required.",
    });
  }

  next();
};
