import express from "express";

import {
  addMeasurement,
  getMeasurements,
  getMeasurementById,
  updateMeasurement,
  deleteMeasurement,
} from "../controllers/measurement.controller.js";

import { protect, activeMembership } from "../middleware/auth.middleware.js";

const router = express.Router();

// Every measurement request requires an approved logged-in member.
router.use(protect);

// Add measurement - active membership required
router.post("/", activeMembership, addMeasurement);

// View measurement history - allowed even when expired
router.get("/", getMeasurements);

// View one measurement - allowed even when expired
router.get("/:id", getMeasurementById);

// Update measurement - active membership required
router.patch("/:id", activeMembership, updateMeasurement);

// Delete measurement - allowed even when expired
router.delete("/:id", deleteMeasurement);

export default router;
