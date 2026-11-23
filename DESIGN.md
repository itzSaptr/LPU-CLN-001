---
name: LPU EcoClean Design System
description: Risograph editorial print system with tactile offset shadows and warm spot inks
colors:
  paper: "#F4F1EA"
  paper-deep: "#ECE8DD"
  surface: "#FFFFFF"
  surface-tint: "#FAF8F4"
  ink: "#1A1715"
  ink-muted: "#3D3830"
  ink-subtle: "#5C564C"
  ink-light: "#F4F1EA"
  black: "#000000"
  dark-surface: "#1E1B18"
  dark-paper: "#12100E"
  dark-paper-deep: "#181613"
  dark-tint: "#25221E"
  dark-base: "#0A0908"
  dark-nav: "#110F0E"
  dark-border: "#36322C"
  nav-text: "#D6D0C5"
  ochre-bright: "#E29E38"
  riso-red: "#B8321F"
  riso-red-soft: "#F9EAE7"
  riso-red-border: "#DF7A6A"
  riso-green: "#1E6E49"
  riso-green-soft: "#E8F3ED"
  riso-green-border: "#74B493"
  riso-green-hover: "#1E573C"
  riso-ochre: "#B87314"
  riso-ochre-soft: "#FBF2E3"
  riso-ochre-border: "#E0B066"
  riso-cobalt: "#235687"
  riso-cobalt-soft: "#E9F1F8"
  riso-cobalt-border: "#79A7D0"
  status-urgent-bg: "#FFF1E6"
  status-urgent-text: "#C05621"
  status-urgent-border: "#FBD38D"
  status-online: "#34D399"
  cobalt-light: "#A3CCF5"
  red-light: "#FFA596"
  green-deep: "#175739"
  dark-status-green-border: "#8DE0B5"
  dark-status-amber-border: "#F7D088"
  dark-status-red-bg: "#2D1506"
  dark-status-red-border: "#F7A85C"
  dark-status-red-text: "#6E320D"
typography:
  display:
    fontFamily: "DM Serif Display, Georgia, serif"
  body:
    fontFamily: "DM Sans, ui-sans-serif, system-ui, sans-serif"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
rounded:
  xs: "2px"
  sm: "3px"
  md: "4px"
  lg: "8px"
shadows:
  flat: "3px 3px 0 #1A1715"
  flat-sm: "2px 2px 0 #1A1715"
  flat-lg: "5px 5px 0 #1A1715"
---

# Design System

## Overview

LPU EcoClean adopts a **Risograph Editorial Print** design register. Rejecting generic corporate UI tropes (such as floating pastel blurs, generic card-in-card nesting, and gradient text), the interface honors the physical tactility of printed campus gazettes, university dispatch manifests, and stamped community registers.

Key principles:
- **Print Materiality:** Natural unbleached paper tone (`#F4F1EA`) with carbon-rich deep ink (`#1A1715`).
- **Tactile Depth:** Hard offset block shadows (`3px 3px 0 var(--border-ink)`) representing mechanical paper layers.
- **Micro-Interactions:** An ink-line expansion under form controls on `:focus-within` and circular expanding transitions on theme toggles.
- **Accessible Contrast:** All text meets WCAG AA standards (>= 4.5:1 ratio) in both light and night registers.

## Colors

### Light Palette (Editorial Day Register)
- **Paper Base (`--paper`):** `#F4F1EA` — Warm unbleached paper background.
- **Deep Paper (`--paper-deep`):** `#ECE8DD` — Secondary container and panel shading.
- **Surface (`--surface`):** `#FFFFFF` — Primary content card surface.
- **Primary Ink (`--ink`):** `#1A1715` — High-density carbon black for headlines and primary text.
- **Muted Ink (`--ink-muted`):** `#3D3830` — Secondary copy, metadata, and form labels.
- **Subtle Ink (`--ink-subtle`):** `#5C564C` — Auxiliary annotations and borders (>= 4.5:1 on light paper).

### Spot Inks
- **Forest Green (`--riso-green`):** `#1E6E49` — Resolved status, primary call-to-actions, brand accents.
- **Ochre Amber (`--riso-ochre`):** `#B87314` — Pending states, campus metadata tags, cautionary indicators.
- **Cobalt Blue (`--riso-cobalt`):** `#235687` — In-progress states, active filters, focus highlights.
- **Vermilion Red (`--riso-red`):** `#B8321F` — Urgent severity markers, validation alerts, selection highlights.

