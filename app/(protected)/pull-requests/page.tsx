import { redirect } from "next/navigation";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";

export default function LegacyPullRequestsPage() {
  redirect(DASHBOARD_ROUTES.pullRequests);
}