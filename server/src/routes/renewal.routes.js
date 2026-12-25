import express from "express";

import {
  createRenewalRequest,
  getMyRenewalRequests,
  getAllRenewalRequests,
  approveRenewalRequest,
  rejectRenewalRequest,
} from "../controllers/renewal.controller.js";

import { protect, adminOnly } from "../middleware/auth.middleware.js";

const router = express.Router();

// Member routes
router.post("/", protect, createRenewalRequest);
router.get("/my-requests", protect, getMyRenewalRequests);

// Admin routes
router.get("/admin", protect, adminOnly, getAllRenewalRequests);
router.patch("/:id/approve", protect, adminOnly, approveRenewalRequest);
router.patch("/:id/reject", protect, adminOnly, rejectRenewalRequest);

export default router;
