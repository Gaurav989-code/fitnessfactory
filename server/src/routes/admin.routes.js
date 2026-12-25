import express from "express";

import {
  getAllUsers,
  getPendingUsers,
  approveUser,
  rejectUser,
  deleteUser,
  getMemberDetails,
  getDashboardStats,
  getPreviousMembers,
} from "../controllers/admin.controller.js";

import { protect, adminOnly } from "../middleware/auth.middleware.js";

const router = express.Router();

// All routes require an authenticated admin
router.use(protect, adminOnly);

// Member management
router.get("/users", getAllUsers);
router.get("/pending-users", getPendingUsers);

router.patch("/users/:id/approve", approveUser);
router.patch("/users/:id/reject", rejectUser);

router.delete("/users/:id", deleteUser);
router.get("/users/:id/details", getMemberDetails);
router.get("/dashboard-stats", getDashboardStats);

router.get("/previous-members", getPreviousMembers);

export default router;
