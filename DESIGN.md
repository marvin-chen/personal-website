# Design System — Marvin Chen

## Visual Direction
**Vercel / Linear precision**: monochrome, typographic, hairline-structured, and quiet. Content leads; chrome recedes. One chromatic accent—deepened Princeton orange—marks focus, active indicators, and interactive states without ever turning into decorative gradients or multi-color card rainbows.

## Palette & Contrast

All colors are stored as RGB channel triplets in `app/global.css` and exposed via Tailwind semantic utilities (`bg-canvas`, `text-ink`, `border-line`, etc.).

| Role | Light | Dark | Light Contrast | Dark Contrast | Usage |
|---|---|---|---|---|---|
| `canvas` | `#ffffff` | `#0a0a0a` | — | — | Page background |
| `surface` | `#fafafa` | `#111111` | — | — | Inset panels, code blocks, form wells |
| `surface-2` | `#f4f4f5` | `#1a1a1a` | — | — | Subtle hover fills, neutral chips |
| `line` | `#e8e8e8` | `#232323` | — | — | 1px hairlines, section dividers |
| `line-strong` | `#d4d4d4` | `#333333` | — | — | Input borders, interactive hover hairlines |
| `ink` | `#171717` | `#ededed` | 17.9:1 | 16.9:1 | Headings, primary labels, active nav |
| `body` | `#4d4d4d` | `#a1a1a1` | 8.5:1 | 7.7:1 | Body paragraphs |
| `muted` | `#6b6b6b` | `#8f8f8f` | 5.3:1 | 6.1:1 | Dates, metadata, captions |
| `accent` | `#b45309` | `#f5891f` | 5.0:1 | 8.0:1 | Focus rings, selection, active accents |
| `danger` | `#b91c1c` | `#f87171` | 6.5:1 | 7.3:1 | Validation and form errors |
| `success` | `#15803d` | `#4ade80` | 5.1:1 | 11.4:1 | Confirmation states |

## Typography
- **Primary**: `Geist Sans` (`--font-geist-sans`) — one typeface for display, headings, and body. No Google Font `@import`.
- **Mono**: `Geist Mono` (`--font-geist-mono`) — reserved for code, tabular dates/metrics, and technical identifiers.
- **Type Scale**:
  - `display`: 44px / 48px, weight 600, tracking `-0.035em`
  - `title`: 28px / 34px, weight 600, tracking `-0.028em`
  - `heading`: 20px / 28px, weight 600, tracking `-0.02em`
  - `lead`: 18px / 28px, weight 400, tracking `-0.014em`
  - `body`: 16px / 26px, weight 400, tracking `-0.011em`
  - `small`: 14px / 22px, weight 400, tracking `-0.005em`
  - `meta`: 13px / 20px, weight 400
  - `caption`: 12px / 16px, weight 400

## Layout & Spacing
- Reading column: `44rem` (`704px`) centered with `1.5rem` horizontal gutters (`--page-width`, `--gutter`).
- Section rhythm: `5rem` (`80px`) vertical separation (`--space-section`).
- Left-aligned typographic rhythm across all pages; hairline borders (`1px solid rgb(var(--line))`) instead of heavy drop shadows.
- Radii: `6px` (`rounded-control`) for buttons/inputs/chips, `12px` (`rounded-card`) for panels and media frames.

## Guardrails
- No gradient text or gradient-wash CTA banners.
- No multi-color per-item badges or emojis standing in for icons.
- No `hover:shadow-lg` on non-interactive containers.
- Respect `prefers-reduced-motion` for all transitions and reveals.
