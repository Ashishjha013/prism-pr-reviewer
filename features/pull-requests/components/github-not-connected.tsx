"use client";

import Link from "next/link";
import { ArrowRight, GitPullRequest } from "@phosphor-icons/react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";

export function GitHubNotConnected() {
  return (
    <div className="flex flex-1 items-center justify-center p-6">
      <Card className="w-full max-w-xl">
        <CardHeader className="items-center text-center">
          <span className="mb-2 flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <GitPullRequest className="size-6" />
          </span>
          <CardTitle>Connect GitHub to get started</CardTitle>
          <CardDescription>
            Install the Prism reviewer app to see incoming pull requests and
            their AI-generated reviews here.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Button
            nativeButton={false}
            render={<Link href={DASHBOARD_ROUTES.github} />}
          >
            Connect GitHub
            <ArrowRight />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
