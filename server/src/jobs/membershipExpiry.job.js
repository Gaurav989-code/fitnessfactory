import cron from "node-cron";
import User from "../models/User.js";
import Notification from "../models/Notification.js";

let isRunning = false;

export const expireMemberships = async () => {
  if (isRunning) {
    console.log("Expiry job already running. Skipping.");
    return;
  }

  isRunning = true;

  try {
    const currentDate = new Date();

    console.log("\n========== MEMBERSHIP EXPIRY CHECK ==========");
    console.log("Current date:", currentDate.toISOString());

    // STEP 1: Find members whose active memberships have expired.
    const expiredCandidates = await User.find({
      role: "member",
      accountStatus: "approved",
      membershipStatus: "active",
      membershipEndDate: { $lte: currentDate },
    }).select("_id fullName phone membershipEndDate");

    console.log("Expired active memberships found:", expiredCandidates.length);

    if (expiredCandidates.length === 0) {
      console.log("No new expired memberships found.");
      console.log("========== EXPIRY CHECK COMPLETED ==========\n");

      return {
        success: true,
        expiredCount: 0,
        notificationCount: 0,
      };
    }

    // STEP 2: Mark only the identified memberships as expired.
    const expiredIds = expiredCandidates.map((member) => member._id);

    const result = await User.updateMany(
      {
        _id: { $in: expiredIds },
        membershipStatus: "active",
      },
      {
        $set: {
          membershipStatus: "expired",
        },
      },
    );

    console.log("Memberships updated:", result.modifiedCount);

    // STEP 3: Create one notification for each newly expired membership.
    let createdCount = 0;

    for (const member of expiredCandidates) {
      const notification = await Notification.updateOne(
        {
          user: member._id,
          type: "membership_expired",
          membershipEndDate: member.membershipEndDate,
        },
        {
          $setOnInsert: {
            user: member._id,
            type: "membership_expired",
            title: "Membership Expired",
            message: `${member.fullName}'s gym membership has expired.`,
            memberName: member.fullName,
            memberPhone: member.phone,
            membershipEndDate: member.membershipEndDate,
            isRead: false,
          },
        },
        { upsert: true },
      );

      if (notification.upsertedCount > 0) {
        createdCount++;
      }
    }

    console.log("New notifications created:", createdCount);
    console.log("========== EXPIRY CHECK COMPLETED ==========\n");

    return {
      success: true,
      expiredCount: result.modifiedCount,
      notificationCount: createdCount,
    };
  } catch (error) {
    console.error("Membership expiry job failed:", error);

    return {
      success: false,
      error: error.message,
    };
  } finally {
    isRunning = false;
  }
};

export const startMembershipExpiryJob = () => {
  console.log("Membership expiry scheduler started.");

  // Run immediately after database connection.
  expireMemberships();

  // Run every five minutes.
  cron.schedule(
    "*/5 * * * *",
    () => {
      expireMemberships();
    },
    {
      timezone: "Asia/Kolkata",
    },
  );
};
