import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "@/components/providers/theme-toggle";

const features = [
  {
    title: "Reviews in your GitHub workflow",
    description:
      "Connect GitHub and get AI-generated findings right in the pull request review flow.",
  },
  {
    title: "Repository-aware feedback",
    description:
      "Give reviews useful context from connected repositories, not just the changed snippet.",
  },
  {
    title: "One clear review dashboard",
    description:
      "Track incoming pull requests, review status, and monthly usage in one place.",
  },
];

const steps = [
  {
    number: "01",
    title: "Connect GitHub",
    description:
      "Sign in and install the Prism GitHub App on repositories you choose.",
  },
  {
    number: "02",
    title: "Open a pull request",
    description:
      "Keep your normal workflow; Prism picks up supported pull request activity.",
  },
  {
    number: "03",
    title: "Review the findings",
    description:
      "See AI-generated feedback on the pull request and track its status in your dashboard.",
  },
];

const freePlanFeatures = [
  "Public and private repositories",
  "Review activity dashboard",
  "Community support",
];

const proPlanFeatures = [
  "Unlimited AI reviews on connected repos",
  "Public and private repositories",
  "Priority support",
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="size-4"
    >
      <path
        d="M4.25 10h11.5m0 0-5-5m5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-300"
    >
      <path
        d="m5 10 3.2 3.2L15.5 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ReviewPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="absolute -inset-8 rounded-full bg-violet-300/35 blur-3xl dark:bg-violet-700/20" />
      <div className="relative overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950 text-slate-100 shadow-2xl shadow-indigo-950/20">
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-sm font-semibold">
              PR
            </div>
            <div>
              <p className="text-sm font-medium">prism / api-service</p>
              <p className="mt-0.5 text-xs text-slate-400">
                Pull request #248
              </p>
            </div>
          </div>
          <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-[11px] font-medium text-emerald-200">
            Review complete
          </span>
        </div>

        <div className="flex items-center justify-between px-5 py-4">
          <div>
            <p className="text-sm font-medium">Cache project settings</p>
            <p className="mt-1 text-xs text-slate-400">
              4 files changed · updated just now
            </p>
          </div>
          <span className="rounded-md bg-violet-300/10 px-2 py-1 text-[11px] text-violet-200">
            AI review
          </span>
        </div>

        <div className="mx-4 mb-4 overflow-hidden rounded-xl border border-slate-800 bg-slate-900/80">
          <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
            <span className="text-xs font-medium text-slate-200">
              Review summary
            </span>
            <span className="text-[11px] text-slate-400">2 findings</span>
          </div>
          <div className="border-b border-slate-800 px-4 py-4">
            <p className="text-xs font-medium text-amber-200">
              <span className="mr-2 inline-block size-2 rounded-full bg-amber-300" />
              Possible stale cache
            </p>
            <p className="mt-2 pl-4 text-xs leading-5 text-slate-300">
              Consider invalidating this entry when the project settings are
              updated.
            </p>
          </div>
          <div className="px-4 py-4">
            <p className="text-xs font-medium text-sky-200">
              <span className="mr-2 inline-block size-2 rounded-full bg-sky-300" />
              Add coverage for cache misses
            </p>
            <p className="mt-2 pl-4 text-xs leading-5 text-slate-300">
              A focused test can verify the fallback path when no cached value
              exists.
            </p>
          </div>
        </div>

        <div className="border-t border-slate-800 px-5 py-3 text-[11px] text-slate-400">
          Product preview · sample review
        </div>
      </div>
    </div>
  );
}

