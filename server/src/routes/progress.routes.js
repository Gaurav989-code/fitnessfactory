import express from "express";

import { protect } from "../middleware/auth.middleware.js";

import {
  getProgressSummary,
  getWeightHistory,
  getBodyMeasurementHistory,
  getPhotoTimeline,
} from "../controllers/progress.controller.js";

const router = express.Router();

// Every progress endpoint requires an approved, authenticated member.
router.use(protect);

router.get("/summary", getProgressSummary);
router.get("/weight", getWeightHistory);
router.get("/body-measurements", getBodyMeasurementHistory);
router.get("/photos", getPhotoTimeline);

export default router;
