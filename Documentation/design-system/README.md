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

## Tailwind & Font Prerequisites

The current repository still uses legacy styling (`tailwind.config.ts`, `src/globals.css`, `src/pages/_document.tsx`) that predates `Syssu Telemetry`. Before using sticker-sheet utility classes in components, complete these setup steps:

1. **Map semantic tokens into `tailwind.config.ts`:**
   - Currently `tailwind.config.ts` maps `primary` to `colors.slate[50]` (`#f8fafc`) and defines none of the `Syssu Telemetry` utilities (`bg-surface`, `bg-surface-container-*`, `bg-accent`, `border-outline`, `border-outline-variant`, `px-lg`, `py-md`, `text-display-lg`, `duration-state-change`, `ease-state-change`, or `font-*` roles). Copying sticker-sheet classes before updating `tailwind.config.ts` will render `bg-primary` off-white and silently drop custom utilities.
   - Register these implicit font-role aliases used by the sticker sheets (`tokens.fontRoles` in `tokens.json`):
     - `font-display`, `font-headline`, `font-title` → `Space Grotesk`
     - `font-body`, `font-label` → `Geist Mono`
2. **Tailwind `3.3.3` compatibility (`text-balance` / `text-pretty`):**
   - `yarn.lock` currently pins `tailwindcss@3.3.3`, which does **not** include `text-balance` or `text-pretty` (added in Tailwind v3.4.0 and referenced in `components/typography.html`). Either upgrade Tailwind to `>=3.4`, define custom CSS utilities (`text-wrap: balance` / `text-wrap: pretty`), or omit those classes until upgraded.
3. **Load required fonts & icons:**
   - Neither **Space Grotesk** (`500`), **Geist Mono** (`400`, `500`), nor **Material Symbols Outlined** is loaded yet in `src/pages/_document.tsx` or `src/pages/_app.tsx`.
   - `next@13.5.4` predates `Geist_Mono` in `next/font/google`, so load fonts via Google Fonts `<link>` tags in `_document.tsx`, the `geist` package, or `next/font/local`.

## Local Fixes Applied After Stitch Export

The imported Stitch artifacts were patched locally so agents can copy markup and tokens safely without reproducing export defects:

- **`components/button.html`:** Added `hover:text-on-primary` to `button-accent` so hover contrast passes WCAG AA (`#FFFFFF` on `#7C3AED`, 5.70:1 vs the original `#041F12` on `#7C3AED`, 3.05:1); added `aria-hidden="true"` to the Material Symbols ligature `<span>` in `button-icon`; updated misleading template labels (`Default (Carbon)` / `Accent (Crimson)`) to match `Syssu Telemetry` (`Primary (Cosmic Violet)` / `Accent (Matrix Emerald)`).
- **`components/tabs.html`:** Added `border border-primary` to the active tab to prevent a `2px` layout shift when switching tabs; added `type="button"` to all `<button role="tab">` elements; added `hidden` `role="tabpanel"` elements for `panel-leadership`, `panel-automation`, and `panel-compliance` so `aria-controls` IDs are never dangling.
- **`components/table.html`:** Changed the header divider from `border-primary` to `border-outline` (`#3E4970`) to match `DESIGN.md`.
- **`components/typography.html`:** Updated sample experience text from `12 years` / `12+ YRS` to `14 years` / `14+ YRS` to match `DESIGN.md`.
- **`tokens.json`:** Normalized `tokens.colors`, `tokens.fontRoles`, `tokens.typography` (adding `display-lg-mobile` and `headline-lg-mobile`), `tokens.spacing`, `tokens.radius`, and `tokens.motion` to match `DESIGN.md` 1:1 and removed the colliding Stitch `surface.{light,dark}` block.
- **`DESIGN.md`:** Synced the Components list to the actual exported component IDs and replaced Stitch `@components/*.html` notation with standard relative Markdown links.
