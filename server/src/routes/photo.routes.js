import express from "express";

import { protect } from "../middleware/auth.middleware.js";
import upload from "../middleware/upload.middleware.js";

import {
  uploadProgressPhotos,
  deleteProgressPhoto,
} from "../controllers/photo.controller.js";

const router = express.Router();

router.use(protect);

// Upload progress photos
router.post(
  "/:id/photos",
  upload.fields([
    { name: "front", maxCount: 1 },
    { name: "back", maxCount: 1 },
    { name: "side", maxCount: 1 },
  ]),
  uploadProgressPhotos,
);

// Delete an individual progress photo
router.delete("/:id/photos/:view", deleteProgressPhoto);

export default router;
