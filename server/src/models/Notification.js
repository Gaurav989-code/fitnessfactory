import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    type: {
      type: String,
      enum: ["membership_expired", "renewal_requested"],
      required: true,
    },

    renewalRequest: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "RenewalRequest",
      default: null,
    },

    title: {
      type: String,
      required: true,
    },

    message: {
      type: String,
      required: true,
    },

    memberName: {
      type: String,
      required: true,
    },

    memberPhone: {
      type: String,
      required: true,
    },

    membershipEndDate: {
      type: Date,
      default: null,
    },

    isRead: {
      type: Boolean,
      default: false,
    },

    readAt: {
      type: Date,
      default: null,
    },

    // Notification stays until admin completes the action.
    isResolved: {
      type: Boolean,
      default: false,
    },

    resolvedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

// Prevent duplicate expiry notifications.
notificationSchema.index(
  {
    user: 1,
    type: 1,
    membershipEndDate: 1,
  },
  {
    unique: true,
    partialFilterExpression: {
      type: "membership_expired",
    },
  },
);

// Prevent duplicate notifications for the same renewal request.
notificationSchema.index(
  {
    renewalRequest: 1,
  },
  {
    unique: true,
    partialFilterExpression: {
      type: "renewal_requested",
    },
  },
);

const Notification = mongoose.model("Notification", notificationSchema);

export default Notification;
