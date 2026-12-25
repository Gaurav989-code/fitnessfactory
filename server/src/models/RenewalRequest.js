
import mongoose from "mongoose";

const renewalRequestSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    plan: {
      type: String,
      enum: ["1-month", "3-months", "6-months", "12-months", "custom"],
      required: true,
    },

    durationDays: {
      type: Number,
      required: true,
      min: 1,
      max: 3650,
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    reviewedAt: {
      type: Date,
      default: null,
    },

    adminNote: {
      type: String,
      trim: true,
      default: "",
      maxlength: 500,
    },
  },
  { timestamps: true }
);

// Prevent multiple pending renewal requests from the same member.
renewalRequestSchema.index(
  { user: 1 },
  {
    unique: true,
    partialFilterExpression: { status: "pending" },
  }
);

const RenewalRequest = mongoose.model(
  "RenewalRequest",
  renewalRequestSchema
);

export default RenewalRequest;
