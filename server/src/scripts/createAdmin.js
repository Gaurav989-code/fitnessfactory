import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/User.js";

const createAdmin = async () => {
  try {
    const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PHONE, ADMIN_PASSWORD } =
      process.env;

    if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PHONE || !ADMIN_PASSWORD) {
      throw new Error("Please configure all ADMIN_* variables in .env");
    }

    if (!/^[0-9]{10}$/.test(ADMIN_PHONE)) {
      throw new Error("Admin phone must be a valid 10-digit number.");
    }

    if (ADMIN_PASSWORD.length < 12) {
      throw new Error("Admin password must contain at least 12 characters.");
    }

    await connectDB();

    const email = ADMIN_EMAIL.trim().toLowerCase();

    const existingAdmin = await User.findOne({
      $or: [{ email }, { phone: ADMIN_PHONE }],
    });

    if (existingAdmin) {
      throw new Error(
        "An account with this email or phone already exists. No account was changed.",
      );
    }

    const admin = await User.create({
      fullName: ADMIN_NAME.trim(),
      email,
      phone: ADMIN_PHONE,
      password: ADMIN_PASSWORD,
      role: "admin",
      accountStatus: "approved",
    });

    console.log("Admin account created successfully.");
    console.log(`Admin ID: ${admin._id}`);
    console.log(`Admin Email: ${admin.email}`);
  } catch (error) {
    console.error("Admin setup failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
