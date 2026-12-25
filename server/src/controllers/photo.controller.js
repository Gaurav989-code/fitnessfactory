import { Readable } from "node:stream";
import mongoose from "mongoose";

import Measurement from "../models/Measurement.js";
import cloudinary from "../config/cloudinary.js";

const validId = (id) => mongoose.Types.ObjectId.isValid(id);

const uploadToCloudinary = (file, userId, measurementId, view) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: `fitness-factory/${userId}/${measurementId}`,
        resource_type: "image",
        allowed_formats: ["jpg", "jpeg", "png", "webp"],
        transformation: [
          { width: 1600, height: 1600, crop: "limit" },
          { quality: "auto" },
          { fetch_format: "auto" },
        ],
        tags: [view],
      },
      (error, result) => {
        if (error) return reject(error);

        resolve({
          url: result.secure_url,
          publicId: result.public_id,
        });
      },
    );

    Readable.from(file.buffer).pipe(uploadStream);
  });
};

const deleteFromCloudinary = async (publicId) => {
  if (!publicId) return;

  try {
    await cloudinary.uploader.destroy(publicId, {
      resource_type: "image",
    });
  } catch (error) {
    console.error("Cloudinary cleanup error:", error.message);
  }
};

// UPLOAD PROGRESS PHOTOS
export const uploadProgressPhotos = async (req, res) => {
  const uploadedPhotos = [];

  try {
    const { id } = req.params;

    if (!validId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid measurement ID.",
      });
    }

    const files = req.files || {};

    if (!files.front?.length && !files.back?.length && !files.side?.length) {
      return res.status(400).json({
        success: false,
        message: "Please select at least one progress photo.",
      });
    }

    const measurement = await Measurement.findOne({
      _id: id,
      user: req.user._id,
    });

    if (!measurement) {
      return res.status(404).json({
        success: false,
        message: "Measurement not found.",
      });
    }

    const views = ["front", "back", "side"];
    const photoUpdates = {};

    for (const view of views) {
      const file = files[view]?.[0];

      if (!file) continue;

      const photo = await uploadToCloudinary(
        file,
        req.user._id.toString(),
        measurement._id.toString(),
        view,
      );

      uploadedPhotos.push(photo);

      photoUpdates[`progressPhotos.${view}`] = photo;
    }

    const oldPhotos = views
      .filter((view) => photoUpdates[`progressPhotos.${view}`])
      .map((view) => measurement.progressPhotos?.[view]?.publicId)
      .filter(Boolean);

    Object.assign(measurement.progressPhotos, {
      ...Object.fromEntries(
        Object.entries(photoUpdates).map(([key, value]) => [
          key.split(".")[1],
          value,
        ]),
      ),
    });

    await measurement.save();

    // Remove replaced images only after MongoDB save succeeds.
    for (const publicId of oldPhotos) {
      await deleteFromCloudinary(publicId);
    }

    return res.status(200).json({
      success: true,
      message: "Progress photos uploaded successfully.",
      progressPhotos: measurement.progressPhotos,
    });
  } catch (error) {
    // Clean up newly uploaded files if the operation fails.
    await Promise.all(
      uploadedPhotos.map((photo) => deleteFromCloudinary(photo.publicId)),
    );

    console.error("Photo upload error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to upload progress photos.",
    });
  }
};

// DELETE ONE PROGRESS PHOTO
export const deleteProgressPhoto = async (req, res) => {
  try {
    const { id, view } = req.params;

    if (!validId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid measurement ID.",
      });
    }

    if (!["front", "back", "side"].includes(view)) {
      return res.status(400).json({
        success: false,
        message: "Invalid photo view.",
      });
    }

    // Only find measurements belonging to the logged-in member.
    const measurement = await Measurement.findOne({
      _id: id,
      user: req.user._id,
    });

    if (!measurement) {
      return res.status(404).json({
        success: false,
        message: "Measurement not found.",
      });
    }

    const photo = measurement.progressPhotos?.[view];

    if (!photo?.publicId) {
      return res.status(404).json({
        success: false,
        message: "No photo found for this view.",
      });
    }

    // Delete the actual image from Cloudinary first.
    const cloudinaryResult = await cloudinary.uploader.destroy(photo.publicId, {
      resource_type: "image",
    });

    if (
      cloudinaryResult.result !== "ok" &&
      cloudinaryResult.result !== "not found"
    ) {
      throw new Error("Cloudinary could not delete the image.");
    }

    // Remove the photo reference from MongoDB.
    measurement.progressPhotos[view] = {
      url: "",
      publicId: "",
    };

    await measurement.save();

    return res.status(200).json({
      success: true,
      message: `${view} photo deleted successfully.`,
      progressPhotos: measurement.progressPhotos,
    });
  } catch (error) {
    console.error("Delete progress photo error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete progress photo.",
    });
  }
};
