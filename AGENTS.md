# Agent Engineering Guidelines

`eslint.config.mjs` and `tsconfig.json` are the authoritative sources for programmatically enforced lint and compiler rules. Do not duplicate those rule lists or thresholds here; this file covers engineering judgment and policies that static analysis cannot enforce.

## AST Navigation, Quiet CLI & Token-Saving Rules

- **AST-First Navigation:** Use the AST MCP tool (`tzero-mcp`) or `ast-grep` (or `npx -y @ast-grep/cli`) to inspect file outlines, exports, and function/class signatures before reading source files. Read only the targeted line ranges needed.
- **Structural Refactoring:** Use `ast-grep` (or `npx -y @ast-grep/cli`) instead of regex search-and-replace for multi-file symbol renames or AST pattern edits.
- **Filter CLI Outputs via Pipes & Quiet Scripts:** Never run unfiltered `yarn test`, `yarn build`, or verbose linters directly. Always run via `./.agents/run-quiet.sh "<cmd>"`, use `yarn ai:test` / `yarn ai:lint`, or pipe commands through quiet flags and tail filters (e.g., `NO_COLOR=1 yarn test --silent 2>&1 | tail -n 50`) so passing tests and ANSI codes never enter context.
- **Concise Output:** Do not restate prompts, narrate steps beforehand, or paste full edited code blocks in chat—summarize changes in 3 bullets or fewer.

## Repository Context

- Default branch: `master`.
- Architecture: Next.js 13 (Pages Router), React 18, TypeScript (`strict: true`), Tailwind CSS 3, Cypress component tests, Prettier, and Yarn 1 (`yarn.lock`).
- Preserve the existing separation between pages (`src/pages/`), API routes (`src/pages/api/`), components (`src/components/`), utilities (`src/utils/`), content/data (`data/`), and design system documentation (`Documentation/design-system/`).

## Engineering Standards

- **Preserve application behavior**: Maintain existing UI, styling, routing, and data behavior unless a change is explicitly requested.
- **Follow established architecture**: Do not introduce unnecessary architectural layers, new package managers, or major framework upgrades without explicit authorization.
- **Avoid unnecessary abstractions**: Keep implementations straightforward and cohesive. Do not extract artificial helpers or over-engineer patterns to chase metrics.
- **Fix root causes**: Address underlying typing, validation, accessibility, or logic issues directly rather than masking symptoms.
- **Validate before reporting completion**: Run the relevant project commands (`yarn lint`, `yarn typecheck`, `yarn format:check`, `yarn test`, `yarn build`) and report any failing or unexecuted checks transparently.

## Design System (`Syssu Telemetry`) — Required UI Guidance

