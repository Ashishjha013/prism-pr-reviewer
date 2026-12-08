import type { UserSubscription } from "@/features/dashboard/lib/types";
import { getRazorpay } from "@/features/billing/lib/razorpay";
import { prisma } from "@/lib/db";

export async function getUserSubscription(
  userId: string,
): Promise<UserSubscription> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      plan: true,
      subscriptionStatus: true,
      subscriptionRenewsAt: true,
    },
  });

  if (!user) {
    throw new Error("User not found while loading subscription.");
  }

  const renewsAt = user.subscriptionRenewsAt?.toISOString() ?? null;

  if (user.subscriptionStatus === "pending") {
    return {
      plan: "free",
      status: "trialing",
      renewsAt,
      cancelAtPeriodEnd: false,
    };
  }

  if (user.plan !== "pro") {
    return {
      plan: "free",
      status:
        user.subscriptionStatus === "canceled" ||
        user.subscriptionStatus === "halted"
          ? "canceled"
          : "active",
      renewsAt: null,
      cancelAtPeriodEnd: false,
    };
  }

  if (user.subscriptionStatus === "canceled") {
    const stillActive =
      user.subscriptionRenewsAt !== null &&
      user.subscriptionRenewsAt > new Date();

    if (stillActive) {
      return { plan: "pro", status: "active", renewsAt, cancelAtPeriodEnd: true };
    }

    return {
      plan: "free",
      status: "canceled",
      renewsAt,
      cancelAtPeriodEnd: false,
    };
  }

  if (user.subscriptionStatus === "active") {
    return { plan: "pro", status: "active", renewsAt, cancelAtPeriodEnd: false };
  }

  return {
    plan: "free",
    status: "canceled",
    renewsAt,
    cancelAtPeriodEnd: false,
  };
}

export async function createProSubscription(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      razorpaySubscriptionId: true,
      subscriptionStatus: true,
    },
  });

  if (!user) {
    throw new Error("User not found while starting subscription.");
  }

  const subscription = await getUserSubscription(userId);

  if (subscription.plan === "pro" && subscription.status === "active") {
    throw new Error("You already have an active Pro subscription.");
  }

  if (user.subscriptionStatus === "pending" && user.razorpaySubscriptionId) {
    return { subscriptionId: user.razorpaySubscriptionId };
  }

  const planId = process.env.RAZORPAY_PLAN_ID;
  if (!planId) {
    throw new Error("Razorpay plan is not configured.");
  }

  const razorpaySubscription = await getRazorpay().subscriptions.create({
    plan_id: planId,
    total_count: 12,
    customer_notify: 1,
    notes: { userId },
  });

  await prisma.user.update({
    where: { id: userId },
    data: {
      razorpaySubscriptionId: razorpaySubscription.id,
      subscriptionStatus: "pending",
    },
  });

  return { subscriptionId: razorpaySubscription.id };
}

export async function cancelProSubscription(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      razorpaySubscriptionId: true,
      subscriptionStatus: true,
    },
  });

  if (!user?.razorpaySubscriptionId) {
    throw new Error("No active subscription found.");
  }

  if (user.subscriptionStatus === "canceled") {
    throw new Error("This subscription is already scheduled to cancel.");
  }

  await getRazorpay().subscriptions.cancel(user.razorpaySubscriptionId, 1);

  await prisma.user.update({
    where: { id: userId },
    data: { subscriptionStatus: "canceled" },
  });
}
