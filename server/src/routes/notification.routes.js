import express from "express";

import {
  getAdminNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  getMyNotifications,
  markMyNotificationRead,
  markAllMyNotificationsRead,
} from "../controllers/notification.controller.js";

import { protect, adminOnly } from "../middleware/auth.middleware.js";

const router = express.Router();

// All notification routes require login
router.use(protect);

// MEMBER NOTIFICATIONS
router.get("/my", getMyNotifications);
router.patch("/my/read-all", markAllMyNotificationsRead);
router.patch("/my/:id/read", markMyNotificationRead);

// ADMIN NOTIFICATIONS
router.use(adminOnly);

router.get("/", getAdminNotifications);
router.patch("/read-all", markAllNotificationsRead);
router.patch("/:id/read", markNotificationRead);

export default router;
