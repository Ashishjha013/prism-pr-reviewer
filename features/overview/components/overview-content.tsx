"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  CheckCircle,
  GitBranch,
  GitPullRequest,
  GithubLogo,
  WarningCircle,
} from "@phosphor-icons/react";
import { formatDistanceToNow } from "date-fns";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import type { DashboardOverview } from "@/features/overview/server/get-overview";

export function OverviewContent({
  overview,
}: {
  overview: DashboardOverview;
}) {
  const { installation, repositories, pullRequests, recentActivity } = overview;
  const activeReviews = pullRequests.pending + pullRequests.processing;

  return (
    <main className="flex flex-1 flex-col gap-6 bg-background p-4 sm:p-6 lg:p-8">
      {!installation.connected && (
        <Card className="border-primary/20 bg-primary/[0.03]">
          <CardContent className="flex flex-col gap-4 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <GithubLogo className="size-5" />
              </span>
              <div>
                <p className="font-medium">Connect your GitHub account</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Install the Prism reviewer app to see repositories, pull
                  requests, and review activity.
                </p>
              </div>
            </div>
            <Button
              nativeButton={false}
              render={<Link href={DASHBOARD_ROUTES.github} />}
            >
              Connect GitHub
              <ArrowRight />
            </Button>
          </CardContent>
        </Card>
      )}

      <section
        aria-label="Workspace summary"
        className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
      >
        <SummaryCard
          icon={<GithubLogo className="size-4" />}
          label="GitHub installation"
          value={
            installation.connected
              ? installation.accountLogin
                ? `@${installation.accountLogin}`
                : "Connected"
              : "Not connected"
          }
          detail={
            installation.connected && installation.installedAt
              ? `Installed ${formatDistanceToNow(
                  new Date(installation.installedAt),
                  { addSuffix: true },
                )}`
              : "Install the app to enable reviews"
          }
        />
        <SummaryCard
          icon={<GitBranch className="size-4" />}
          label="Repositories"
          value={repositories.totalCount}
          detail="Available to the GitHub App"
        />
        <SummaryCard
          icon={<CheckCircle className="size-4" />}
          label="Synced codebases"
          value={repositories.syncedCount}
          detail={`${repositories.syncingCount + repositories.pendingCount} syncing or queued`}
        />
        <SummaryCard
          icon={<GitPullRequest className="size-4" />}
          label="Pull requests"
          value={pullRequests.total}
          detail={`${activeReviews} active · ${pullRequests.reviewed} reviewed`}
        />
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.8fr)]">
        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-4 border-b">
            <div>
              <CardTitle>Recent activity</CardTitle>
              <CardDescription>
                Latest pull request and repository sync events.
              </CardDescription>
            </div>
            <Button
              variant="ghost"
              size="sm"
              nativeButton={false}
              render={<Link href={DASHBOARD_ROUTES.pullRequests} />}
            >
              Pull requests
              <ArrowRight />
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            {recentActivity.length > 0 ? (
              <ul className="divide-y">
                {recentActivity.map((activity) => (
                  <li key={activity.id}>
                    <Link
                      href={activity.href}
                      className="flex items-start gap-3 px-4 py-4 transition hover:bg-muted/40 sm:px-5"
                    >
                      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md border bg-background text-muted-foreground">
                        {activity.kind === "pull-request" ? (
                          <GitPullRequest className="size-4" />
                        ) : (
                          <GitBranch className="size-4" />
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium">
                          {activity.title}
                        </span>
                        <span className="mt-1 block truncate text-xs text-muted-foreground">
                          {activity.description}
                        </span>
                      </span>
                      <time
                        dateTime={activity.occurredAt.toISOString()}
                        className="shrink-0 pt-0.5 text-xs text-muted-foreground"
                      >
                        {formatDistanceToNow(activity.occurredAt, {
                          addSuffix: true,
                        })}
                      </time>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="px-6 py-10 text-center">
                <p className="text-sm font-medium">No recent activity</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Pull request reviews and repository syncs will show here.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Repository sync</CardTitle>
            <CardDescription>
              Codebase context improves the reviewer’s suggestions.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <SyncStatusRow
              label="Synced"
              value={repositories.syncedCount}
              tone="success"
            />
            <SyncStatusRow
              label="In progress"
              value={repositories.syncingCount + repositories.pendingCount}
              tone="neutral"
            />
            <SyncStatusRow
              label="Failed"
              value={repositories.failedCount}
              tone="danger"
            />
            <div className="border-t pt-4">
              <Button
                variant="outline"
                className="w-full"
                nativeButton={false}
                render={<Link href={DASHBOARD_ROUTES.repos} />}
              >
                Manage repositories
                <ArrowRight />
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}

function SummaryCard({
  icon,
  label,
  value,
  detail,
}: {
  icon: ReactNode;
  label: string;
  value: number | string;
  detail: string;
}) {
  return (
    <Card className="transition-shadow hover:shadow-md hover:shadow-slate-950/[0.04]">
      <CardContent className="space-y-3 pt-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-medium text-muted-foreground">{label}</p>
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
            {icon}
          </span>
        </div>
        <p className="truncate text-xl font-semibold tracking-tight">{value}</p>
        <p className="truncate text-xs text-muted-foreground">{detail}</p>
      </CardContent>
    </Card>
  );
}

function SyncStatusRow({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: "success" | "neutral" | "danger";
}) {
  const icon =
    tone === "success" ? (
      <CheckCircle className="size-4 text-green-600 dark:text-green-400" />
    ) : tone === "danger" ? (
      <WarningCircle className="size-4 text-destructive" />
    ) : (
      <GitBranch className="size-4 text-muted-foreground" />
    );

  return (
    <div className="flex items-center justify-between gap-3">
      <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
        {icon}
        {label}
      </span>
      <span className="text-sm font-medium tabular-nums">{value}</span>
    </div>
  );
}
