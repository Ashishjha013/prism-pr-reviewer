import {
  getUserSubscription,
} from "@/features/billing/server/subscription";
import { getUsageSummary } from "@/features/billing/server/usage";
import { prisma } from "@/lib/db";
import type { UserSettings } from "../types";

export async function getUserSettings(userId: string): Promise<UserSettings> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      name: true,
      email: true,
      image: true,
      createdAt: true,
    },
  });

  if (!user) {
    throw new Error("User not found while loading settings.");
  }

  const [subscription, usage] = await Promise.all([
    getUserSubscription(userId),
    getUsageSummary(userId),
  ]);

  return {
    profile: {
      name: user.name,
      email: user.email,
      image: user.image,
      memberSince: user.createdAt.toISOString(),
    },
    subscription,
    usage,
  };
}
