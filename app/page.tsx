import Image from "next/image";
import Link from "next/link";

const features = [
  {
    number: "01",
    title: "Reviews where your team works",
    description:
      "Connect GitHub and let Prism review pull requests, with findings posted right in the review workflow.",
  },
  {
    number: "02",
    title: "Feedback with useful context",
    description:
      "Prism can use your connected repository's code context to make its review more relevant than a snippet-only check.",
  },
  {
    number: "03",
    title: "A clear view of every review",
    description:
      "Track incoming pull requests, review status, and monthly usage from one focused dashboard.",
  },
];

const steps = [
  {
    number: "01",
    title: "Connect GitHub",
    description: "Sign in and install the Prism GitHub App on the repositories you choose.",
  },
  {
    number: "02",
    title: "Open a pull request",
    description: "Keep your normal workflow. Prism picks up supported pull request activity.",
  },
  {
    number: "03",
    title: "Review the findings",
    description: "See AI-generated feedback on the pull request and follow its status in your dashboard.",
  },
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
      className="mt-0.5 size-4 shrink-0 text-cyan-300"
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
      <div className="absolute -inset-8 rounded-full bg-blue-500/15 blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d1220] shadow-2xl shadow-black/50">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-sm font-semibold text-slate-200">
              PR
            </div>
            <div>
              <p className="text-sm font-medium text-slate-100">
                prism / api-service
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                Pull request #248
              </p>
            </div>
          </div>
          <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
            Review complete
          </span>
        </div>

        <div className="flex items-center justify-between px-5 py-4">
          <div>
            <p className="text-sm font-medium text-slate-200">
              Cache project settings
            </p>
            <p className="mt-1 text-xs text-slate-500">
              4 files changed · updated just now
            </p>
          </div>
          <span className="rounded-md bg-violet-400/10 px-2 py-1 text-[11px] text-violet-200">
            AI review
          </span>
        </div>

        <div className="mx-4 mb-4 overflow-hidden rounded-xl border border-white/10 bg-[#090d17]">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <span className="text-xs font-medium text-slate-300">
              Review summary
            </span>
            <span className="text-[11px] text-slate-500">2 findings</span>
          </div>
          <div className="border-b border-white/5 px-4 py-4">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 size-2 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.65)]" />
              <div>
                <p className="text-xs font-medium text-amber-100">
                  Possible stale cache
                </p>
                <p className="mt-1.5 text-xs leading-5 text-slate-400">
                  Consider invalidating this entry when the project settings
                  are updated.
                </p>
              </div>
            </div>
          </div>
          <div className="px-4 py-4">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 size-2 rounded-full bg-sky-300 shadow-[0_0_12px_rgba(125,211,252,0.55)]" />
              <div>
                <p className="text-xs font-medium text-sky-100">
                  Add coverage for cache misses
                </p>
                <p className="mt-1.5 text-xs leading-5 text-slate-400">
                  A focused test can verify the fallback path when no cached
                  value exists.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 border-t border-white/10 px-5 py-3 text-[11px] text-slate-500">
          <span className="size-1.5 rounded-full bg-emerald-400" />
          A preview of the Prism review workflow
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080b14] text-slate-100">
      <header className="relative z-10 border-b border-white/[0.07]">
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
            <span className="text-sm font-semibold tracking-tight text-white sm:text-base">
              Prism<span className="text-slate-400"> PR Reviewer</span>
            </span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 text-sm text-slate-400 md:flex"
          >
            <Link href="#features" className="transition hover:text-white">
              Features
            </Link>
            <Link href="#how-it-works" className="transition hover:text-white">
              How it works
            </Link>
            <Link href="#plans" className="transition hover:text-white">
              Plans
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/sign-in"
              className="hidden text-sm text-slate-300 transition hover:text-white sm:inline"
            >
              Sign in
            </Link>
            <Link
              href="/sign-in"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
            >
              Get started <ArrowIcon />
            </Link>
          </div>
        </div>
      </header>

      <section className="relative">
        <div className="pointer-events-none absolute -right-36 -top-20 size-[440px] rounded-full bg-violet-600/15 blur-[120px]" />
        <div className="pointer-events-none absolute -left-48 top-64 size-[400px] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[0.94fr_1.06fr] lg:gap-10 lg:pb-32 lg:pt-28">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-300/15 bg-violet-300/[0.06] px-3 py-1.5 text-xs font-medium text-violet-100">
              <span className="size-1.5 rounded-full bg-cyan-300" />
              AI code review, right in your GitHub workflow
            </div>
            <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-5xl lg:text-[4.25rem]">
              Ship better code.
              <span className="mt-2 block bg-gradient-to-r from-violet-300 via-blue-300 to-cyan-200 bg-clip-text text-transparent">
                Skip the review bottleneck.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
              Prism reviews pull requests with AI and surfaces actionable
              feedback in the flow your team already uses—so people can spend
              more time building.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/sign-in"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-500 to-blue-500 px-5 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 transition hover:brightness-110"
              >
                Start reviewing for free <ArrowIcon />
              </Link>
              <Link
                href="#how-it-works"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] px-5 text-sm font-medium text-slate-200 transition hover:bg-white/[0.07]"
              >
                See how it works
              </Link>
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Start with 5 AI reviews each month. No card needed to sign in.
            </p>
          </div>

          <ReviewPreview />
        </div>
      </section>

      <section
        id="features"
        className="scroll-mt-20 border-y border-white/[0.07] bg-white/[0.015]"
      >
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Less noise, better reviews
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              A helpful first pass on every pull request.
            </h2>
            <p className="mt-4 leading-7 text-slate-400">
              Catch potential issues earlier and give human reviewers more
              context to work with.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="rounded-2xl border border-white/[0.08] bg-[#0d1220]/80 p-6"
              >
                <p className="text-xs font-medium tracking-[0.16em] text-violet-300">
                  {feature.number}
                </p>
                <h3 className="mt-6 text-lg font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="scroll-mt-20 border-b border-white/[0.07]"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
              How it works
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              From install to insight in a few steps.
            </h2>
            <p className="mt-4 leading-7 text-slate-400">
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
          <ol className="divide-y divide-white/[0.08]">
            {steps.map((step) => (
              <li key={step.number} className="flex gap-5 py-5 first:pt-0 last:pb-0">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-violet-300/20 bg-violet-300/[0.06] text-xs font-semibold text-violet-200">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-semibold text-white">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-400">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="plans" className="scroll-mt-20">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Straightforward plans
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Start free. Scale when you need to.
            </h2>
            <p className="mt-4 leading-7 text-slate-400">
              Try Prism on your connected repositories, then choose the plan
              that fits your review volume.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-3xl gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-white/10 bg-[#0d1220] p-7">
              <p className="text-sm font-medium text-slate-300">Free</p>
              <p className="mt-3 text-3xl font-semibold text-white">$0</p>
              <p className="mt-2 text-sm text-slate-400">
                For trying AI reviews on your workflow.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                {[
                  "5 AI reviews per month",
                  "Public and private repositories",
                  "Review activity dashboard",
                ].map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <CheckIcon />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/sign-in"
                className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-lg border border-white/10 text-sm font-semibold text-white transition hover:bg-white/[0.06]"
              >
                Get started
              </Link>
            </article>

            <article className="relative rounded-2xl border border-violet-400/35 bg-gradient-to-b from-violet-500/[0.09] to-[#0d1220] p-7 shadow-xl shadow-violet-950/20">
              <span className="absolute right-6 top-6 rounded-full border border-violet-300/20 bg-violet-300/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-violet-200">
                More reviews
              </span>
              <p className="text-sm font-medium text-violet-200">Pro</p>
              <p className="mt-3 text-3xl font-semibold text-white">
                Unlimited
              </p>
              <p className="mt-2 text-sm text-slate-400">
                For teams reviewing continuously.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                {[
                  "Unlimited AI reviews on connected repos",
                  "Public and private repositories",
                  "Priority support",
                ].map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <CheckIcon />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/sign-in"
                className="mt-8 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-500 to-blue-500 text-sm font-semibold text-white transition hover:brightness-110"
              >
                Explore Pro <ArrowIcon />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-8 lg:pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-violet-950/70 via-[#11182a] to-blue-950/60 px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute left-1/2 top-0 size-64 -translate-x-1/2 rounded-full bg-violet-500/20 blur-[90px]" />
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
              Your next PR can be clearer
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Let Prism take the first look.
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-300">
              Connect GitHub and see how AI-assisted reviews fit your
              development workflow.
            </p>
            <Link
              href="/sign-in"
              className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
            >
              Get started free <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.07]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <Link href="/" className="flex items-center gap-2 text-slate-300">
            <Image src="/logo2.svg" alt="" width={22} height={22} />
            Prism PR Reviewer
          </Link>
          <p>AI-assisted pull request reviews for GitHub.</p>
        </div>
      </footer>
    </main>
  );
}
