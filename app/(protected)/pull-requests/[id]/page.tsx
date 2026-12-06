import { redirect } from "next/navigation";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";

export default async function LegacyPullRequestDetailPage({
  params,
}: PageProps<"/pull-requests/[id]">) {
  const { id } = await params;
  redirect(`${DASHBOARD_ROUTES.pullRequests}/${id}`);
}