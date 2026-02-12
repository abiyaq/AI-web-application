import { clerkClient } from "@clerk/express";

// Middleware to check userId and user's plan
export const auth = async (req, res, next) => {
  try {
    const { userId, has } = req.auth();

    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized user" });
    }

    // Check all plan types
    const hasBasic = await has({ plan: "basic" });
    const hasAdvanced = await has({ plan: "advanced" });
    const hasBusiness = await has({ plan: "business" });

    let currentPlan = "free";

    if (hasBusiness) currentPlan = "business";
    else if (hasAdvanced) currentPlan = "advanced";
    else if (hasBasic) currentPlan = "basic";

    // Load user metadata
    const user = await clerkClient.users.getUser(userId);

    const freeUsage = user.privateMetadata?.free_usage ?? 5; // default free 5 credits

    // If user is on free plan → track free usage
    if (currentPlan === "free") {
      req.free_usage = freeUsage;

    } else {
      // For paid plans → always reset usage to 0
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: {
          free_usage: 0,
        },
      });
      req.free_usage = 0;
    }

    req.plan = currentPlan;
    next();

  } catch (error) {
    console.error("AUTH ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
