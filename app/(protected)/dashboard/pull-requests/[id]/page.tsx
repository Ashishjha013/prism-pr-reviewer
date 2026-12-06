import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DashboardHeader } from "@/features/dashboard/components/dashboard-header";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import { PullRequestDetailView } from "@/features/pull-requests/components/pull-request-detail-view";
import { getPullRequestDetail } from "@/features/pull-requests/server/get-pull-requests";
import { requireAuth } from "@/features/auth/actions";

export const metadata: Metadata = {
  title: "Pull request review · Dashboard",
};

export default async function PullRequestDetailPage({
  params,
}: PageProps<"/dashboard/pull-requests/[id]">) {
  const session = await requireAuth();
  const { id } = await params;
  const result = await getPullRequestDetail(session.user.id, id);

  if (!result.connected) {
    return (
      <>
        <DashboardHeader
          title="Pull request review"
          description="Review status and AI-generated feedback."
        />
        <main className="flex flex-1 items-center justify-center p-6">
          <Card className="w-full max-w-lg">
            <CardHeader>
              <CardTitle>Connect your GitHub account</CardTitle>
              <CardDescription>
                Install the Prism reviewer app to access pull request reviews.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                nativeButton={false}
                render={<Link href={DASHBOARD_ROUTES.github} />}
              >
                Connect GitHub
              </Button>
            </CardContent>
          </Card>
        </main>
      </>
    );
  }

  if (!result.pullRequest) {
    notFound();
  }

  return (
    <>
      <DashboardHeader
        title="Pull request review"
        description="Review status and AI-generated feedback."
      />
      <PullRequestDetailView pullRequest={result.pullRequest} />
    </>
  );
}
