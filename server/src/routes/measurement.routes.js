import express from "express";

import {
  addMeasurement,
  getMeasurements,
  getMeasurementById,
  updateMeasurement,
  deleteMeasurement,
} from "../controllers/measurement.controller.js";

import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// Every measurement request requires an approved logged-in member.
router.use(protect);

router.post("/", addMeasurement);

router.get("/", getMeasurements);

router.get("/:id", getMeasurementById);

router.patch("/:id", updateMeasurement);

router.delete("/:id", deleteMeasurement);

export default router;
