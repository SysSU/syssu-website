# Agent Engineering Guidelines

`eslint.config.mjs` and `tsconfig.json` are the authoritative sources for programmatically enforced lint and compiler rules. Do not duplicate those rule lists or thresholds here; this file covers engineering judgment and policies that static analysis cannot enforce.

## Repository Context

- Default branch: `master`.
- Architecture: Next.js 13 (Pages Router), React 18, TypeScript (`strict: true`), Tailwind CSS 3, MDX content, Cypress component tests, Prettier, and Yarn 1 (`yarn.lock`).
- Preserve the existing separation between pages (`src/pages/`), API routes (`src/pages/api/`), components (`src/components/`), utilities (`src/utils/`), and content/data (`data/`).

## Engineering Standards

- **Preserve application behavior**: Maintain existing UI, styling, routing, MDX rendering, and data behavior unless a change is explicitly requested.
- **Follow established architecture**: Do not introduce unnecessary architectural layers, new package managers, or major framework upgrades without explicit authorization.
- **Avoid unnecessary abstractions**: Keep implementations straightforward and cohesive. Do not extract artificial helpers or over-engineer patterns to chase metrics.
- **Fix root causes**: Address underlying typing, validation, accessibility, or logic issues directly rather than masking symptoms.
- **Validate before reporting completion**: Run the relevant project commands (`yarn lint`, `yarn typecheck`, `yarn format:check`, `yarn test`, `yarn build`) and report any failing or unexecuted checks transparently.

## Advisory Code-Length Targets

These targets are advisory guidelines for engineering judgment and are intentionally not enforced as ESLint warnings or errors.

### Function Length

- Target a maximum of **50 nonblank lines** per function when practical.
- Review longer functions for cohesive extraction opportunities.
- Longer functions are acceptable when clear and readable.
- Do not create unnecessary helper functions solely to satisfy line counts; prioritize readability, cohesion, and testability.

### File Length

- Target a maximum of **250 nonblank lines** per source file when practical.
- Review larger files for opportunities to separate responsibilities.
- Larger cohesive files are acceptable; avoid unnecessary fragmentation.
- Do not refactor unrelated code merely because an existing file exceeds the target.

## Permanent Testing Ownership Policy: Test First-Party Code, Not Third-Party Software

Automated tests must validate behavior and logic owned by this repository.

### General Prohibition

- Do not create tests whose purpose is to verify that third-party libraries, frameworks, SDKs, build tools, or development utilities behave according to their documented contracts.
- This rule applies generally to all third-party software, including (but not limited to) ESLint and its plugins, Husky, lint-staged, Prettier, the TypeScript compiler, React, Next.js, Cypress, Yarn, and other external dependencies.

### What to Test

Write and maintain tests for first-party application behavior:

- React components (`src/components/`)
- Custom utilities (`src/utils/`)
- Application-specific input/data validation
- API route behavior (`src/pages/api/`)
- Data transformation logic
- User-facing interactions and error handling
- Meaningful application regressions
- First-party adapters and integration logic

Third-party libraries may be used as test infrastructure. Integration tests involving third-party dependencies are appropriate when they verify our application's contract or behavior, not the dependency's internal correctness.

### Validating Tooling Changes

When modifying build, lint, formatting, hook, or CI tooling:

- Inspect the real configuration and verify dependency compatibility.
- Run the actual project commands and inspect their output and exit codes.
- Review CI workflow execution.
- Do not create synthetic failing lint fixtures, dedicated Husky/lint-staged test suites, disposable vendor-testing repos, or custom harnesses merely to prove third-party tools work.

## Protecting Quality Enforcement

The following quality-enforcement surfaces are protected:

- `eslint.config.mjs`
- `tsconfig.json`
- Quality scripts and `lint-staged` configuration in `package.json`
- `.husky/`
- `.github/workflows/`

During routine development, agents must not:

- Disable lint rules merely to silence violations.
- Raise complexity thresholds or add broad lint exclusions without explicit authorization.
- Remove mandatory CI or local quality checks, or modify scripts to ignore failures.
- Weaken or delete application tests to make checks pass.
- Add inline suppression comments (`eslint-disable`, `@ts-ignore`, `@ts-expect-error`) as shortcuts. Any narrowly scoped exception must address a documented constraint and reference a tracking issue.
- Bypass Git hooks (for example, `git commit --no-verify`) as part of routine development.
