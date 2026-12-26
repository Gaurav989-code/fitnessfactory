import mongoose from "mongoose";
import User from "../models/User.js";
import FitnessProfile from "../models/FitnessProfile.js";
import Measurement from "../models/Measurement.js";
import PreviousMember from "../models/PreviousMember.js";
import cloudinary from "../config/cloudinary.js";

// Helper: validate MongoDB ID
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// GET ALL MEMBERS

export const getAllUsers = async (req, res) => {
  try {
    const {
      search = "",
      status = "all",
      page = "1",
      limit = "10",
      sort = "newest",
    } = req.query;

    const currentPage = Number(page);
    const pageLimit = Number(limit);

    if (
      !Number.isInteger(currentPage) ||
      currentPage < 1 ||
      !Number.isInteger(pageLimit) ||
      pageLimit < 1 ||
      pageLimit > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid pagination values.",
      });
    }

    const allowedStatuses = ["all", "pending", "approved", "rejected"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid account status.",
      });
    }

    if (!["newest", "oldest"].includes(sort)) {
      return res.status(400).json({
        success: false,
        message: "Invalid sort option.",
      });
    }

    const filter = { role: "member" };

    if (status !== "all") {
      filter.accountStatus = status;
    }

    const safeSearch = String(search).trim().slice(0, 100);

    if (safeSearch) {
      const escapedSearch = safeSearch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        { fullName: { $regex: escapedSearch, $options: "i" } },
        { email: { $regex: escapedSearch, $options: "i" } },
        { phone: { $regex: escapedSearch, $options: "i" } },
      ];
    }

    const skip = (currentPage - 1) * pageLimit;
    const sortOrder = sort === "oldest" ? 1 : -1;

    const [users, total] = await Promise.all([
      User.find(filter)
        .select("-password -__v")
        .sort({ createdAt: sortOrder, _id: sortOrder })
        .skip(skip)
        .limit(pageLimit)
        .lean(),

      User.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      count: users.length,
      users,
      pagination: {
        total,
        page: currentPage,
        limit: pageLimit,
        totalPages: Math.ceil(total / pageLimit),
        hasNextPage: currentPage * pageLimit < total,
        hasPreviousPage: currentPage > 1,
      },
    });
  } catch (error) {
    console.error("Get users error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch members.",
    });
  }
};

// GET PENDING MEMBERS
export const getPendingUsers = async (req, res) => {
  try {
    const users = await User.find({
      role: "member",
      accountStatus: "pending",
    })
      .select("-password")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    console.error("Get pending users error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch pending registrations.",
    });
  }
};

// APPROVE MEMBER

export const approveUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { plan, durationDays } = req.body;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid member ID.",
      });
    }

    const allowedPlans = {
      "1-month": 30,
      "3-months": 90,
      "6-months": 180,
      "12-months": 365,
    };

    let finalDuration;

    if (plan === "custom") {
      finalDuration = Number(durationDays);

      if (
        !Number.isInteger(finalDuration) ||
        finalDuration < 1 ||
        finalDuration > 3650
      ) {
        return res.status(400).json({
          success: false,
          message: "Custom membership must be between 1 and 3650 days.",
        });
      }
    } else if (Object.hasOwn(allowedPlans, plan)) {
      finalDuration = allowedPlans[plan];
    } else {
      return res.status(400).json({
        success: false,
        message: "Please select a valid membership plan.",
      });
    }

    const user = await User.findOne({
      _id: id,
      role: "member",
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Member not found.",
      });
    }

    if (user.accountStatus === "approved") {
      return res.status(400).json({
        success: false,
        message: "This member is already approved.",
      });
    }

    const startDate = new Date();
    const endDate = new Date(startDate);

    endDate.setDate(endDate.getDate() + finalDuration);

    user.accountStatus = "approved";
    user.approvedBy = req.user._id;
    user.approvedAt = startDate;

    user.rejectedBy = null;
    user.rejectedAt = null;

    user.membershipPlan = plan;
    user.membershipDurationDays = finalDuration;
    user.membershipStartDate = startDate;
    user.membershipEndDate = endDate;
    user.membershipStatus = "active";
    user.lastRenewedAt = null;

    user.membershipHistory.push({
      plan,
      durationDays: finalDuration,
      startDate,
      endDate,
      action: "approved",
      updatedBy: req.user._id,
    });

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Member approved and membership activated successfully.",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        accountStatus: user.accountStatus,
        membershipPlan: user.membershipPlan,
        membershipDurationDays: user.membershipDurationDays,
        membershipStartDate: user.membershipStartDate,
        membershipEndDate: user.membershipEndDate,
        membershipStatus: user.membershipStatus,
      },
    });
  } catch (error) {
    console.error("Approve user error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to approve member.",
    });
  }
};

