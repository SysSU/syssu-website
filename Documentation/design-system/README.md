# Syssu Telemetry Design System

Canonical design system documentation imported from Google Stitch for `syssu.com` and normalized for safe reuse in this repository.

- **Stitch Project:** [Syssu Website Redesign](https://stitch.google.com/projects/3676432827998856143)
- **Design System Asset:** `assets/canvas_node_node_12612918193752074890` (`syssu.com — Design System`)
- **Design System Name:** `Syssu Telemetry`

## Contents

- [`DESIGN.md`](./DESIGN.md) — Primary source of truth covering brand overview, color tokens, typography scale (desktop + mobile), layout & spacing, elevation & depth, corner radii, motion, voice & content strategy, and component index.
- [`tokens.json`](./tokens.json) — Machine-readable design tokens (`tokens.colors`, `tokens.fontRoles`, `tokens.typography`, `tokens.spacing`, `tokens.radius`, `tokens.motion`) and brand identity metadata normalized 1:1 with `DESIGN.md`.
- [`components/`](./components/) — Reference HTML/Tailwind component sticker sheets with `<!-- COMPONENT: name -->` markers:
  - [`components/button.html`](./components/button.html) — `button-primary`, `button-accent`, `button-secondary`, `button-primary-disabled`, `button-icon`, `button-with-icon`.
  - [`components/table.html`](./components/table.html) — `table-standard`.
  - [`components/tabs.html`](./components/tabs.html) — `tabs-horizontal`.
  - [`components/typography.html`](./components/typography.html) — `typography-display`, `typography-headline`, `typography-body`, `typography-label`, `typography-label-sm`.

## Tailwind & Font Setup

`Syssu Telemetry` tokens and font roles are wired into the application:

1. **Semantic tokens (`tailwind.config.ts`):** All `Syssu Telemetry` colors (including `surface-container-lowest`), typography tokens, spacing tokens, transition tokens, and font-role aliases (`font-display`, `font-headline`, `font-title` → `Space Grotesk`; `font-body` → `Inter`; `font-label` → `Geist Mono`) are registered in `tailwind.config.ts` aligned with Stitch screen `node_4042589126666177263`.
2. **Tailwind `3.3.3` compatibility (`src/globals.css`):** Custom `@layer utilities` definitions provide `.text-balance` (`text-wrap: balance`) and `.text-pretty` (`text-wrap: pretty`) alongside `.material-symbols-outlined` and `.cosmic-grid-bg`.
3. **Fonts & icons (`src/pages/_document.tsx`):** `Space Grotesk`, `Inter`, `Geist Mono`, and `Material Symbols Outlined` are loaded via Google Fonts `<link>` tags in `_document.tsx` (`next@13.5.4` predates `Geist_Mono` in `next/font/google`).

## Local Fixes Applied After Stitch Export

The imported Stitch artifacts were patched locally so agents can copy markup and tokens safely without reproducing export defects:

- **`components/button.html`:** Added `hover:text-on-primary` to `button-accent` so hover contrast passes WCAG AA (`#FFFFFF` on `#7C3AED`, 5.70:1 vs the original `#041F12` on `#7C3AED`, 3.05:1); added `aria-hidden="true"` to the Material Symbols ligature `<span>` in `button-icon`; updated misleading template labels (`Default (Carbon)` / `Accent (Crimson)`) to match `Syssu Telemetry` (`Primary (Cosmic Violet)` / `Accent (Matrix Emerald)`).
- **`components/tabs.html`:** Added `border border-primary` to the active tab to prevent a `2px` layout shift when switching tabs; added `type="button"` to all `<button role="tab">` elements; added `hidden` `role="tabpanel"` elements for `panel-leadership`, `panel-automation`, and `panel-compliance` so `aria-controls` IDs are never dangling.
- **`components/table.html`:** Changed the header divider from `border-primary` to `border-outline` (`#3E4970`) to match `DESIGN.md`.
- **`components/typography.html`:** Updated sample experience text from `12 years` / `12+ YRS` to `14 years` / `14+ YRS` to match `DESIGN.md`.
- **`tokens.json`:** Normalized `tokens.colors`, `tokens.fontRoles`, `tokens.typography` (adding `display-lg-mobile` and `headline-lg-mobile`), `tokens.spacing`, `tokens.radius`, and `tokens.motion` to match `DESIGN.md` 1:1 and removed the colliding Stitch `surface.{light,dark}` block.
- **`DESIGN.md`:** Synced the Components list to the actual exported component IDs and replaced Stitch `@components/*.html` notation with standard relative Markdown links.
