import express from "express";

import {
  getAdminNotifications,
  markNotificationRead,
  markAllNotificationsRead,
} from "../controllers/notification.controller.js";

import { protect, adminOnly } from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(protect, adminOnly);

router.get("/", getAdminNotifications);

router.patch("/read-all", markAllNotificationsRead);

router.patch("/:id/read", markNotificationRead);

export default router;
