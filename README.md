<div align="center">

# Prism — AI-Powered GitHub PR Reviewer

**Ship better code. Skip the review bottleneck.**

Repository-aware AI code reviews, delivered directly to GitHub pull requests through event-driven workflows and retrieval-augmented generation (RAG).

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=for-the-badge&logo=vercel)](https://prism-pr-reviewer.vercel.app)
[![Example AI Review](https://img.shields.io/badge/Example-AI%20Review-6366F1?style=for-the-badge&logo=github)](https://github.com/Ashishjha013/sample-project/pull/5)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white) ![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma) ![Inngest](https://img.shields.io/badge/Workflows-Inngest-6366F1) ![Pinecone](https://img.shields.io/badge/Vector%20Search-Pinecone-111827) ![OpenRouter](https://img.shields.io/badge/AI-OpenRouter-6759C9) ![Razorpay](https://img.shields.io/badge/Billing-Test%20Mode-2563EB?logo=razorpay)

[Overview](#overview) · [Features](#features) · [Showcase](#application-showcase) · [Architecture](#architecture) · [Setup](#getting-started) · [Deployment](#deployment)

</div>

![Prism landing page](docs/screenshots/01-landing-page.png)

> **Demo status:** Deployed portfolio project with tested AI review workflows and Razorpay sandbox billing. Payments are simulated. The public landing page is available for viewing; repository integrations should be used only with controlled, non-sensitive test repositories until authorization and privacy hardening is complete.

## Overview

Manual code reviews can slow down delivery, and reviewing a pull request diff in isolation can miss important context from the surrounding codebase.

Prism provides an automated first pass: it receives GitHub pull request events, retrieves relevant code context, generates structured AI feedback, and posts the result directly to GitHub. A centralized dashboard lets developers manage repository connections, synchronize codebases, track reviews, and monitor subscription usage.

The goal is to help developers catch potential issues earlier, not replace human reviewers or guarantee code correctness.

## Features

| Feature | What it delivers |
| --- | --- |
| GitHub authentication | Sign in with GitHub using Better Auth and persisted sessions. |
| GitHub App integration | Connect repositories and receive pull request events. |
| Automated PR reviews | Analyze opened, reopened and updated PRs, then post Markdown feedback on GitHub. |
| Repository-aware RAG | Retrieve semantically relevant code chunks from Pinecone to enrich review context. |
| Background workflows | Process indexing and AI reviews asynchronously with Inngest. |
| Review dashboard | View repositories, synchronization progress, pull requests and review results. |
| Subscription management | Five-review monthly free allowance and a Pro plan via Razorpay test payments. |
| Theme support | Light and dark application themes. |

## Application showcase

### 1. Landing page

Introduces the product, its workflow and available plans. The landing page is shown at the top of this README.

### 2. GitHub sign-in

GitHub OAuth provides authentication, while Better Auth and Prisma manage user accounts and sessions in PostgreSQL.

![GitHub sign-in](docs/screenshots/02-sign-in.png)

### 3. Dashboard overview

A central workspace for repository access, synchronized codebases, pull request activity and review status.

![Dashboard overview](docs/screenshots/03-dashboard.png)

### 4. GitHub App integration

Manage the connection to GitHub. Octokit is used to access repository data and publish review comments using installation credentials.

![GitHub App integration](docs/screenshots/04-github-app.png)

### 5. Settings and billing

Manage account details, usage limits and subscription state. Razorpay webhook events update the subscription information in PostgreSQL.

![Settings and billing](docs/screenshots/05-settings.png)

### 6. AI-generated review on GitHub

Prism posts a structured review with a summary, positive observations, suggestions and specific issues, including proposed fixes when appropriate.

![AI-generated pull request review](docs/screenshots/06-ai-review.png)

**Real examples from the deployed application:**

| Test pull request | Observed findings |
| --- | --- |
| [PR #4 — JavaScript correctness](https://github.com/Ashishjha013/sample-project/pull/4) | Off-by-one loop, empty-array handling and missing input validation. |
| [PR #5 — Backend security](https://github.com/Ashishjha013/sample-project/pull/5) | SQL injection, plaintext password storage, missing validation and error handling. |

These are deliberately flawed test changes, not recommended implementation examples. AI findings require human verification.

## Architecture

### System overview

```mermaid
flowchart LR
    U[Developer] --> A[Next.js on Vercel]
    U --> G[GitHub]
    G -->|PR webhooks| A
    A -->|Auth and application state| D[(Neon PostgreSQL)]
    A -->|Enqueue work| I[Inngest Cloud]
    I -->|Fetch code| G
    I <-->|Index and retrieve context| P[(Pinecone)]
    I -->|Generate review| L[OpenRouter]
    I -->|Publish review| G
    I -->|Persist results| D
    A -->|Test checkout| B[Razorpay]
    B -->|Subscription webhooks| A
```

### Automated pull request review

```mermaid
sequenceDiagram
    actor Dev as Developer
    participant GH as GitHub
    participant API as Prism API
    participant DB as PostgreSQL
    participant Job as Inngest
    participant Vec as Pinecone
    participant AI as OpenRouter
    Dev->>GH: Open or update pull request
    GH->>API: Deliver webhook
    API->>API: Verify signature
    API->>DB: Record PR and check usage
    API->>Job: Send review event
    API-->>GH: Acknowledge webhook
    Job->>DB: Mark PR as processing
    Job->>GH: Fetch changed files
    Job->>Job: Chunk code changes
    Job->>Vec: Index chunks and retrieve relevant context
    Vec-->>Job: Relevant snippets
    Job->>AI: Generate structured review
    AI-->>Job: Markdown feedback
    Job->>GH: Publish review comment
    Job->>DB: Save review and status
```

**Why RAG?** A diff shows what changed, but relevant files elsewhere in the repository may explain why a change matters. Prism retrieves related code snippets from Pinecone, including synchronized repository context when available, rather than passing the entire repository to the AI model.

**Why background jobs?** Repository indexing and AI inference can be slow. Inngest separates these operations from incoming webhook requests and provides workflow execution visibility and retry capabilities.

### Subscription lifecycle

```mermaid
flowchart TD
    F[Free plan] --> C[Create test subscription]
    C --> P[Checkout pending]
    P --> R[Razorpay test checkout]
    R -->|Verified activation webhook| A[Pro active]
    A -->|Cancel at period end| S[Cancellation scheduled]
    S -->|Access period expires| F
```

The application derives effective plan access from stored subscription state and renewal dates. Activation depends on the verified billing event, not merely on the checkout success screen.

## Technology stack

| Layer | Technologies |
| --- | --- |
| Application | Next.js 16, React 19, TypeScript |
| UI | Tailwind CSS, shadcn/ui, TanStack Query |
| Authentication | Better Auth, GitHub OAuth |
| Database | PostgreSQL on Neon, Prisma 7 |
| GitHub integration | GitHub Apps, Octokit |
| Background processing | Inngest |
| AI and retrieval | OpenRouter, AI SDK, Pinecone |
| Billing | Razorpay subscriptions (Test Mode) |
| Hosting | Vercel |

## Database design

| Entity | Responsibility |
| --- | --- |
| `User` | User identity, plan and subscription state. |
| `Session`, `Account`, `Verification` | Authentication and session records. |
| `GithubInstallation` | User-to-GitHub-App installation association. |
| `PullRequest` | PR metadata, processing status and generated review. |
| `RepoSync` | Repository indexing status and chunk count. |

PostgreSQL stores transactional application records. Pinecone stores semantic code context separately. Unique constraints identify pull requests by repository and PR number, and repository synchronization records by repository name.

## Project structure

```text
prism-pr-reviewer/
├── app/                    # Next.js pages, layouts and API routes
│   ├── (auth)/             # Sign-in pages
│   ├── (protected)/        # Authenticated dashboard and PR views
│   └── api/                # Authentication, GitHub, workflows and billing
├── components/             # Shared UI and providers
├── features/               # Feature-oriented modules
│   ├── auth/               # Authentication
│   ├── billing/            # Subscription and usage logic
│   ├── github/             # GitHub integration
│   ├── overview/           # Dashboard summaries
│   ├── pull-requests/      # PR views and queries
│   ├── repo-sync/          # Codebase indexing
│   ├── reviews/            # AI review pipeline
│   ├── inngest/            # Workflow client
│   ├── ai/                 # AI provider configuration
│   └── pinecone/           # Vector database configuration
├── hooks/                  # Reusable React hooks
├── lib/                    # Shared database, auth and utilities
├── prisma/                 # Schema and migrations
└── docs/screenshots/       # Application screenshots
```

## Getting started

### 1. Prerequisites

- Node.js 22.12+ (recommended), npm and Git.
- PostgreSQL database and your own service credentials for GitHub, Pinecone, OpenRouter and Razorpay.
- A dedicated development database and non-sensitive test repository.

### 2. Clone and install

```bash
git clone https://github.com/Ashishjha013/prism-pr-reviewer.git
cd prism-pr-reviewer
npm ci
```

### 3. Environment variables

Create `.env` in the project root and fill in your own values.

```dotenv
# Database
DATABASE_URL=

# Authentication
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=

# GitHub App
GITHUB_APP_ID=
GITHUB_APP_PRIVATE_KEY=
GITHUB_WEBHOOK_SECRET=

# AI and vector search
OPENROUTER_API_KEY=
PINECONE_API_KEY=
PINECONE_INDEX=

# Local background workflows
INNGEST_DEV=1

# Razorpay sandbox
NEXT_PUBLIC_RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_PLAN_ID=
RAZORPAY_WEBHOOK_SECRET=
```

Never commit `.env` files, private keys or real credentials. Keep local and deployed environments separate where possible.

**External service configuration**

| Service | Configuration |
| --- | --- |
| GitHub OAuth | Callback: `http://localhost:3000/api/auth/callback/github`. |
| GitHub App | Setup route: `/api/github/callback`; webhook route: `/api/github/webhook`; use a public HTTPS tunnel for local callbacks requiring public access. Subscribe to pull request events and grant only necessary repository permissions. |
| Pinecone | Integrated-embedding index with the text field mapped to `chunk_text`. |
| OpenRouter | API credentials and access to the model configured by the application. |
| Razorpay | Test-mode API keys, a test subscription plan, and a webhook secret. Forward billing events to `/api/razorpay/webhook` via an HTTPS tunnel for local testing. |

The current GitHub installation URL references the original Prism GitHub App slug in `features/github/utils/github-app.ts`. Update it if using your own GitHub App. Verify the installation authorization checks before using the integration with other users.

### 4. Prepare the database

```bash
npx prisma generate
npx prisma migrate deploy
```

### 5. Start the application

Terminal 1:

```bash
npm run dev
```

Terminal 2:

```bash
npx inngest-cli@latest dev -u http://localhost:3000/api/inngest
```

- Application: [localhost:3000](http://localhost:3000)
- Local workflow dashboard: [localhost:8288](http://localhost:8288)

### 6. Validate the code

```bash
npm run lint
npx prisma generate
npx tsc --noEmit
npm run build
```

For a controlled functional test, sign in, connect a small public test repository, synchronize it, and open an intentionally flawed PR on a separate branch. Check Inngest Runs, Prism's PR dashboard and the resulting GitHub comment. Do not merge the intentionally flawed code.

## API integrations

| Endpoint | Responsibility |
| --- | --- |
| `/api/auth/[...all]` | Better Auth handlers |
| `/api/github/callback` | GitHub App installation callback |
| `/api/github/webhook` | Incoming GitHub events |
| `/api/github/repos` | Connected repository data |
| `/api/github/repos/sync-status` | Repository synchronization status |
| `/api/inngest` | Workflow registration and execution |
| `/api/razorpay/webhook` | Subscription lifecycle events |

## Deployment

Prism is deployed at **[prism-pr-reviewer.vercel.app](https://prism-pr-reviewer.vercel.app)** on Vercel, with Neon PostgreSQL, Inngest Cloud, Pinecone and OpenRouter. Billing uses Razorpay Test Mode.

### Deployment checklist

1. Import the repository into Vercel with the Next.js framework preset and repository root `./`.
2. Configure environment variables for the deployed environment, including the correct `BETTER_AUTH_URL`, `INNGEST_EVENT_KEY` and `INNGEST_SIGNING_KEY`. Do not enable `INNGEST_DEV` for cloud execution.
3. Apply Prisma migrations to the intended database using `npx prisma migrate deploy`.
4. Set the install command to `npm ci` and the build command to `npx prisma generate && npm run build`.
5. Configure the integrations to use the deployed HTTPS origin.
6. Sync the Inngest application, verify incoming webhook deliveries, and run end-to-end tests against a dedicated test repository.

| Integration | Deployed path |
| --- | --- |
| GitHub OAuth callback | `/api/auth/callback/github` |
| GitHub App setup | `/api/github/callback` |
| GitHub webhook | `/api/github/webhook` |
| Inngest serve endpoint | `/api/inngest` |
| Razorpay test webhook | `/api/razorpay/webhook` |

The current deployment is a non-commercial portfolio demonstration. Free-tier service limits apply; zero ongoing cost and unlimited AI-provider capacity are not guaranteed.

## Engineering decisions

| Decision | Why it matters |
| --- | --- |
| Event-driven processing | Decouples incoming webhooks from expensive indexing and AI generation. |
| Retrieval-augmented generation | Gives the model relevant code context beyond the immediate diff. |
| Separate PR and repository namespaces | Distinguishes PR-specific changes from synchronized repository context. |
| Feature-oriented modules | Keeps related UI, server logic, types and utilities together. |
| PostgreSQL plus vector storage | Separates transactional state from semantic retrieval. |
| Webhook-driven billing | Allows subscription state to follow payment-provider lifecycle events. |

### Production validation and debugging

The deployed application was manually tested with GitHub sign-in, repository access, repository indexing, two independent AI review PRs, and Razorpay sandbox activation and cancellation.

| Issue encountered | Resolution and lesson |
| --- | --- |
| GitHub installation token returned `404` | Reconnected the GitHub App to replace a stale installation record. Persisted integration state can become outdated. |
| Subscription remained pending after checkout | Corrected the webhook destination from a development tunnel to Vercel and reconciled the affected test subscription against Razorpay's API. Subsequent sandbox activation and cancellation were tested. Payment success and local entitlement state are separate concerns. |

These manual checks demonstrate the tested flows, not a comprehensive automated regression or security audit.

## Limitations and future improvements

- **Authorization:** Strengthen and verify GitHub installation ownership, session-bound callback state and access checks before allowing untrusted users to connect repositories.
- **Reliability:** Handle revoked installations gracefully; improve webhook deduplication, subscription event ordering and concurrent quota enforcement.
- **Privacy:** Repository code context is sent to external indexing and AI services. Use non-sensitive test code until appropriate consent, isolation, retention and deletion controls are implemented.
- **AI quality:** Reviews can miss issues or recommend incorrect fixes. Human verification remains necessary.
- **Cost and capacity:** Free model availability, rate limits and provider quotas can affect execution. The Pro plan's configured review allowance does not guarantee unlimited infrastructure capacity.
- **Testing:** Expand automated integration, authorization and failure-recovery tests and monitoring.

## Author

**Ashish Kumar Jha** — [GitHub](https://github.com/Ashishjha013)

Built as a full-stack engineering project exploring event-driven systems, repository-aware AI, cloud deployment and subscription lifecycle management.