// REJECT MEMBER
export const rejectUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid member ID.",
      });
    }

    const user = await User.findOne({
      _id: id,
      role: "member",
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Member not found.",
      });
    }

    user.accountStatus = "rejected";
    user.rejectedBy = req.user._id;
    user.rejectedAt = new Date();

    user.approvedBy = null;
    user.approvedAt = null;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Member registration rejected.",
    });
  } catch (error) {
    console.error("Reject user error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to reject member.",
    });
  }
};

// DELETE MEMBER, ARCHIVE CONTACT AND REMOVE ASSOCIATED DATA
export const deleteUser = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid member ID.",
      });
    }

    if (req.user._id.toString() === id) {
      return res.status(403).json({
        success: false,
        message: "You cannot delete your own admin account.",
      });
    }

    let photoPublicIds = [];

    await session.withTransaction(async () => {
      const user = await User.findOne({
        _id: id,
        role: "member",
      }).session(session);

      if (!user) {
        const error = new Error("Member not found.");
        error.statusCode = 404;
        throw error;
      }

      // Collect Cloudinary IDs before deleting measurements.
      const measurements = await Measurement.find({
        user: user._id,
      })
        .select("progressPhotos")
        .session(session)
        .lean();

      photoPublicIds = measurements.flatMap((measurement) =>
        ["front", "back", "side"]
          .map((side) => measurement.progressPhotos?.[side]?.publicId)
          .filter(Boolean),
      );

      // Archive ONLY name and phone number.
      await PreviousMember.create(
        [
          {
            fullName: user.fullName,
            phone: user.phone,
          },
        ],
        { session },
      );

      // Delete all member-related MongoDB records.
      await FitnessProfile.deleteMany({ user: user._id }, { session });

      await Measurement.deleteMany({ user: user._id }, { session });

      await User.deleteOne({ _id: user._id }, { session });
    });

    // Delete Cloudinary photos after MongoDB transaction commits.
    const cloudinaryResults = await Promise.allSettled(
      photoPublicIds.map((publicId) =>
        cloudinary.uploader.destroy(publicId, {
          resource_type: "image",
        }),
      ),
    );

    const failedPhotoDeletions = cloudinaryResults.filter(
      (result) =>
        result.status === "rejected" || result.value?.result === "error",
    ).length;

    return res.status(200).json({
      success: true,
      message: "Member data deleted and contact information archived.",
      archivedContact: true,
      photosDeleted: photoPublicIds.length - failedPhotoDeletions,
      failedPhotoDeletions,
    });
  } catch (error) {
    console.error("Delete member error:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode ? error.message : "Unable to delete member.",
    });
  } finally {
    await session.endSession();
  }
};

// GET /api/admin/users/:id/details