### Dark Palette (Risograph Night Register)
- **Night Paper (`--paper`):** `#12100E`
- **Night Surface (`--surface`):** `#1E1B18`
- **Light Ink (`--ink`):** `#F4F1EA`
- **Muted Ink (`--ink-muted`):** `#D1CBC0`
- **Subtle Ink (`--ink-subtle`):** `#A39D91`

## Typography

- **Display Face:** `DM Serif Display` — Applied to page titles, modal headers, and primary card titles (`font-weight: 800`).
- **Body Face:** `DM Sans` — Clean, geometric sans-serif for UI copy, forms, and general descriptions.
- **Mono Face:** `JetBrains Mono` — Applied to ticket reference codes (`LPU-CLN-xxx`), timestamps, tabular data, filter labels, and KPI numerals.
- **Hierarchy Rules:**
  - `h1`: 1.4rem – 1.8rem, `text-wrap: balance`, `letter-spacing: -0.02em`.
  - `h2`: 1.25rem – 1.35rem, `text-wrap: balance`.
  - Body text: Minimum `14px` (`0.875rem` – `0.9375rem`), `text-wrap: pretty`.
  - Functional labels & badges: Minimum `12px` (`0.75rem`), uppercase tracking `0.08em`.
  - Numeral formatting: `font-variant-numeric: tabular-nums lining-nums`.

## Layout

- **Container:** Maximum width `1320px`, centered with `24px` horizontal padding.
- **Student Layout:** Desktop two-column split (`1.15fr 1fr`) pairing the dispatch submission form with the live community registry. Stacks vertically at `<= 1080px`.
- **Admin Layout:** Full-width operations dashboard with 5 KPI summary cards, filter toolbar, dispatch triage table, and dual Canvas analytics charts.
- **Spacing Rhythm:** Structured spacing with generous separation above major headings (`24px` – `32px`) and tight proximity to following content (`8px` – `12px`).

## Elevation & Depth

- **Tactile Shadows:**
  - Standard card: `box-shadow: 3px 3px 0 var(--border-ink)`.
  - Compact element / row: `box-shadow: 2px 2px 0 var(--border-ink)`.
  - Hero login card: `box-shadow: 5px 5px 0 var(--border-ink)`.
- **Interaction Elevation:**
  - Buttons hover: `transform: translate(-1px, -1px)` with proportional shadow expansion.
  - Buttons active: `transform: translate(1px, 1px)` with shadow contraction.

## Shapes

- **Borders:** Consistent `1.5px` or `2px` solid ink borders across cards, buttons, and inputs.
- **Border Radius:** Subtle, restrained rounding:
  - Small elements (`--radius-sm`): `3px`.
  - Standard cards (`--radius`): `4px`.
  - Modals & dialogs (`--radius-lg`): `8px`.
- **Rule:** Never combine a thick accent border (e.g. `border-top: 4px`) with a rounded card corner.

## Components

- **Ink Field Container (`.ink-field-wrap`):** Form controls with a hidden underline that draws itself across (`scaleX(1)`) from the left when `:focus-within` is active.
- **Segmented Filter Bar (`.segmented-control`):** Print-style mechanical tab toggle with active button receiving a crisp inset border and micro-shadow.
- **Status Badges (`.badge`):** Color-coded spot ink chips with uppercase monospaced text and tactile borders.
- **Retina Canvas Charts:** Canvas elements rendered with `window.devicePixelRatio` scaling to eliminate raster blur on modern high-DPI displays.
- **Theme Toggle:** Circular ripple overlay dynamically calculated from click origin using `Math.hypot`.

## Do's and Don'ts

### Do
- Always use high-contrast tokens with >= 4.5:1 contrast against their rendered background.
- Use `tabular-nums` on all numbers, ticket IDs, and timestamps.
- Balance headings with `text-wrap: balance` to prevent orphan words.
- Provide clean empty states with recovery actions when searches or filters return zero items.
- Ensure all interactive elements meet the minimum 44×44px touch target guideline.

### Don't
- Don't use generic kicker/eyebrow labels above headings when the heading carries the meaning alone.
- Don't use emoji icons or low-resolution bitmaps; use crisp authored SVGs with uniform stroke width.
- Don't use gradient text or arbitrary glowing halos.
- Don't create static `<img>` tags with empty `src=""`.
