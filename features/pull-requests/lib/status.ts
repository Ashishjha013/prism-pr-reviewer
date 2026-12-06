export const PULL_REQUEST_STATUSES = [
  "pending",
  "processing",
  "reviewed",
  "rate_limited",
] as const;

export type PullRequestStatus = (typeof PULL_REQUEST_STATUSES)[number];
export type PullRequestStatusFilter = PullRequestStatus | "all";

export type PullRequestCounts = Record<PullRequestStatus, number> & {
  total: number;
};

export const EMPTY_PULL_REQUEST_COUNTS: PullRequestCounts = {
  pending: 0,
  processing: 0,
  reviewed: 0,
  rate_limited: 0,
  total: 0,
};

export function getPullRequestStatusLabel(status: string) {
  switch (status) {
    case "pending":
      return "Queued";
    case "processing":
      return "In review";
    case "reviewed":
      return "Reviewed";
    case "rate_limited":
      return "Rate limited";
    default:
      return status.replaceAll("_", " ");
  }
}

export function getPullRequestStatusTone(status: string) {
  switch (status) {
    case "reviewed":
      return "success" as const;
    case "processing":
      return "info" as const;
    case "rate_limited":
      return "warning" as const;
    default:
      return "neutral" as const;
  }
}
