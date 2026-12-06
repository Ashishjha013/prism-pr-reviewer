import type { Metadata } from "next";
import { DashboardHeader } from "@/features/dashboard/components/dashboard-header";
import {
  PULL_REQUEST_STATUSES,
  type PullRequestStatusFilter,
} from "@/features/pull-requests/lib/status";
import { PullRequestsList } from "@/features/pull-requests/components/pull-requests-list";
import { GitHubNotConnected } from "@/features/pull-requests/components/github-not-connected";
import { getPullRequests } from "@/features/pull-requests/server/get-pull-requests";
import { requireAuth } from "@/features/auth/actions";

export const metadata: Metadata = {
  title: "Pull requests · Dashboard",
};

function parseStatusFilter(
  value: string | string[] | undefined,
): PullRequestStatusFilter {
  if (typeof value !== "string") {
    return "all" satisfies PullRequestStatusFilter;
  }
  return (
    PULL_REQUEST_STATUSES.find((status) => status === value) ?? "all"
  );
}

export default async function DashboardPullRequestsPage({
  searchParams,
}: PageProps<"/dashboard/pull-requests">) {
  const session = await requireAuth();
  const params = await searchParams;
  const statusFilter = parseStatusFilter(params.status);
  const query =
    typeof params.q === "string" ? params.q.trim().slice(0, 100) : "";
  const rawPage = typeof params.page === "string" ? Number(params.page) : 1;
  const page =
    Number.isSafeInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const data = await getPullRequests(session.user.id, {
    status: statusFilter === "all" ? undefined : statusFilter,
    query,
    page,
  });

  return (
    <>
      <DashboardHeader
        title="Pull requests"
        description="AI reviews for pull requests across your connected repositories."
      />
      {data ? (
        <PullRequestsList
          data={data}
          statusFilter={statusFilter}
          query={query}
        />
      ) : (
        <GitHubNotConnected />
      )}
    </>
  );
}
