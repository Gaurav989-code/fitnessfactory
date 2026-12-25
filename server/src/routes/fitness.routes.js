
import express from "express";

import {
  getMyFitnessProfile,
  submitFitnessProfile,
} from "../controllers/fitness.controller.js";

import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// All fitness routes require an approved logged-in member
router.use(protect);

// Get logged-in member's fitness form
router.get("/me", getMyFitnessProfile);

// Submit fitness form
router.post("/submit", submitFitnessProfile);

export default router;