// GET /api/admin/users/:id/details
export const getMemberDetails = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid member ID.",
      });
    }

    const member = await User.findOne({
      _id: id,
      role: "member",
    }).select("-password -__v");

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member not found.",
      });
    }

    const [fitnessProfile, measurements, totalMeasurements] = await Promise.all(
      [
        FitnessProfile.findOne({ user: member._id }).lean(),

        Measurement.find({ user: member._id })
          .sort({ measurementDate: -1 })
          .limit(20)
          .lean(),

        Measurement.countDocuments({ user: member._id }),
      ],
    );

    const latestMeasurement = measurements[0] || null;
    const firstMeasurement = measurements[measurements.length - 1] || null;

    let weightChange = null;

    if (
      firstMeasurement?.weight?.value != null &&
      latestMeasurement?.weight?.value != null &&
      firstMeasurement.weight.unit === latestMeasurement.weight.unit
    ) {
      weightChange = Number(
        (
          latestMeasurement.weight.value - firstMeasurement.weight.value
        ).toFixed(2),
      );
    }

    // Membership information
    const membership = {
      membershipPlan: member.membershipPlan || null,
      membershipDurationDays: member.membershipDurationDays || null,
      membershipStartDate: member.membershipStartDate || null,
      membershipEndDate: member.membershipEndDate || null,
      membershipStatus: member.membershipStatus || "inactive",
      lastRenewedAt: member.lastRenewedAt || null,
      membershipHistory: member.membershipHistory || [],
    };

    return res.status(200).json({
      success: true,

      member: {
        _id: member._id,
        fullName: member.fullName,
        email: member.email,
        phone: member.phone,
        role: member.role,
        accountStatus: member.accountStatus,
        createdAt: member.createdAt,
        approvedAt: member.approvedAt,

        ...membership,
      },

      fitnessProfile,

      // Keep both names for frontend compatibility
      progress: {
        totalMeasurements,
        latestMeasurement,
        weightChange,
        weightUnit: latestMeasurement?.weight?.unit || null,
      },

      progressSummary: {
        totalMeasurements,
        firstWeight: firstMeasurement?.weight?.value ?? null,
        latestWeight: latestMeasurement?.weight?.value ?? null,
        weightChange,
      },

      measurements,
      measurementsLimit: 20,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/admin/dashboard-stats
export const getDashboardStats = async (req, res, next) => {
  try {
    // Use Indian Standard Time for today's and this month's statistics.
    const now = new Date();

    const indiaDate = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(now);

    const [year, month, day] = indiaDate.split("-").map(Number);

    const startOfToday = new Date(`${indiaDate}T00:00:00+05:30`);

    const startOfTomorrow = new Date(
      new Date(startOfToday).getTime() + 24 * 60 * 60 * 1000,
    );

    const startOfMonth = new Date(
      `${year}-${String(month).padStart(2, "0")}-01T00:00:00+05:30`,
    );

    const [
      totalMembers,
      approvedMembers,
      pendingMembers,
      rejectedMembers,
      registrationsToday,
      registrationsThisMonth,
      recentMembers,
    ] = await Promise.all([
      User.countDocuments({ role: "member" }),

      User.countDocuments({
        role: "member",
        accountStatus: "approved",
      }),

      User.countDocuments({
        role: "member",
        accountStatus: "pending",
      }),

      User.countDocuments({
        role: "member",
        accountStatus: "rejected",
      }),

      User.countDocuments({
        role: "member",
        createdAt: {
          $gte: startOfToday,
          $lt: startOfTomorrow,
        },
      }),

      User.countDocuments({
        role: "member",
        createdAt: { $gte: startOfMonth },
      }),

      User.find({ role: "member" })
        .select("fullName email phone accountStatus createdAt")
        .sort({ createdAt: -1 })
        .limit(10)
        .lean(),
    ]);

    return res.status(200).json({
      success: true,
      stats: {
        totalMembers,
        approvedMembers,
        pendingMembers,
        rejectedMembers,
        registrationsToday,
        registrationsThisMonth,
      },
      recentMembers,
      generatedAt: now,
    });
  } catch (error) {
    next(error);
  }
};

// GET PREVIOUS MEMBERS
export const getPreviousMembers = async (req, res) => {
  try {
    const { search = "", page = "1", limit = "10" } = req.query;

    const currentPage = Number(page);
    const pageLimit = Number(limit);

    if (
      !Number.isInteger(currentPage) ||
      currentPage < 1 ||
      !Number.isInteger(pageLimit) ||
      pageLimit < 1 ||
      pageLimit > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid pagination values.",
      });
    }

    const filter = {};
    const safeSearch = String(search).trim().slice(0, 100);

    if (safeSearch) {
      const escapedSearch = safeSearch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        { fullName: { $regex: escapedSearch, $options: "i" } },
        { phone: { $regex: escapedSearch, $options: "i" } },
      ];
    }

    const skip = (currentPage - 1) * pageLimit;

    const [members, total] = await Promise.all([
      PreviousMember.find(filter)
        .select("fullName phone createdAt")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(pageLimit)
        .lean(),

      PreviousMember.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      members,
      pagination: {
        total,
        page: currentPage,
        limit: pageLimit,
        totalPages: Math.ceil(total / pageLimit),
      },
    });
  } catch (error) {
    console.error("Previous members error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch previous members.",
    });
  }
};
