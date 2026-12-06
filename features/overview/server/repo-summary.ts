import { getInstallationReposPage } from "@/features/github/server/repos";
import { prisma } from "@/lib/db";

export type RepositorySummary = {
  totalCount: number;
  syncedCount: number;
  syncingCount: number;
  pendingCount: number;
  failedCount: number;
};

export async function getRepositorySummary(
  installationId: number,
): Promise<RepositorySummary> {
  const [repositories, syncGroups] = await Promise.all([
    getInstallationReposPage(installationId, 1),
    prisma.repoSync.groupBy({
      by: ["status"],
      where: { installationId },
      _count: { _all: true },
    }),
  ]);

  const summary: RepositorySummary = {
    totalCount: repositories.totalCount,
    syncedCount: 0,
    syncingCount: 0,
    pendingCount: 0,
    failedCount: 0,
  };

  for (const group of syncGroups) {
    switch (group.status) {
      case "synced":
        summary.syncedCount = group._count._all;
        break;
      case "syncing":
        summary.syncingCount = group._count._all;
        break;
      case "pending":
        summary.pendingCount = group._count._all;
        break;
      case "failed":
        summary.failedCount = group._count._all;
        break;
    }
  }

  return summary;
}