When creating or modifying UI, layout, styling, components, or visual content in this repository, follow the **Syssu Telemetry** design system stored in `Documentation/design-system/` (imported from [Google Stitch project `3676432827998856143`](https://stitch.google.com/projects/3676432827998856143)).

### Canonical Files (Read Before Making UI Changes)

1. **`Documentation/design-system/DESIGN.md`** — Primary source of truth for palette, typography (desktop & mobile), spacing, layout, elevation, corner radii, motion, and voice/content rules.
2. **`Documentation/design-system/tokens.json`** — Machine-readable design tokens (`tokens.colors`, `tokens.fontRoles`, `tokens.typography`, `tokens.spacing`, `tokens.radius`, `tokens.motion`) and brand identity metadata normalized 1:1 with `DESIGN.md`. If any discrepancy ever arises, `DESIGN.md` is authoritative.
3. **`Documentation/design-system/components/`** — Reference HTML/Tailwind sticker sheets (`button.html`, `table.html`, `tabs.html`, `typography.html`) with `<!-- COMPONENT: name -->` markers. Read the relevant sticker sheet before creating or modifying matching UI primitives.
4. **`Documentation/design-system/README.md`** — Provenance, Tailwind/font setup prerequisites, and local post-export fixes.

### Core Design Rules

- **Dark-mode space-obsidian surfaces:** Use `#0A0D18` (`surface`) as the page ground and tonal container steps `#060810` (`surface-container-lowest`), `#101424` (`surface-container-low`), `#14192C` (`surface-container`), and `#1C223B` (`surface-container-high`). Use `#E8ECFF` (`on-surface`) for primary text and `#9CA6C9` (`on-surface-variant`) for secondary text.
- **Brand & telemetry accents:**
  - **Primary (Cosmic Violet):** `#7C3AED` (`primary`) with `#FFFFFF` (`on-primary`) and `#5B21B6` (`primary-container`) for primary navigation actions and active filter tabs.
  - **Accent (Matrix Emerald):** `#00E599` (`accent`) with `#041F12` (`on-accent`) and `#003822` (`accent-container`) for section indices, active status indicators, and high-visibility hero CTAs.
  - **Status colors:** `#00E599` (`success`) and `#FF5449` (`error`).
- **Hairline structure over drop shadows:** Separate sections, cards, and table rows with crisp `1px` borders (`#242C4A` `outline-variant` and `#3E4970` `outline`) and tonal surface steps rather than heavy drop shadows.
- **Sharp geometry:** Use `0px`–`2px` border radii (`rounded-none` / `2px`) on containers, cards, buttons, inputs, tabs, and tables. Reserve `9999px` only for explicitly circular indicators.
- **Typography:**
  - **Space Grotesk (`500`)** (`font-display`, `font-headline`, `font-title`) for display statements, headlines, and titles with tight negative tracking: desktop `display-lg` `56px` (`1.08`, `-0.025em`), `headline-lg` `32px` (`1.18`, `-0.015em`), `headline-md` `24px` (`1.25`, `-0.0125em`), `title-md` `17px` (`1.35`); mobile `display-lg-mobile` `38px` (`1.1`, `-0.02em`), `headline-lg-mobile` `26px` (`1.2`, `-0.01em`).
  - **Inter (`400` / `500`)** (`font-body`) for body copy (`body-md` `15px`, `1.6`).
  - **Geist Mono (`400` / `500`)** (`font-label`) for uppercase index labels (`label-lg` `12px`, `1.2`, `0.08em`; `label-sm` `11px`, `1.2`, `0.09em`), table headers, metadata, and button labels.
  - Use `tabular-nums` for metrics (`14+ YRS`) and numbered indices (`01`–`05`).
- **Layout & responsiveness:** Anchor desktop (`1280px`) to a 12-column grid inside a `1200px` max-width container with `40px` page margins (`page-margin`); collapse multi-column splits cleanly into a single column on mobile (`390px`) with `20px` page margins (`page-margin-mobile`).
- **Motion & focus states:** Keep interactive state transitions (`state-change` `160ms cubic-bezier(0.2, 0.8, 0.2, 1)`) and focus rings (`focus-ring` `120ms ease-out`) crisp and immediate without layout shift (keep consistent borders across active/inactive states). Always preserve visible keyboard focus states using Tailwind's full outline utility set (`focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`, or `focus-visible:outline-primary` on accent-filled surfaces).
- **Voice & content:** Keep copy direct, factual, and engineering-led. Use sentence case for Space Grotesk headings, uppercase Geist Mono for index labels/table headers/buttons, and verb-led action labels (e.g., `Discuss a Role`, `Export as Resume`, `View Repository`).

### Tailwind & Font Setup

- Semantic `Syssu Telemetry` tokens (colors including `surface-container-lowest`, typography scale, spacing, border radii, motion durations/easing, and font-role aliases) are registered in `tailwind.config.ts`.
- `src/globals.css` provides Tailwind `3.3.3` compatibility utilities (`.text-balance`, `.text-pretty`), `.material-symbols-outlined`, `.cosmic-grid-bg`, and light-ink `@media print` overrides for resume export.
- `src/pages/_document.tsx` loads `Space Grotesk`, `Inter`, `Geist Mono`, and `Material Symbols Outlined` via Google Fonts `<link>` tags (`next@13.5.4` predates `Geist_Mono` in `next/font/google`).
- See `Documentation/design-system/README.md` for full setup details. If design tokens or component specs are intentionally changed, update `Documentation/design-system/` to keep documentation and code aligned.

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
