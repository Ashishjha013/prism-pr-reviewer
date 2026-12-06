import type { GithubInstallationStatus } from "@/features/dashboard/lib/types";
import {
  EMPTY_PULL_REQUEST_COUNTS,
  type PullRequestCounts,
} from "@/features/pull-requests/lib/status";
import {
  buildInstallationStatus,
  getUserGithubInstallation,
} from "@/features/github/server/installation";

import { getRecentActivity, type OverviewActivity } from "./activity";
import {
  getRepositorySummary,
  type RepositorySummary,
} from "./repo-summary";
import { getPullRequestCounts } from "@/features/pull-requests/server/get-pull-requests";

export type DashboardOverview = {
  installation: GithubInstallationStatus;
  repositories: RepositorySummary;
  pullRequests: PullRequestCounts;
  recentActivity: OverviewActivity[];
};

const EMPTY_REPOSITORY_SUMMARY: RepositorySummary = {
  totalCount: 0,
  syncedCount: 0,
  syncingCount: 0,
  pendingCount: 0,
  failedCount: 0,
};

export async function getOverview(userId: string): Promise<DashboardOverview> {
  const installation = await getUserGithubInstallation(userId);
  const installationStatus = buildInstallationStatus(installation);

  if (!installation) {
    return {
      installation: installationStatus,
      repositories: EMPTY_REPOSITORY_SUMMARY,
      pullRequests: EMPTY_PULL_REQUEST_COUNTS,
      recentActivity: [],
    };
  }

  const [repositories, pullRequests, recentActivity] = await Promise.all([
    getRepositorySummary(installation.installationId),
    getPullRequestCounts(installation.installationId),
    getRecentActivity(installation.installationId),
  ]);

  return {
    installation: installationStatus,
    repositories,
    pullRequests,
    recentActivity,
  };
}
