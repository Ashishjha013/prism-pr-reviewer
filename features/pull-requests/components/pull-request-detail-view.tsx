"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowSquareOut,
  GitBranch,
  GitPullRequest,
  Sparkle,
} from "@phosphor-icons/react";
import { format, formatDistanceToNow } from "date-fns";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import { statusBadge } from "@/features/dashboard/lib/status-style";
import { AiReviewMarkdown } from "@/features/pull-requests/components/ai-review-markdown";
import {
  getPullRequestStatusLabel,
  getPullRequestStatusTone,
} from "@/features/pull-requests/lib/status";
import type { PullRequest } from "@/lib/generated/prisma/client";

function getReviewMessage(status: string) {
  switch (status) {
    case "pending":
      return "This pull request is queued and will be reviewed shortly.";
    case "processing":
      return "The AI reviewer is analyzing this pull request. The review will appear here when it is complete.";
    case "rate_limited":
      return "GitHub temporarily rate-limited this review. Check back later for updates.";
    case "reviewed":
      return "The review completed without a comment to display.";
    default:
      return "Review status is unavailable.";
  }
}

export function PullRequestDetailView({
  pullRequest,
}: {
  pullRequest: PullRequest;
}) {
  const githubRepoPath = pullRequest.repoFullName
    .split("/")
    .map(encodeURIComponent)
    .join("/");
  const githubUrl = `https://github.com/${githubRepoPath}/pull/${pullRequest.prNumber}`;

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button
          variant="ghost"
          nativeButton={false}
          render={<Link href={DASHBOARD_ROUTES.pullRequests} />}
        >
          <ArrowLeft />
          All pull requests
        </Button>
        <Button
          variant="outline"
          nativeButton={false}
          render={<a href={githubUrl} target="_blank" rel="noreferrer noopener" />}
        >
          View on GitHub
          <ArrowSquareOut />
        </Button>
      </div>

      <Card>
        <CardHeader className="gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <GitPullRequest className="size-4" />
              {pullRequest.repoFullName} <span>#{pullRequest.prNumber}</span>
            </span>
            <span
              className={statusBadge(
                getPullRequestStatusTone(pullRequest.status),
              )}
            >
              {getPullRequestStatusLabel(pullRequest.status)}
            </span>
          </div>
          <div>
            <CardTitle className="text-xl sm:text-2xl">
              {pullRequest.title}
            </CardTitle>
            <CardDescription className="mt-2">
              {pullRequest.authorLogin
                ? `Opened by @${pullRequest.authorLogin}`
                : "Author not available"}
              <span className="mx-2">·</span>
              Updated{" "}
              {formatDistanceToNow(pullRequest.updatedAt, { addSuffix: true })}
            </CardDescription>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 border-t pt-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <GitBranch className="size-3.5" />
              Base branch{" "}
              <strong className="font-medium text-foreground">
                {pullRequest.baseBranch}
              </strong>
            </span>
            <span>
              Head commit{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">
                {pullRequest.headSha.slice(0, 7)}
              </code>
            </span>
            <span>Opened {format(pullRequest.createdAt, "MMM d, yyyy")}</span>
          </div>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader className="border-b">
          <div className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-md bg-primary/10 text-primary">
              <Sparkle className="size-4" />
            </span>
            <div>
              <CardTitle>AI review</CardTitle>
              <CardDescription>
                {pullRequest.reviewedAt
                  ? `Completed ${formatDistanceToNow(pullRequest.reviewedAt, { addSuffix: true })}`
                  : "Review activity and generated feedback"}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-5">
          {pullRequest.reviewComment ? (
            <AiReviewMarkdown content={pullRequest.reviewComment} />
          ) : (
            <div className="rounded-md border border-dashed bg-muted/30 px-5 py-8 text-center">
              <p className="text-sm font-medium">
                {pullRequest.status === "processing"
                  ? "Review in progress"
                  : pullRequest.status === "pending"
                    ? "Review queued"
                    : "No review comment"}
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                {getReviewMessage(pullRequest.status)}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
