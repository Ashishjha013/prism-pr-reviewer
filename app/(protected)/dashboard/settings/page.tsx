import type { Metadata } from "next";
import { requireAuth } from "@/features/auth/actions";
import { getUserSettings } from "@/features/settings/server/get-settings";
import { DashboardHeader } from "@/features/dashboard/components/dashboard-header";
import { SettingsContent } from "@/features/dashboard/components/settings-content";
import { getInstallationStatus } from "@/features/github/server/installation";

export const metadata: Metadata = {
  title: "Settings · Dashboard",
};

export default async function DashboardSettingsPage() {
  const session = await requireAuth();
  const [settings, installation] = await Promise.all([
    getUserSettings(session.user.id),
    getInstallationStatus(session.user.id),
  ]);

  return (
    <>
      <DashboardHeader
        title="Settings"
        description="Manage your account, subscription, GitHub connection, and appearance."
      />
      <SettingsContent
        profile={settings.profile}
        subscription={settings.subscription}
        usage={settings.usage}
        installation={installation}
      />
    </>
  );
}
