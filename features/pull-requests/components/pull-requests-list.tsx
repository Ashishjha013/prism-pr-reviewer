"use client";

import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import {
  ArrowRight,
  GitPullRequest,
  MagnifyingGlass,
} from "@phosphor-icons/react";

import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { statusBadge } from "@/features/dashboard/lib/status-style";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import { PULL_REQUESTS_PER_PAGE } from "../lib/constants";
import {
  getPullRequestStatusLabel,
  getPullRequestStatusTone,
  PULL_REQUEST_STATUSES,
  type PullRequestStatusFilter,
} from "../lib/status";
import type { PullRequestListData } from "../server/get-pull-requests";

type PullRequestsListProps = {
  data: PullRequestListData;
  statusFilter: PullRequestStatusFilter;
  query: string;
};

const FILTER_LABELS: Record<PullRequestStatusFilter, string> = {
  all: "All",
  pending: "Queued",
  processing: "In review",
  reviewed: "Reviewed",
  rate_limited: "Rate limited",
};

function buildFilterHref(
  status: PullRequestStatusFilter,
  query: string,
  page = 1,
) {
  const params = new URLSearchParams();
  if (status !== "all") params.set("status", status);
  if (query) params.set("q", query);
  if (page > 1) params.set("page", String(page));
  const search = params.toString();
  return search
    ? `${DASHBOARD_ROUTES.pullRequests}?${search}`
    : DASHBOARD_ROUTES.pullRequests;
}

export function PullRequestsList({
  data,
  statusFilter,
  query,
}: PullRequestsListProps) {
  const filters: PullRequestStatusFilter[] = [
    "all",
    ...PULL_REQUEST_STATUSES,
  ];

  return (
    <main className="flex flex-1 flex-col gap-6 p-4 sm:p-6">
      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard label="Total pull requests" value={data.counts.total} />
        <SummaryCard
          label="Active reviews"
          value={data.counts.pending + data.counts.processing}
          detail="Queued or currently processing"
        />
        <SummaryCard label="Reviews completed" value={data.counts.reviewed} />
        <SummaryCard
          label="Connected account"
          value={data.accountLogin ? `@${data.accountLogin}` : "GitHub"}
          detail="Receiving pull request events"
        />
      </section>

      <section className="space-y-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-base font-semibold">Review activity</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Track the latest pull requests and open a review for more detail.
            </p>
          </div>
          <form
            action={DASHBOARD_ROUTES.pullRequests}
            className="relative w-full lg:max-w-sm"
          >
            {statusFilter !== "all" && (
              <input type="hidden" name="status" value={statusFilter} />
            )}
            <MagnifyingGlass className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              aria-label="Search pull requests"
              name="q"
              defaultValue={query}
              placeholder="Search title or repository..."
              className="h-9 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm outline-none transition focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
            />
          </form>
        </div>

        <nav
          aria-label="Filter pull requests"
          className="flex gap-1 overflow-x-auto border-b"
        >
          {filters.map((filter) => {
            const active = filter === statusFilter;
            const count =
              filter === "all" ? data.counts.total : data.counts[filter];

            return (
              <Link
                key={filter}
                href={buildFilterHref(filter, query)}
                aria-current={active ? "page" : undefined}
                className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-3 py-2 text-sm transition ${
                  active
                    ? "border-primary font-medium text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {FILTER_LABELS[filter]}
                <span className="rounded-full bg-muted px-1.5 py-0.5 text-xs tabular-nums">
                  {count}
                </span>
              </Link>
            );
          })}
        </nav>

        {data.pullRequests.length > 0 ? (
          <div className="divide-y overflow-hidden rounded-lg border bg-card">
            {data.pullRequests.map((pullRequest) => (
              <Link
                key={pullRequest.id}
                href={`${DASHBOARD_ROUTES.pullRequests}/${pullRequest.id}`}
                className="group flex flex-col gap-3 p-4 transition hover:bg-muted/40 sm:flex-row sm:items-center sm:justify-between sm:px-5"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-md border bg-background text-muted-foreground">
                    <GitPullRequest className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium group-hover:text-primary">
                      {pullRequest.title}
                    </p>
                    <p className="mt-1 truncate text-xs text-muted-foreground">
                      <span className="font-medium text-foreground/80">
                        {pullRequest.repoFullName}
                      </span>
                      <span className="mx-1.5">·</span>#{pullRequest.prNumber}
                      {pullRequest.authorLogin && (
                        <>
                          <span className="mx-1.5">·</span>
                          opened by @{pullRequest.authorLogin}
                        </>
                      )}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-3 pl-12 sm:pl-0">
                  <span
                    className={statusBadge(
                      getPullRequestStatusTone(pullRequest.status),
                    )}
                  >
                    {getPullRequestStatusLabel(pullRequest.status)}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {formatDistanceToNow(pullRequest.updatedAt, {
                      addSuffix: true,
                    })}
                  </span>
                  <ArrowRight className="hidden size-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-foreground sm:block" />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <Card className="items-center justify-center py-12 text-center">
            <span className="mb-3 flex size-11 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <GitPullRequest className="size-5" />
            </span>
            <CardTitle>
              {query || statusFilter !== "all"
                ? "No matching pull requests"
                : "No pull requests yet"}
            </CardTitle>
            <CardDescription className="max-w-md px-4">
              {query || statusFilter !== "all"
                ? "Try changing the search or selecting another review status."
                : "When a pull request is opened in one of your connected repositories, it will appear here."}
            </CardDescription>
          </Card>
        )}
        {data.pageCount > 1 && (
          <nav
            aria-label="Pull request pages"
            className="flex items-center justify-between gap-4 border-t pt-4"
          >
            <p className="text-xs text-muted-foreground">
              Showing{" "}
              {(data.page - 1) * PULL_REQUESTS_PER_PAGE + 1}–
              {Math.min(
                data.page * PULL_REQUESTS_PER_PAGE,
                data.matchedCount,
              )}{" "}
              of{" "}
              {data.matchedCount}
            </p>
            <div className="flex gap-2">
              <Link
                href={buildFilterHref(
                  statusFilter,
                  query,
                  Math.max(1, data.page - 1),
                )}
                aria-disabled={data.page === 1}
                tabIndex={data.page === 1 ? -1 : undefined}
                className={`rounded-md border px-3 py-1.5 text-sm ${
                  data.page === 1
                    ? "pointer-events-none opacity-50"
                    : "hover:bg-muted"
                }`}
              >
                Previous
              </Link>
              <Link
                href={buildFilterHref(
                  statusFilter,
                  query,
                  Math.min(data.pageCount, data.page + 1),
                )}
                aria-disabled={data.page === data.pageCount}
                tabIndex={data.page === data.pageCount ? -1 : undefined}
                className={`rounded-md border px-3 py-1.5 text-sm ${
                  data.page === data.pageCount
                    ? "pointer-events-none opacity-50"
                    : "hover:bg-muted"
                }`}
              >
                Next
              </Link>
            </div>
          </nav>
        )}
      </section>
    </main>
  );
}

function SummaryCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: number | string;
  detail?: string;
}) {
  return (
    <Card>
      <CardContent className="space-y-2 pt-4">
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        <p className="truncate text-2xl font-semibold tracking-tight">{value}</p>
        {detail && <p className="text-xs text-muted-foreground">{detail}</p>}
      </CardContent>
    </Card>
  );
}
