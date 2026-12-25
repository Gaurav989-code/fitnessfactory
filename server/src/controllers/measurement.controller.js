import mongoose from "mongoose";
import Measurement from "../models/Measurement.js";
import {
  measurementSchema,
  updateMeasurementSchema,
} from "../validators/measurement.validator.js";

const validId = (id) => mongoose.Types.ObjectId.isValid(id);

// ADD MEASUREMENT
export const addMeasurement = async (req, res) => {
  try {
    const validation = measurementSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid measurement details.",
        errors: validation.error.issues,
      });
    }

    const measurement = await Measurement.create({
      ...validation.data,
      user: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: "Measurement saved successfully.",
      measurement,
    });
  } catch (error) {
    console.error("Add measurement error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to save measurement.",
    });
  }
};

// GET MY MEASUREMENT HISTORY
export const getMeasurements = async (req, res) => {
  try {
    const measurements = await Measurement.find({
      user: req.user._id,
    }).sort({
      measurementDate: -1,
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: measurements.length,
      measurements,
    });
  } catch (error) {
    console.error("Get measurements error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch measurement history.",
    });
  }
};

// GET ONE MEASUREMENT
export const getMeasurementById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!validId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid measurement ID.",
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

    return res.status(200).json({
      success: true,
      measurement,
    });
  } catch (error) {
    console.error("Get measurement error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch measurement.",
    });
  }
};

// UPDATE MEASUREMENT
export const updateMeasurement = async (req, res) => {
  try {
    const { id } = req.params;

    if (!validId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid measurement ID.",
      });
    }

    const validation = updateMeasurementSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid measurement details.",
        errors: validation.error.issues,
      });
    }

    if (Object.keys(validation.data).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Provide at least one field to update.",
      });
    }

    const measurement = await Measurement.findOneAndUpdate(
      {
        _id: id,
        user: req.user._id,
      },
      {
        $set: validation.data,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!measurement) {
      return res.status(404).json({
        success: false,
        message: "Measurement not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Measurement updated successfully.",
      measurement,
    });
  } catch (error) {
    console.error("Update measurement error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update measurement.",
    });
  }
};

// DELETE MEASUREMENT
export const deleteMeasurement = async (req, res) => {
  try {
    const { id } = req.params;

    if (!validId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid measurement ID.",
      });
    }

    const measurement = await Measurement.findOneAndDelete({
      _id: id,
      user: req.user._id,
    });

    if (!measurement) {
      return res.status(404).json({
        success: false,
        message: "Measurement not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Measurement deleted successfully.",
    });
  } catch (error) {
    console.error("Delete measurement error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete measurement.",
    });
  }
};
