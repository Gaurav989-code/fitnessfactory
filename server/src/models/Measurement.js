import mongoose from "mongoose";

const measurementSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    measurementDate: {
      type: Date,
      required: true,
      default: Date.now,
    },

    notes: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: "",
    },

    // Basic measurements
    height: {
      value: { type: Number, min: 1 },
      unit: {
        type: String,
        enum: ["cm", "ft-in"],
        default: "cm",
      },
    },

    weight: {
      value: { type: Number, min: 1 },
      unit: {
        type: String,
        enum: ["kg", "lbs"],
        default: "kg",
      },
    },

    // Health and fitness metrics
    heartRate: { type: Number, min: 1 },
    bodyFat: { type: Number, min: 0, max: 100 },
    bloodPressure: {
      systolic: { type: Number, min: 1 },
      diastolic: { type: Number, min: 1 },
    },
    bmi: { type: Number, min: 0 },
    bmr: { type: Number, min: 0 },
    visceralFat: { type: Number, min: 0 },
    subcutaneousFat: { type: Number, min: 0 },
    bodyMetabolicAge: { type: Number, min: 0 },
    muscleMass: { type: Number, min: 0 },

    // Body circumference measurements
    measurementUnit: {
      type: String,
      enum: ["cm", "inches"],
      default: "cm",
    },

    bodyMeasurements: {
      neck: Number,
      shoulder: Number,
      bust: Number,
      chest: Number,

      upperArm: Number,
      forearm: Number,
      wrist: Number,

      upperAbdomen: Number,
      lowerAbdomen: Number,
      waist: Number,
      midway: Number,

      hips: Number,

      thigh: Number,
      calf: Number,
      ankle: Number,
    },

    // Progress photos
    progressPhotos: {
      front: {
        url: { type: String, default: "" },
        publicId: { type: String, default: "" },
      },
      back: {
        url: { type: String, default: "" },
        publicId: { type: String, default: "" },
      },
      side: {
        url: { type: String, default: "" },
        publicId: { type: String, default: "" },
      },
    },
  },
  {
    timestamps: true,
  },
);

// Efficient history queries for each member
measurementSchema.index({
  user: 1,
  measurementDate: -1,
});

const Measurement = mongoose.model("Measurement", measurementSchema);

export default Measurement;
