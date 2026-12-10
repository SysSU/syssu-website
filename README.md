This is a [Next.js](https://nextjs.org/) project created by Seldon to be hosted as part of SysSU.com.

- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Development Server](#development-server)
- [Sanity CMS & Hosted Studio](#sanity-cms--hosted-studio)
  - [Environment Variables](#environment-variables)
  - [Deploy Hosted Studio](#deploy-hosted-studio)
  - [Seed Initial Portfolio Content](#seed-initial-portfolio-content)
  - [On-Demand ISR Webhook](#on-demand-isr-webhook)
- [Code Quality & Validation](#code-quality--validation)
  - [Git Pre-Commit Hook](#git-pre-commit-hook)
- [Unit Tests](#unit-tests)
- [Learn More About Next.js](#learn-more-about-nextjs)
- [TODO](#todo)

## Getting Started

### Prerequisites

- Node.js 22 LTS (Node `>=20.17` supported by tooling)
- Yarn 1 (`1.22.x`, e.g., via Corepack or global Yarn installation)

### Installation

Install dependencies from the committed `yarn.lock`:

```bash
yarn install --frozen-lockfile
```

Installation runs the `prepare` script automatically, which configures Husky Git hooks (`.husky/`).

### Development Server

Run the development server:

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Sanity CMS & Hosted Studio

Portfolio content (`/`) and the engineering blog (`/blog`, `/blog/[slug]`) are powered by [Sanity](https://www.sanity.io/) using Incremental Static Regeneration (ISR) and On-Demand Revalidation. When Sanity environment variables are not configured, `/` falls back cleanly to the typed static defaults in `data/portfolio.ts` and `/blog` renders an empty state so local development, builds, and Cypress tests work offline.

### Environment Variables

Copy `.env.example` to `.env.local` and set the values for your Sanity project:

| Variable                         | Required       | Purpose                                                              |
| -------------------------------- | -------------- | -------------------------------------------------------------------- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`  | Yes (for CMS)  | Sanity project ID.                                                   |
| `NEXT_PUBLIC_SANITY_DATASET`     | No             | Sanity dataset name (defaults to `production`).                      |
| `NEXT_PUBLIC_SANITY_API_VERSION` | No             | Sanity API date version (defaults to `2025-01-01`).                  |
| `SANITY_REVALIDATE_SECRET`       | Yes (webhooks) | Shared secret verified by `POST /api/revalidate`.                    |
| `SANITY_API_WRITE_TOKEN`         | Seed only      | Editor/write token used only when running `sanity/scripts/seed.mjs`. |

### Deploy Hosted Studio

The Sanity Studio configuration and schemas (`siteSettings`, `capability`, `project`, `experience`, `post`) live in `sanity/` and deploy directly to Sanity's managed hosting (`*.sanity.studio`) with zero self-hosted backend services:

```bash
cd sanity
yarn install
SANITY_STUDIO_PROJECT_ID=<project-id> SANITY_STUDIO_DATASET=production yarn deploy
```

### Seed Initial Portfolio Content

To populate a new Sanity dataset with the initial portfolio content from `data/portfolio.ts`:

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=<project-id> \
NEXT_PUBLIC_SANITY_DATASET=production \
SANITY_API_WRITE_TOKEN=<write-token> \
node sanity/scripts/seed.mjs
```

### On-Demand ISR Webhook

Create a GROQ-powered webhook in Sanity Manage pointing to `https://syssu.com/api/revalidate`:

- **Method:** `POST`
- **HTTP Header:** `x-sanity-revalidate-secret: <SANITY_REVALIDATE_SECRET>` (or `Authorization: Bearer <SANITY_REVALIDATE_SECRET>`)
- **Projection:** `{ _type, "slug": slug.current }`
- **Filter:** `_type in ["siteSettings", "capability", "project", "experience", "post"]`

## Code Quality & Validation

| Command             | Description                                                                                                                                               |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `yarn lint`         | Run read-only ESLint checks across the repository (`--max-warnings 0`).                                                                                   |
| `yarn lint:fix`     | Explicitly apply safe ESLint autofixes.                                                                                                                   |
| `yarn format:check` | Run read-only Prettier formatting verification.                                                                                                           |
| `yarn format`       | Explicitly format files with Prettier.                                                                                                                    |
| `yarn typecheck`    | Run TypeScript type checking (`tsc --noEmit`).                                                                                                            |
| `yarn run check`    | Run all static checks (`lint`, `typecheck`, and `format:check`). Use `yarn run check` because bare `yarn check` invokes Yarn 1's built-in lockfile check. |
| `yarn test`         | Run Cypress component tests headlessly.                                                                                                                   |
| `yarn build`        | Create a production Next.js build.                                                                                                                        |

### Git Pre-Commit Hook

This repository uses Husky and `lint-staged` to run read-only ESLint validation (`eslint --max-warnings 0`) on staged JS/TS/MDX files before each commit.

- The hook does **not** automatically modify or reformat staged files; run `yarn lint:fix` or `yarn format` explicitly when needed.
- Because local Git hooks can be bypassed, the GitHub Actions workflow (`.github/workflows/quality.yml`) provides authoritative merge-level enforcement.

## Unit Tests

Unit tests are managed using Cypress component testing. To run all tests headlessly, use `yarn test`. To run individual tests interactively, use `yarn cypress open`.

Component test files are colocated with the components they test. The `cypress.config.ts` file is located in the project root, and shared Cypress support files live in `cypress/`.

## Learn More About Next.js

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## TODO

- Update README with more information
- Explain why some profile data is stored as JSON
