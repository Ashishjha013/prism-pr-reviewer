# Prism — AI-Powered GitHub PR Reviewer

**Repository-aware AI code reviews, delivered directly to your GitHub pull requests.**

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white) ![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma) ![AI](https://img.shields.io/badge/AI-OpenRouter-6759C9)

![Prism landing page](docs/screenshots/01-landing-page.png)

[Features](#features) · [Application showcase](#application-showcase) · [Architecture](#architecture) · [Getting started](#getting-started) · [Engineering decisions](#engineering-decisions)

## Overview

Code reviews are essential for software quality, but manually reviewing every pull request can take time. Reviewing a diff alone can also miss important context from the surrounding codebase.

Prism is a full-stack AI-assisted code review platform that connects to GitHub, processes pull request events asynchronously, retrieves relevant code context, and generates actionable feedback. Developers can track reviews, synchronize repositories, and manage their usage from a centralized dashboard.

Prism is designed to assist human reviewers, not replace them.

## Features

- **GitHub authentication:** Sign in using a GitHub account with Better Auth.
- **GitHub App integration:** Connect selected repositories and receive pull request events.
- **Automated AI reviews:** Analyze pull requests when opened, reopened, or updated and publish Markdown feedback to GitHub.
- **Repository-aware retrieval (RAG):** Index code chunks in Pinecone and retrieve relevant context from the pull request and optionally the synchronized repository.
- **Background processing:** Use Inngest workflows to separate expensive review and synchronization tasks from incoming HTTP requests.
- **Review dashboard:** Track pull requests, review status, repositories, and monthly usage.
- **Subscription management:** Free plan with a configured five-review monthly limit and a Pro subscription integration using Razorpay.
- **Theme support:** Light and dark application themes.

## Application showcase

### 1. Landing page

Introduces Prism, its repository-aware review workflow, and available plans. It gives developers an entry point into the application.

![landing page](docs/screenshots/01-landing-page.png)

### 2. GitHub sign-in

Authenticates developers through GitHub OAuth using Better Auth. User accounts and sessions are persisted in PostgreSQL through Prisma.

![GitHub sign-in](docs/screenshots/02-sign-in.png)

### 3. Dashboard overview

Provides a central view of review activity, repository information, and usage. Developers can navigate to repositories and pull requests to manage their review workflow.

![Dashboard overview](docs/screenshots/03-dashboard.png)

### 4. GitHub App integration

Connects GitHub App installations to the signed-in user's workspace. The integration allows Prism to receive pull request webhooks and access authorized repositories through Octokit.

![GitHub App integration](docs/screenshots/04-github-app.png)

### 5. Settings and billing

Displays account and subscription information, monthly usage, and plan management. Razorpay provides the subscription payment integration, with webhook events used to update subscription state.

![Settings and billing](docs/screenshots/05-settings.png)

### 6. AI-generated pull request review

Prism posts its review directly to GitHub, with a concise summary, what looks good, suggestions, and specific issues. Findings include context and actionable guidance, such as a parameterized-query fix for SQL injection.

![AI-generated pull request review on GitHub](docs/screenshots/06-ai-review.png)

## Architecture

```mermaid
flowchart TD
    U[Developer] --> A[Prism / Next.js]
    U --> G[GitHub pull request]
    G --> W[GitHub webhook]
    W --> V[Verify signature and check usage]
    V --> D[(PostgreSQL)]
    V --> I[Inngest review workflow]
    I --> O[Octokit: fetch PR files]
    O --> C[Chunk code changes]
    C --> P[(Pinecone)]
    A --> S[Repository sync workflow]
    S --> P
    P --> R[Retrieve relevant context]
    R --> L[OpenRouter AI model]
    L --> F[Generated Markdown review]
    F --> G
    F --> D
    D --> A
    A --> B[Razorpay subscriptions]
    B --> H[Billing webhook]
    H --> D
```

### How an automated review works

1. A developer opens, reopens, or updates a pull request in a connected repository.
2. GitHub delivers a webhook. Prism verifies its signature, records the pull request, and checks the user's review allowance.
3. Inngest starts a background workflow and marks the pull request as processing.
4. Octokit fetches changed files, and Prism splits the diffs into code chunks.
5. Pinecone indexes the chunks and retrieves relevant snippets, including repository context when the repository has been synchronized.
6. OpenRouter generates a Markdown review covering relevant correctness, security, performance, reliability, and maintainability concerns.
7. Prism posts the review to GitHub and stores the result and review status in PostgreSQL.

## Technology stack

| Technology | Responsibility |
| --- | --- |
| Next.js 16 / React 19 | Full-stack application, UI and API routes |
| TypeScript | Type-safe application logic |
| Tailwind CSS / shadcn/ui | Styling and reusable UI components |
| PostgreSQL / Prisma 7 | Relational storage, schema and database queries |
| Better Auth | GitHub OAuth and session management |
| GitHub Apps / Octokit | Repository access, webhook verification and PR comments |
| Inngest | Background event-driven workflows |
| Pinecone | Semantic retrieval of code context |
| OpenRouter / AI SDK | AI review generation |
| Razorpay | Subscription management and payment webhooks |
| TanStack Query | Client-side server-state management |

## Database design

| Entity | Responsibility |
| --- | --- |
| `User` | Account identity, plan and subscription state |
| `Session`, `Account`, `Verification` | Authentication and session records |
| `GithubInstallation` | Associates a user with a GitHub App installation |
| `PullRequest` | Pull request metadata, processing status and generated review |
| `RepoSync` | Repository synchronization status and indexed chunk count |

The schema uses unique constraints to identify pull requests by repository and PR number and repository synchronization records by repository name. Code context is indexed separately in Pinecone rather than stored as vectors in PostgreSQL.

## Project structure

```text
prism-pr-reviewer/
├── app/                 # Next.js pages, layouts and API endpoints
│   ├── (auth)/          # Sign-in pages
│   ├── (protected)/     # Authenticated dashboard and PR views
│   └── api/             # Auth, GitHub, Inngest and Razorpay endpoints
├── components/          # Shared UI and application providers
├── features/            # Feature-oriented application modules
│   ├── auth/            # Authentication
│   ├── billing/         # Subscription and usage logic
│   ├── github/          # GitHub App integration
│   ├── overview/        # Dashboard summaries
│   ├── pull-requests/   # Pull request views and queries
│   ├── repo-sync/       # Repository indexing workflows
│   ├── reviews/         # AI review generation and publishing
│   ├── inngest/         # Background workflow client
│   ├── ai/              # AI provider configuration
│   └── pinecone/        # Vector database configuration
├── hooks/               # Reusable React hooks
├── lib/                 # Shared auth, database and utilities
├── prisma/              # Database schema and migrations
└── docs/screenshots/    # Application screenshots
```

## Getting started

### Prerequisites

Node.js 22.12+ (recommended), npm, Git, a PostgreSQL database, and credentials for the external services you want to test.

### 1. Clone and install

```bash
git clone https://github.com/Ashishjha013/prism-pr-reviewer.git
cd prism-pr-reviewer
npm ci
```

### 2. Configure environment variables

Create a `.env` file in the project root. Use your own credentials; never commit real secrets.

```dotenv
DATABASE_URL=
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
GITHUB_APP_ID=
GITHUB_APP_PRIVATE_KEY=
GITHUB_WEBHOOK_SECRET=
OPENROUTER_API_KEY=
PINECONE_API_KEY=
PINECONE_INDEX=
INNGEST_DEV=1
NEXT_PUBLIC_RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_PLAN_ID=
RAZORPAY_WEBHOOK_SECRET=
```

Configure the GitHub OAuth callback as `http://localhost:3000/api/auth/callback/github`. Configure the GitHub App setup callback as `/api/github/callback`, and deliver pull request events to `/api/github/webhook` through a public HTTPS tunnel for local testing. The GitHub App requires repository contents read access and pull request permissions appropriate for reading changes and publishing comments.

The installation URL currently references the `prism-pr-reviewer` GitHub App directly. If you create your own app, update the installation URL in `features/github/utils/github-app.ts` to match your app slug.

Create a Pinecone index supporting integrated embeddings with `chunk_text` as the text field and compatible document operations. Use Razorpay test-mode credentials and a test subscription plan for development.

### 3. Prepare the database

```bash
npx prisma generate
npx prisma migrate deploy
```

### 4. Start development services

```bash
npm run dev
```

In a second terminal:

```bash
npx inngest-cli@latest dev -u http://localhost:3000/api/inngest
```

Open [Prism](http://localhost:3000) and the [Inngest development dashboard](http://localhost:8288).

### 5. Verify the build

```bash
npm run lint
npx prisma generate
npm run build
```

## API integrations

| Endpoint | Responsibility |
| --- | --- |
| `/api/auth/[...all]` | Better Auth handlers |
| `/api/github/callback` | GitHub App installation callback |
| `/api/github/webhook` | Incoming GitHub events |
| `/api/github/repos` | Connected repository data |
| `/api/github/repos/sync-status` | Repository synchronization status |
| `/api/inngest` | Background workflow registration and execution |
| `/api/razorpay/webhook` | Subscription lifecycle events |

## Engineering decisions

| Decision | Rationale |
| --- | --- |
| Event-driven workflows | Keep webhook handling separate from slower AI and indexing operations. |
| Retrieval-augmented generation | Provide relevant repository context instead of sending the entire codebase to the AI model. |
| Separate PR and repository namespaces | Distinguish PR-specific changes from synchronized codebase context. |
| Feature-oriented modules | Keep related UI, server logic, types and utilities together. |
| PostgreSQL plus vector storage | Separate transactional application records from semantic code retrieval. |

## Limitations and future improvements

- AI-generated feedback can be incomplete or incorrect and requires human verification.
- Free model availability, rate limits, and retrieval quality affect review reliability.
- Strengthen GitHub installation ownership and callback state verification before opening the service to untrusted users.
- Improve review quota enforcement under concurrency and add stronger event deduplication and failure handling.
- Add automated integration tests, monitoring, and privacy controls before processing sensitive or private repository code. Code context is sent to external services for indexing and AI generation.
- Keep billing in test mode for a non-commercial portfolio deployment.

## Deployment

The application can be deployed on a Next.js-compatible host with a managed PostgreSQL database, Inngest Cloud, Pinecone, and OpenRouter. Configure production environment variables, generate the Prisma client during the build, apply migrations to the production database, and update all OAuth, GitHub App, Inngest, and Razorpay callback/webhook URLs to the deployed HTTPS origin.

## Author

**Ashish Kumar Jha** — [GitHub](https://github.com/Ashishjha013)
