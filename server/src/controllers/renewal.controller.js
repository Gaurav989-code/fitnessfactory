import RenewalRequest from "../models/RenewalRequest.js";
import mongoose from "mongoose";
import User from "../models/User.js";
import Notification from "../models/Notification.js";

const PLAN_DURATIONS = {
  "1-month": 30,
  "3-months": 90,
  "6-months": 180,
  "12-months": 365,
};

// @desc   Submit membership renewal request
// @route  POST /api/renewals
// @access Member
export const createRenewalRequest = async (req, res) => {
  try {
    const { plan, durationDays } = req.body;

    if (!PLAN_DURATIONS[plan] && plan !== "custom") {
      return res.status(400).json({
        success: false,
        message: "Please select a valid membership plan.",
      });
    }

    let finalDuration = PLAN_DURATIONS[plan];

    if (plan === "custom") {
      finalDuration = Number(durationDays);

      if (
        !Number.isInteger(finalDuration) ||
        finalDuration < 1 ||
        finalDuration > 3650
      ) {
        return res.status(400).json({
          success: false,
          message: "Custom duration must be between 1 and 3650 days.",
        });
      }
    }

    const userId = req.user._id;

    if (req.user.role !== "member") {
      return res.status(403).json({
        success: false,
        message: "Only members can request membership renewal.",
      });
    }

    if (req.user.accountStatus !== "approved") {
      return res.status(403).json({
        success: false,
        message: "Your account is not approved.",
      });
    }

    const existingRequest = await RenewalRequest.findOne({
      user: userId,
      status: "pending",
    });

    if (existingRequest) {
      return res.status(409).json({
        success: false,
        message: "You already have a pending renewal request.",
        request: existingRequest,
      });
    }

    const renewalRequest = await RenewalRequest.create([
      {
        user: userId,
        plan,
        durationDays: finalDuration,
      },
    ]);

    const createdRequest = renewalRequest[0];

    // Create admin notification
    await Notification.create({
      user: userId,
      type: "renewal_requested",
      renewalRequest: createdRequest._id,
      title: "New Membership Renewal Request",
      message: `${req.user.fullName} has submitted a membership renewal request for ${finalDuration} days.`,
      memberName: req.user.fullName,
      memberPhone: req.user.phone,
    });

    return res.status(201).json({
      success: true,
      message: "Membership renewal request submitted successfully.",
      request: createdRequest,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "You already have a pending renewal request.",
      });
    }

    console.error("Create renewal request error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit renewal request.",
    });
  }
};

// @desc   Get logged-in member's renewal requests
// @route  GET /api/renewals/my-requests
// @access Member
export const getMyRenewalRequests = async (req, res) => {
  try {
    const requests = await RenewalRequest.find({
      user: req.user._id,
    })
      .sort({ createdAt: -1 })
      .populate("reviewedBy", "fullName");

    return res.status(200).json({
      success: true,
      count: requests.length,
      requests,
    });
  } catch (error) {
    console.error("Get renewal requests error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch renewal requests.",
    });
  }
};

// @desc Get all renewal requests (admin)
// @route GET /api/renewals/admin
export const getAllRenewalRequests = async (req, res) => {
  try {
    const requests = await RenewalRequest.find()
      .populate(
        "user",
        "fullName email phone membershipStatus membershipEndDate",
      )
      .populate("reviewedBy", "fullName")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: requests.length,
      requests,
    });
  } catch (error) {
    console.error("Get renewal requests error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch renewal requests.",
    });
  }
};

// @desc Approve renewal request
// @route PATCH /api/renewals/:id/approve
export const approveRenewalRequest = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    const request = await RenewalRequest.findById(req.params.id).session(
      session,
    );

    if (!request) {
      await session.abortTransaction();
      return res.status(404).json({
        success: false,
        message: "Renewal request not found.",
      });
    }

    if (request.status !== "pending") {
      await session.abortTransaction();
      return res.status(400).json({
        success: false,
        message: "This request has already been reviewed.",
      });
    }

    const member = await User.findById(request.user).session(session);

    if (!member || member.accountStatus !== "approved") {
      await session.abortTransaction();
      return res.status(404).json({
        success: false,
        message: "Approved member account not found.",
      });
    }

    const now = new Date();

    // Extend from the existing expiry date if still active.
    const startDate =
      member.membershipEndDate && member.membershipEndDate > now
        ? new Date(member.membershipEndDate)
        : now;

    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + request.durationDays);

    member.membershipPlan = request.plan;
    member.membershipDurationDays = request.durationDays;
    member.membershipStartDate = startDate;
    member.membershipEndDate = endDate;
    member.membershipStatus = "active";
    member.lastRenewedAt = now;

    member.membershipHistory.push({
      plan: request.plan,
      durationDays: request.durationDays,
      startDate,
      endDate,
      action: "renewed",
      updatedBy: req.user._id,
    });

    request.status = "approved";
    request.reviewedBy = req.user._id;
    request.reviewedAt = now;
    request.adminNote = req.body.adminNote || "";

    await member.save({ session });
    await request.save({ session });

    // Resolve the corresponding renewal notification.
    await Notification.updateOne(
      {
        renewalRequest: request._id,
        type: "renewal_requested",
        isResolved: false,
      },
      {
        $set: {
          isResolved: true,
          resolvedAt: now,
        },
      },
      { session },
    );

    await session.commitTransaction();

    res.status(200).json({
      success: true,
      message: "Membership renewal approved successfully.",
      request,
      membership: {
        plan: member.membershipPlan,
        startDate: member.membershipStartDate,
        endDate: member.membershipEndDate,
        status: member.membershipStatus,
      },
    });
  } catch (error) {
    await session.abortTransaction();
    console.error("Approve renewal error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to approve renewal request.",
    });
  } finally {
    await session.endSession();
  }
};

// @desc Reject renewal request
// @route PATCH /api/renewals/:id/reject

export const rejectRenewalRequest = async (req, res) => {
  try {
    const request = await RenewalRequest.findOneAndUpdate(
      {
        _id: req.params.id,
        status: "pending",
      },
      {
        $set: {
          status: "rejected",
          reviewedBy: req.user._id,
          reviewedAt: new Date(),
          adminNote: req.body.adminNote || "",
        },
      },
      { new: true, runValidators: true },
    );

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Pending renewal request not found.",
      });
    }

    // Resolve the corresponding admin notification.
    await Notification.updateOne(
      {
        renewalRequest: request._id,
        type: "renewal_requested",
        isResolved: { $ne: true },
      },
      {
        $set: {
          isResolved: true,
          resolvedAt: new Date(),
        },
      },
    );

    return res.status(200).json({
      success: true,
      message: "Renewal request rejected.",
      request,
    });
  } catch (error) {
    console.error("Reject renewal error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to reject renewal request.",
    });
  }
};
