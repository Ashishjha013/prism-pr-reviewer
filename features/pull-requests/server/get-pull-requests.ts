import type { Prisma, PullRequest } from "@/lib/generated/prisma/client";
import { prisma } from "@/lib/db";

import {
  EMPTY_PULL_REQUEST_COUNTS,
  type PullRequestCounts,
  type PullRequestStatus,
} from "../lib/status";
import { PULL_REQUESTS_PER_PAGE } from "../lib/constants";

export type PullRequestListItem = Pick<
  PullRequest,
  | "id"
  | "repoFullName"
  | "prNumber"
  | "title"
  | "authorLogin"
  | "baseBranch"
  | "status"
  | "updatedAt"
>;

export type PullRequestListData = {
  accountLogin: string | null;
  counts: PullRequestCounts;
  pullRequests: PullRequestListItem[];
  matchedCount: number;
  page: number;
  pageCount: number;
};

type StatusGroup = {
  status: string;
  _count: { _all: number };
};

function buildPullRequestCounts(groups: StatusGroup[]): PullRequestCounts {
  const counts = { ...EMPTY_PULL_REQUEST_COUNTS };

  for (const group of groups) {
    counts.total += group._count._all;
    if (
      group.status === "pending" ||
      group.status === "processing" ||
      group.status === "reviewed" ||
      group.status === "rate_limited"
    ) {
      counts[group.status] = group._count._all;
    }
  }

  return counts;
}

export async function getPullRequestCounts(
  installationId: number,
): Promise<PullRequestCounts> {
  const groups = await prisma.pullRequest.groupBy({
    by: ["status"],
    where: { installationId },
    _count: { _all: true },
  });

  return buildPullRequestCounts(groups);
}

export async function getPullRequests(
  userId: string,
  filters: {
    status?: PullRequestStatus;
    query?: string;
    page?: number;
  } = {},
): Promise<PullRequestListData | null> {
  const installation = await prisma.githubInstallation.findUnique({
    where: { userId },
    select: { installationId: true, accountLogin: true },
  });

  if (!installation) {
    return null;
  }

  const query = filters.query?.trim().slice(0, 100) ?? "";
  const where: Prisma.PullRequestWhereInput = {
    installationId: installation.installationId,
    ...(filters.status ? { status: filters.status } : {}),
    ...(query
      ? {
          OR: [
            { title: { contains: query, mode: "insensitive" } },
            { repoFullName: { contains: query, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const [matchedCount, counts] = await Promise.all([
    prisma.pullRequest.count({ where }),
    getPullRequestCounts(installation.installationId),
  ]);
  const pageCount = Math.max(
    1,
    Math.ceil(matchedCount / PULL_REQUESTS_PER_PAGE),
  );
  const requestedPage = Number.isSafeInteger(filters.page)
    ? Math.max(1, filters.page ?? 1)
    : 1;
  const page = Math.min(requestedPage, pageCount);
  const pullRequests = await prisma.pullRequest.findMany({
    where,
    orderBy: { updatedAt: "desc" },
    skip: (page - 1) * PULL_REQUESTS_PER_PAGE,
    take: PULL_REQUESTS_PER_PAGE,
    select: {
      id: true,
      repoFullName: true,
      prNumber: true,
      title: true,
      authorLogin: true,
      baseBranch: true,
      status: true,
      updatedAt: true,
    },
  });

  return {
    accountLogin: installation.accountLogin,
    counts,
    pullRequests,
    matchedCount,
    page,
    pageCount,
  };
}

export async function getPullRequestDetail(userId: string, id: string) {
  const installation = await prisma.githubInstallation.findUnique({
    where: { userId },
    select: { installationId: true },
  });

  if (!installation) {
    return { connected: false as const, pullRequest: null };
  }

  const pullRequest = await prisma.pullRequest.findFirst({
    where: { id, installationId: installation.installationId },
  });

  return { connected: true as const, pullRequest };
}
