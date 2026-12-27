import dotenv from "dotenv";
dotenv.config();

// ================= IMPORTS =================
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import multer from "multer";

import connectDB from "./src/config/db.js";

import { startMembershipExpiryJob } from "./src/jobs/membershipExpiry.job.js";

// Routes
import authRoutes from "./src/routes/auth.routes.js";
import adminRoutes from "./src/routes/admin.routes.js";
import fitnessRoutes from "./src/routes/fitness.routes.js";
import measurementRoutes from "./src/routes/measurement.routes.js";
import photoRoutes from "./src/routes/photo.routes.js";
import progressRoutes from "./src/routes/progress.routes.js";
import notificationRoutes from "./src/routes/notification.routes.js";
import renewalRoutes from "./src/routes/renewal.routes.js";

// ================= APP CONFIG =================
const app = express();

const NODE_ENV = process.env.NODE_ENV || "development";
const isProduction = NODE_ENV === "production";

const PORT = process.env.PORT || 5000;

// Render runs behind a reverse proxy.
if (isProduction) {
  app.set("trust proxy", 1);
}

// ================= SECURITY =================
app.use(helmet());

// ================= CORS CONFIGURATION =================

// Supports one or multiple frontend URLs.
// Example:
// CLIENT_URL=https://fitnessfactory1.vercel.app
// CLIENT_URLS=https://fitnessfactory1.vercel.app,https://www.example.com

const configuredOrigins = [
  process.env.CLIENT_URL,
  ...(process.env.CLIENT_URLS || "").split(","),
]
  .map((url) => url.trim().replace(/\/$/, ""))
  .filter(Boolean);

const allowedOrigins = new Set([
  ...configuredOrigins,

  // Local development
  ...(isProduction ? [] : ["http://localhost:5173", "http://127.0.0.1:5173"]),
]);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow server-to-server requests, Postman and curl.
      if (!origin) {
        return callback(null, true);
      }

      const normalizedOrigin = origin.replace(/\/$/, "");

      if (allowedOrigins.has(normalizedOrigin)) {
        return callback(null, true);
      }

      console.warn(`Blocked CORS origin: ${origin}`);

      return callback(new Error("Origin not allowed by CORS."));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// ================= BODY PARSER =================
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));

// ================= RATE LIMITING =================
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

app.use("/api", apiLimiter);

// ================= HEALTH CHECK =================
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Fitness Factory Gym API is running!",
    environment: NODE_ENV,
    timestamp: new Date().toISOString(),
  });
});

// Dedicated health endpoint for hosting platforms.
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "healthy",
  });
});

// ================= API ROUTES =================
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);

app.use("/api/fitness", fitnessRoutes);
app.use("/api/measurements", measurementRoutes);
app.use("/api/photos", photoRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/renewals", renewalRoutes);

// ================= NOT FOUND =================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found.",
  });
});

// ================= GLOBAL ERROR HANDLER =================
app.use((err, req, res, next) => {
  // Multer errors
  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      success: false,
      message:
        err.code === "LIMIT_FILE_SIZE"
          ? "Each photo must be 5 MB or smaller."
          : "Invalid photo upload.",
    });
  }

  // File type validation
  if (err.message?.includes("Only JPG")) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  // CORS errors
  if (err.message === "Origin not allowed by CORS.") {
    return res.status(403).json({
      success: false,
      message: "This origin is not allowed.",
    });
  }

  // Other errors
  console.error("Server Error:", err);

  return res.status(err.statusCode || 500).json({
    success: false,
    message: isProduction
      ? "Internal server error."
      : err.message || "Internal server error.",
  });
});

// ================= START SERVER =================
const startServer = async () => {
  try {
    console.log("--------------------------------------");
    console.log(" FITNESS FACTORY GYM API");
    console.log("--------------------------------------");
    console.log(`Environment: ${NODE_ENV}`);
    console.log(`Port: ${PORT}`);

    // Connect MongoDB
    await connectDB();

    console.log("MongoDB connected successfully.");

    // ================= MEMBERSHIP EXPIRY JOB =================

    // Production: enabled by default.
    // Development: disabled by default.
    // Set RUN_MEMBERSHIP_EXPIRY_JOB=true to enable manually.

    const shouldRunExpiryJob =
      process.env.RUN_MEMBERSHIP_EXPIRY_JOB === "true" ||
      (isProduction && process.env.RUN_MEMBERSHIP_EXPIRY_JOB !== "false");

    if (shouldRunExpiryJob) {
      startMembershipExpiryJob();
      console.log("Membership expiry job started.");
    } else {
      console.log("Membership expiry job is disabled.");
    }

    // Start Express server
    app.listen(PORT, () => {
      console.log("--------------------------------------");
      console.log(`API running on port ${PORT}`);
      console.log(`Environment: ${NODE_ENV}`);
      console.log("--------------------------------------");
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
