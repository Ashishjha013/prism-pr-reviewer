import type { Metadata } from "next";
import { DashboardHeader } from "@/features/dashboard/components/dashboard-header";
import { OverviewContent } from "@/features/overview/components/overview-content";
import { getOverview } from "@/features/overview/server/get-overview";
import { requireAuth } from "@/features/auth/actions";

export const metadata: Metadata = {
  title: "Overview · Dashboard",
};

export default async function DashboardPage() {
  const session = await requireAuth();
  const overview = await getOverview(session.user.id);

  return (
    <>
      <DashboardHeader
        title="Overview"
        description="A live snapshot of your connected GitHub workspace."
      />
      <OverviewContent overview={overview} />
    </>
  );
}
