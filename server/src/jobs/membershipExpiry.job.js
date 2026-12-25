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

    // STEP 1: Find active memberships that have expired
    const expiredCandidates = await User.find({
      role: "member",
      accountStatus: "approved",
      membershipStatus: "active",
      membershipEndDate: { $lte: currentDate },
    }).select("_id fullName phone membershipEndDate");

    console.log("Expired active memberships found:", expiredCandidates.length);

    // STEP 2: Mark memberships as expired
    const result = await User.updateMany(
      {
        role: "member",
        accountStatus: "approved",
        membershipStatus: "active",
        membershipEndDate: { $lte: currentDate },
      },
      {
        $set: {
          membershipStatus: "expired",
        },
      },
    );

    console.log("Memberships updated:", result.modifiedCount);

    // STEP 3: Find all expired members
    const expiredMembers = await User.find({
      role: "member",
      accountStatus: "approved",
      membershipStatus: "expired",
      membershipEndDate: { $lte: currentDate },
    }).select("_id fullName phone membershipEndDate");

    console.log("Expired members to notify:", expiredMembers.length);

    // STEP 4: Create notifications
    let createdCount = 0;

    for (const member of expiredMembers) {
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
    return { success: false, error: error.message };
  } finally {
    isRunning = false;
  }
};

export const startMembershipExpiryJob = () => {
  console.log("Membership expiry scheduler started.");

  // Run immediately after database connection
  expireMemberships();

  // Run every five minutes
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