function SiteHeader() {
  return (
    <header className="relative z-10 border-b border-stone-200/80 bg-stone-50/85 dark:border-slate-800 dark:bg-slate-950/85">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/logo2.svg"
            alt=""
            width={36}
            height={36}
            priority
            className="size-9"
          />
          <span className="text-sm font-semibold tracking-tight text-slate-950 dark:text-slate-100 sm:text-base">
            Prism <span className="font-normal text-slate-500 dark:text-slate-400">PR Reviewer</span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 text-sm text-slate-600 dark:text-slate-300 md:flex"
        >
          <Link href="#features" className="transition hover:text-indigo-700 dark:hover:text-violet-300">
            Features
          </Link>
          <Link
            href="#how-it-works"
            className="transition hover:text-indigo-700 dark:hover:text-violet-300"
          >
            How it works
          </Link>
          <Link href="#plans" className="transition hover:text-indigo-700 dark:hover:text-violet-300">
            Plans
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/sign-in"
            className="hidden text-sm font-medium text-slate-600 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white sm:inline"
          >
            Sign in
          </Link>
          <Link
            href="/sign-in"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-indigo-700 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-800"
          >
            Get started <ArrowIcon />
          </Link>
        </div>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-stone-50 via-white to-violet-50 dark:from-slate-950 dark:via-slate-950 dark:to-indigo-950/40">
      <div className="pointer-events-none absolute -right-36 -top-20 size-[440px] rounded-full bg-violet-300/35 blur-[120px] dark:bg-violet-700/15" />
      <div className="pointer-events-none absolute -left-48 top-64 size-[400px] rounded-full bg-cyan-200/35 blur-[120px] dark:bg-cyan-700/10" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[0.94fr_1.06fr] lg:gap-10 lg:pb-32 lg:pt-28">
        <div className="max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-indigo-800 shadow-sm dark:border-indigo-400/25 dark:bg-slate-900/80 dark:text-violet-200">
            <span className="size-1.5 rounded-full bg-indigo-600" />
            AI code review, right in your GitHub workflow
          </div>
          <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-slate-950 dark:text-white sm:text-5xl lg:text-[4.25rem]">
            Ship better code.
            <span className="mt-2 block bg-gradient-to-r from-violet-700 via-indigo-700 to-cyan-700 bg-clip-text text-transparent dark:from-violet-300 dark:via-indigo-300 dark:to-cyan-200">
              Skip the review bottleneck.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg sm:leading-8">
            Prism reviews pull requests with AI and surfaces actionable
            feedback in the flow your team already uses—so people can spend
            more time building.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/sign-in"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-indigo-700 px-5 text-sm font-semibold text-white shadow-lg shadow-indigo-900/15 transition hover:bg-indigo-800"
            >
              Start reviewing for free <ArrowIcon />
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-stone-300 bg-white/80 px-5 text-sm font-medium text-slate-800 transition hover:border-indigo-300 hover:bg-white dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-indigo-400 dark:hover:bg-slate-900"
            >
              See how it works
            </Link>
          </div>
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
            Start with 5 AI reviews each month. No card needed to sign in.
          </p>
        </div>

        <ReviewPreview />
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="scroll-mt-20 border-y border-stone-200 bg-stone-100/80 dark:border-slate-800 dark:bg-slate-900/60"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700 dark:text-indigo-300">
            Less noise, better reviews
          </p>
          <h2
            id="features-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl"
          >
            A helpful first pass on every pull request.
          </h2>
          <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
            Catch potential issues earlier and give human reviewers more
            context to work with.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {features.map((feature, index) => (
            <article
              key={feature.title}
              className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm shadow-slate-950/[0.025] dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20"
            >
              <p className="text-xs font-semibold tracking-[0.16em] text-violet-700 dark:text-violet-300">
                0{index + 1}
              </p>
              <h3 className="mt-6 text-lg font-semibold text-slate-950 dark:text-slate-100">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StepsSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="steps-heading"
      className="scroll-mt-20 overflow-hidden bg-slate-950 text-white"
    >
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-24">
        <div className="pointer-events-none absolute -left-40 top-0 size-80 rounded-full bg-indigo-700/20 blur-[100px]" />
        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
            How it works
          </p>
          <h2
            id="steps-heading"
            className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            From install to insight in a few steps.
          </h2>
          <p className="mt-4 leading-7 text-slate-300">
            Keep your existing GitHub workflow. Prism joins in when there is
            code to review.
          </p>
          <Link
            href="/sign-in"
            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 transition hover:text-white"
          >
            Connect your GitHub account <ArrowIcon />
          </Link>
        </div>

        <ol className="relative divide-y divide-white/10">
          {steps.map((step) => (
            <li
              key={step.number}
              className="flex gap-5 py-5 first:pt-0 last:pb-0"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-violet-300/30 bg-violet-300/10 text-xs font-semibold text-violet-200">
                {step.number}
              </span>
              <div>
                <h3 className="font-semibold">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-300">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function PlanFeatures({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-3 text-sm">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <CheckIcon />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function PlansSection() {
  return (
    <section
      id="plans"
      aria-labelledby="plans-heading"
      className="scroll-mt-20 bg-stone-50 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700 dark:text-indigo-300">
            Straightforward plans
          </p>
          <h2
            id="plans-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl"
          >
            Start free. Scale when you need to.
          </h2>
          <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
            Try Prism on your connected repositories, then choose the plan that
            fits your review volume.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-3xl gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-stone-200 bg-white p-7 text-slate-950 shadow-sm shadow-slate-950/[0.025] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:shadow-black/20">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Free
            </p>
            <p className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">
              5 reviews
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              per month, to get started.
            </p>
            <PlanFeatures items={freePlanFeatures} />
            <Link
              href="/sign-in"
              className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-lg border border-stone-300 text-sm font-semibold text-slate-900 transition hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-700 dark:text-slate-100 dark:hover:border-indigo-400 dark:hover:bg-slate-800"
            >
              Get started
            </Link>
          </article>

          <article className="relative rounded-2xl border border-indigo-800 bg-gradient-to-br from-slate-950 via-slate-950 to-indigo-950 p-7 text-white shadow-xl shadow-indigo-950/15">
            <span className="absolute right-6 top-6 rounded-full border border-violet-300/25 bg-violet-300/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-violet-200">
              Pro
            </span>
            <p className="text-sm font-medium text-violet-200">
              For higher volume
            </p>
            <p className="mt-3 text-3xl font-semibold">Unlimited reviews</p>
            <p className="mt-2 text-sm text-slate-300">
              On your connected repositories.
            </p>
            <div className="[&_svg]:text-emerald-300">
              <PlanFeatures items={proPlanFeatures} />
            </div>
            <Link
              href="/sign-in"
              className="mt-8 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-500 to-indigo-500 text-sm font-semibold text-white transition hover:brightness-110"
            >
              Explore Pro <ArrowIcon />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section className="bg-stone-50 px-5 pb-20 sm:px-8 dark:bg-slate-950 lg:pb-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-800 via-violet-800 to-indigo-900 px-6 py-12 text-center text-white sm:px-12 sm:py-16">
        <div className="pointer-events-none absolute -right-20 -top-32 size-80 rounded-full bg-cyan-300/20 blur-[90px]" />
        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
            Your next PR can be clearer
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Let Prism take the first look.
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-indigo-100">
            Connect GitHub and see how AI-assisted reviews fit your development
            workflow.
          </p>
          <Link
            href="/sign-in"
            className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-indigo-900 transition hover:bg-indigo-50"
          >
            Get started free <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-stone-200 bg-stone-50 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <Link href="/" className="flex items-center gap-2 text-slate-800 dark:text-slate-200">
          <Image src="/logo2.svg" alt="" width={22} height={22} />
          Prism PR Reviewer
        </Link>
        <p>AI-assisted pull request reviews for GitHub.</p>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-stone-50 text-slate-950 dark:bg-slate-950 dark:text-slate-100 [font-family:var(--font-geist-sans)]">
      <SiteHeader />
      <HeroSection />
      <FeaturesSection />
      <StepsSection />
      <PlansSection />
      <CallToAction />
      <SiteFooter />
    </main>
  );
}
