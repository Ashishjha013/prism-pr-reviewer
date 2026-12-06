import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import { getPullRequestStatusLabel } from "@/features/pull-requests/lib/status";
import { prisma } from "@/lib/db";

export type OverviewActivity = {
  id: string;
  kind: "pull-request" | "repository-sync";
  title: string;
  description: string;
  occurredAt: Date;
  href: string;
};

function getPullRequestActivityTitle(status: string) {
  switch (status) {
    case "reviewed":
      return "AI review completed";
    case "processing":
      return "AI review in progress";
    case "rate_limited":
      return "Review rate limited";
    case "pending":
      return "Pull request queued";
    default:
      return `Pull request ${getPullRequestStatusLabel(status)}`;
  }
}

function getRepositoryActivityTitle(status: string) {
  switch (status) {
    case "synced":
      return "Codebase sync completed";
    case "syncing":
      return "Codebase sync in progress";
    case "failed":
      return "Codebase sync failed";
    default:
      return "Repository sync status updated";
  }
}

export async function getRecentActivity(
  installationId: number,
  limit = 8,
): Promise<OverviewActivity[]> {
  const [pullRequests, repositorySyncs] = await Promise.all([
    prisma.pullRequest.findMany({
      where: { installationId },
      orderBy: { updatedAt: "desc" },
      take: limit,
      select: {
        id: true,
        repoFullName: true,
        prNumber: true,
        title: true,
        status: true,
        updatedAt: true,
      },
    }),
    prisma.repoSync.findMany({
      where: { installationId },
      orderBy: { updatedAt: "desc" },
      take: limit,
      select: {
        id: true,
        repoFullName: true,
        status: true,
        updatedAt: true,
      },
    }),
  ]);

  const activity: OverviewActivity[] = [
    ...pullRequests.map((pullRequest) => ({
      id: `pull-request:${pullRequest.id}`,
      kind: "pull-request" as const,
      title: getPullRequestActivityTitle(pullRequest.status),
      description: `${pullRequest.repoFullName} #${pullRequest.prNumber} · ${pullRequest.title}`,
      occurredAt: pullRequest.updatedAt,
      href: `${DASHBOARD_ROUTES.pullRequests}/${pullRequest.id}`,
    })),
    ...repositorySyncs.map((sync) => ({
      id: `repository-sync:${sync.id}`,
      kind: "repository-sync" as const,
      title: getRepositoryActivityTitle(sync.status),
      description: sync.repoFullName,
      occurredAt: sync.updatedAt,
      href: DASHBOARD_ROUTES.repos,
    })),
  ];

  return activity
    .sort((a, b) => b.occurredAt.getTime() - a.occurredAt.getTime())
    .slice(0, limit);
}
