import type { SubscriptionPlan } from "@/features/dashboard/lib/types";

export const PLAN_DETAILS: Record<
  SubscriptionPlan,
  { label: string; features: string[] }
> = {
  free: {
    label: "Free",
    features: [
      "Up to 5 AI reviews per month",
      "Public and private repositories",
      "Community support",
    ],
  },
  pro: {
    label: "Pro",
    features: [
      "Unlimited AI reviews on connected repositories",
      "Public and private repository support",
      "Priority support",
    ],
  },
};
