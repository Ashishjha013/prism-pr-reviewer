"use client";

import Link from "next/link";
import { format } from "date-fns";
import {
  ArrowRight,
  CreditCard,
  GithubLogo,
  UserCircle,
} from "@phosphor-icons/react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CancelSubscriptionButton } from "@/features/billing/components/cancel-subscription-button";
import { UpgradeButton } from "@/features/billing/components/upgrade-button";
import type { UsageSummary } from "@/features/billing/server/usage";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import type {
  GithubInstallationStatus,
  UserSubscription,
} from "@/features/dashboard/lib/types";
import { statusBadge } from "@/features/dashboard/lib/status-style";
import { PLAN_DETAILS } from "@/features/settings/lib/plan-details";
import type { SettingsProfile } from "@/features/settings/types";

type SettingsContentProps = {
  profile: SettingsProfile;
  subscription: UserSubscription;
  usage: UsageSummary;
  installation: GithubInstallationStatus;
};

function getDisplayName(profile: SettingsProfile) {
  return profile.name?.trim() || profile.email?.split("@")[0] || "User";
}

function getInitials(profile: SettingsProfile) {
  const source = profile.name?.trim() || profile.email || "U";
  const parts = source.split(/\s+/).filter(Boolean);

  if (parts.length > 1) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }

  return source.slice(0, 2).toUpperCase();
}

function SubscriptionSection({
  subscription,
  usage,
}: {
  subscription: UserSubscription;
  usage: UsageSummary;
}) {
  const plan = PLAN_DETAILS[subscription.plan];
  const renewalDate = subscription.renewsAt
    ? format(new Date(subscription.renewsAt), "MMMM d, yyyy")
    : null;
  const statusLabel = subscription.cancelAtPeriodEnd
    ? "Cancellation scheduled"
    : subscription.status === "trialing"
      ? "Checkout pending"
      : subscription.status;
  const statusTone = subscription.cancelAtPeriodEnd
    ? "warning"
    : subscription.status === "active"
      ? "success"
      : subscription.status === "trialing"
        ? "info"
        : "warning";
  const usagePercent =
    usage.limit === null
      ? null
      : Math.min((usage.used / usage.limit) * 100, 100);

  return (
    <section aria-label="Subscription settings">
      <Card className="max-w-3xl">
        <CardHeader className="border-b">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <CreditCard className="size-5" />
            </span>
            <div>
              <CardTitle>Subscription</CardTitle>
              <CardDescription>
                Review your plan, monthly usage, and billing status.
              </CardDescription>
            </div>
            <span className={`${statusBadge(statusTone)} ml-auto`}>
              {statusLabel}
            </span>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 pt-4">
          <div className="flex flex-wrap items-start justify-between gap-3 rounded-lg border bg-muted/30 p-4">
            <div>
              <p className="font-medium">{plan.label} plan</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {subscription.plan === "pro"
                  ? "Unlimited AI reviews on connected repositories."
                  : "5 AI reviews each month. Upgrade for unlimited reviews."}
              </p>
            </div>
            {renewalDate ? (
              <p className="text-sm text-muted-foreground">
                {subscription.cancelAtPeriodEnd ? "Access until" : "Renews"}{" "}
                <time dateTime={subscription.renewsAt ?? undefined}>
                  {renewalDate}
                </time>
              </p>
            ) : null}
          </div>

          <div>
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="font-medium">Review usage this month</span>
              <span className="text-muted-foreground">
                {usage.limit === null
                  ? `${usage.used} used · Unlimited`
                  : `${usage.used} of ${usage.limit}`}
              </span>
            </div>
            {usage.limit !== null ? (
              <div
                className="mt-2 h-2 overflow-hidden rounded-full bg-muted"
                role="progressbar"
                aria-label="Monthly AI review usage"
                aria-valuemin={0}
                aria-valuemax={usage.limit}
                aria-valuenow={Math.min(usage.used, usage.limit)}
              >
                <div
                  className="h-full rounded-full bg-primary transition-[width]"
                  style={{ width: `${usagePercent}%` }}
                />
              </div>
            ) : null}
          </div>

          <ul className="space-y-2 border-t pt-4 text-sm text-muted-foreground">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                />
                {feature}
              </li>
            ))}
          </ul>
        </CardContent>
        <CardContent className="border-t pt-4">
          {subscription.plan === "free" ? (
            <UpgradeButton />
          ) : (
            <CancelSubscriptionButton
              disabled={subscription.cancelAtPeriodEnd}
            />
          )}
        </CardContent>
      </Card>
    </section>
  );
}

export function SettingsContent({
  profile,
  subscription,
  usage,
  installation,
}: SettingsContentProps) {
  const displayName = getDisplayName(profile);

  return (
    <main className="flex flex-1 flex-col gap-6 bg-background p-4 sm:p-6 lg:p-8">
      <section aria-label="Account settings">
        <Card className="max-w-3xl">
          <CardHeader className="border-b">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <UserCircle className="size-5" />
              </span>
              <div>
                <CardTitle>Account</CardTitle>
                <CardDescription>
                  Your account details from the GitHub sign-in provider.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 pt-4 sm:flex-row sm:items-center">
            <Avatar size="lg">
              {profile.image ? (
                <AvatarImage src={profile.image} alt={displayName} />
              ) : null}
              <AvatarFallback>{getInitials(profile)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{displayName}</p>
              {profile.email ? (
                <p className="truncate text-sm text-muted-foreground">
                  {profile.email}
                </p>
              ) : null}
              <p className="text-xs text-muted-foreground">
                Member since {format(new Date(profile.memberSince), "MMMM yyyy")}
              </p>
            </div>
            <span className="text-xs text-muted-foreground sm:ml-auto">
              Profile details are managed by GitHub.
            </span>
          </CardContent>
        </Card>
      </section>

      <section aria-label="GitHub connection settings">
        <Card className="max-w-3xl">
          <CardHeader className="border-b">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <GithubLogo className="size-5" />
              </span>
              <div>
                <CardTitle>GitHub App</CardTitle>
                <CardDescription>
                  Connect the repositories Prism can review.
                </CardDescription>
              </div>
              <span
                className={`${statusBadge(installation.connected ? "success" : "neutral")} ml-auto`}
              >
                {installation.connected ? "Connected" : "Not connected"}
              </span>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              {installation.connected
                ? `Installed for ${installation.accountLogin ? `@${installation.accountLogin}` : "your GitHub account"}.`
                : "Install the GitHub App to access repositories and review pull requests."}
            </p>
            <Button
              nativeButton={false}
              render={<Link href={DASHBOARD_ROUTES.github} />}
            >
              {installation.connected ? "Manage connection" : "Connect GitHub"}
              <ArrowRight />
            </Button>
          </CardContent>
        </Card>
      </section>

      <SubscriptionSection subscription={subscription} usage={usage} />
    </main>
  );
}
