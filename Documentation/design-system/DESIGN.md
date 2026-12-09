---
name: 'Syssu Telemetry'
description: "A futuristic dark-mode, space-obsidian and Matrix-telemetry design system for Seldon Stone's QA leadership, test automation, and AI-assisted engineering portfolio."
---

## Overview

**Syssu Telemetry** is designed for `syssu.com`, the personal portfolio of Vernon "Seldon" Stone, a Senior QA Automation Engineer and QA Lead with over 14 years of experience. Built for engineering leaders, recruiters, and technical teams, the system blends deep-space obsidian surfaces with Matrix-emerald telemetry markers and electric cosmic-violet primary actions.

Everything is structured on crisp hairline-ruled grids with high-contrast starlight typography, letting Seldon's capabilities, selected repositories, career history, and AI-assisted testing workflow scan like an orbital command datasheet.

## Colors

The palette pairs deep-space obsidian grounds with cool telemetry slate borders, crisp starlight ink, electric cosmic violet (`#7C3AED`) for primary brand actions, and Matrix phosphor emerald (`#00E599`) for active telemetry, section indices, and high-visibility CTAs.

- **Surface & Telemetry Containers:** Deep-space obsidian (`#0A0D18`) forms the page ground, stepping to `#101424` (`surface-container-low`), `#14192C` (`surface-container`), and `#1C223B` (`surface-container-high`) for cards, studio plates, and interactive panels.
- **Primary (Cosmic Violet):** Electric violet `#7C3AED` with crisp white `#FFFFFF` (`on-primary`) for primary navigation actions and active filter tabs.
- **Accent (Matrix Emerald):** Phosphor emerald `#00E599` with deep obsidian `#041F12` (`on-accent`) for section indices, active status indicators, and primary hero CTAs.
- **Hairline Rules:** `#242C4A` (`outline-variant`) divides table rows, cards, and sections; `#3E4970` (`outline`) anchors table headers and active container frames.

```yaml
colors:
  primary: '#7C3AED'
  on-primary: '#FFFFFF'
  primary-container: '#5B21B6'
  on-primary-container: '#EDE9FE'
  accent: '#00E599'
  on-accent: '#041F12'
  accent-container: '#003822'
  on-accent-container: '#70FFBA'
  surface: '#0A0D18'
  surface-container-low: '#101424'
  surface-container: '#14192C'
  surface-container-high: '#1C223B'
  on-surface: '#E8ECFF'
  on-surface-variant: '#9CA6C9'
  outline: '#3E4970'
  outline-variant: '#242C4A'
  success: '#00E599'
  on-success: '#041F12'
  error: '#FF5449'
  on-error: '#000000'
```

## Typography

A disciplined two-family pairing balances futuristic geometric authority with technical precision. **Space Grotesk** in medium (`500`) weight sets display statements and section headings with tight negative tracking. **Geist Mono** in regular (`400`) and medium (`500`) weights carries body copy, numbered index labels, uppercase metadata, table values, and button labels.

```yaml
typography:
  display-lg:
    fontFamily: 'Space Grotesk'
    fontSize: 52px
    fontWeight: 500
    lineHeight: 56px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: 'Space Grotesk'
    fontSize: 34px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.6px
  headline-lg:
    fontFamily: 'Space Grotesk'
    fontSize: 34px
    fontWeight: 500
    lineHeight: 40px
    letterSpacing: -0.6px
  headline-lg-mobile:
    fontFamily: 'Space Grotesk'
    fontSize: 26px
    fontWeight: 500
    lineHeight: 31px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: 'Space Grotesk'
    fontSize: 24px
    fontWeight: 500
    lineHeight: 30px
    letterSpacing: -0.3px
  title-md:
    fontFamily: 'Space Grotesk'
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: 'Geist Mono'
    fontSize: 13px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  label-lg:
    fontFamily: 'Geist Mono'
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.8px
  label-sm:
    fontFamily: 'Geist Mono'
    fontSize: 11px
    fontWeight: 400
    lineHeight: 15px
    letterSpacing: 0.9px
```

## Layout & Spacing

Desktop layouts (`1280px`) anchor to a 12-column grid within a `1200px` max-width container and generous `32px` outer margins. Below the top telemetry bar, a 5:7 hero split pairs Seldon's framed portrait with his headline, bio, key metrics, and actions, followed by Capabilities, Selected Projects (2-column grid), Career History, and AI-Assisted Testing Approach + Contact. On mobile (`390px`), multi-column splits collapse cleanly into a single column with `20px` page margins.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  page-margin: 32px
  page-margin-mobile: 20px
```

## Elevation & Depth

The interface relies on crisp dark tonal steps (`#0A0D18` ground to `#14192C` surface-container) and `1px` structural borders (`outline-variant` and `outline`) rather than heavy drop shadows. Subtle cosmic radial gradients may illuminate the hero grid without reducing foreground text contrast.

## Shapes

Containers, cards, table rows, filter controls, and buttons use sharp `0px`–`2px` precision corners, preserving the disciplined architectural grid.

```yaml
rounded:
  none: 0px
  DEFAULT: 0px
  sm: 2px
  md: 2px
  lg: 2px
  full: 9999px
```

## Motion & Micro-interaction

Interactive feedback on navigation links, filter tabs, project cards, and buttons is crisp and immediate (`100ms`–`160ms`), shifting border, background, or accent indicator cleanly without layout movement.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  focus-ring:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
```

## Voice & Content Strategy

- **Tone of voice:** Direct, factual, and engineering-led. Prioritizes concrete scope, years of experience, and verifiable technical outcomes.
- **Capitalisation:** Sentence case for Space Grotesk display headlines; uppercase Geist Mono for index labels, table column headers, and button triggers.
- **Action labels:** Verb-led and specific (`Discuss a Role`, `Export as Resume`, `View Repository`).
- **Numbers & specs:** Use `tabular-nums` for years of experience (`14+ YRS`) and row/project indices (`01`–`05`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → [`components/button.html`](./components/button.html) — `button-primary`, `button-accent`, `button-secondary`, `button-primary-disabled`, `button-icon`, `button-with-icon`
- **Table** → [`components/table.html`](./components/table.html) — `table-standard`
- **Tabs** → [`components/tabs.html`](./components/tabs.html) — `tabs-horizontal`
- **Typography** → [`components/typography.html`](./components/typography.html) — `typography-display`, `typography-headline`, `typography-body`, `typography-label`, `typography-label-sm`
