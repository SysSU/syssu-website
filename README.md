This is a [Next.js](https://nextjs.org/) project created by Seldon to be hosted as part of SysSU.com.

- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Development Server](#development-server)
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
