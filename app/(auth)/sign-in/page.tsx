import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldSet,
} from "@/components/ui/field";
import { GithubSignInForm } from "@/features/auth/components/github-sign-in-form";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to Prism AI Code Reviewer with your GitHub account.",
};

type SignInPageProps = {
  searchParams: Promise<{ callbackUrl?: string }>;
};

const SignInPage = async ({ searchParams }: SignInPageProps) => {
  const { callbackUrl } = await searchParams;
  return (
    <Card className="border-stone-200 bg-white/90 shadow-xl shadow-indigo-950/[0.06] backdrop-blur dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-black/30">
      <CardHeader className="items-center text-center">
        <div className="mb-5 flex items-center justify-center gap-3 pt-2">
          <Image
            src="/logo2.svg"
            alt=""
            width={48}
            height={48}
            priority
          />
          <span className="text-left text-sm font-semibold text-slate-900 dark:text-slate-100">
            Prism <span className="font-normal text-slate-500 dark:text-slate-400">PR Reviewer</span>
          </span>
        </div>
        <CardTitle className="text-xl font-semibold tracking-tight">
          Welcome to Prism
        </CardTitle>
        <CardDescription>
          Sign in with GitHub to review and manage your pull requests.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FieldSet>
          <FieldGroup>
            <Field>
              <GithubSignInForm callbackUrl={callbackUrl} />
              <FieldDescription className="text-center leading-5">
                We only request the permissions needed to identify your account.
                You can revoke access anytime from GitHub settings.
              </FieldDescription>
            </Field>
          </FieldGroup>
        </FieldSet>
      </CardContent>
    </Card>
  );
};

export default SignInPage;
