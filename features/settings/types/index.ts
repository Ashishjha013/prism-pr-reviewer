import type { UserSubscription } from "@/features/dashboard/lib/types";
import type { UsageSummary } from "@/features/billing/server/usage";

export type SettingsProfile = {
  name: string;
  email: string;
  image: string | null;
  memberSince: string;
};

export type UserSettings = {
  profile: SettingsProfile;
  subscription: UserSubscription;
  usage: UsageSummary;
};
