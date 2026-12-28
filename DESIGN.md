# Design System — Marvin Chen

## Visual Direction
**Vercel / Linear precision**: monochrome, typographic, hairline-structured, and quiet. Content leads; chrome recedes. One chromatic accent—deepened Princeton orange—marks focus, active indicators, and interactive states without ever turning into decorative gradients or multi-color card rainbows.

## Palette & Contrast

All colors are stored as RGB channel triplets in `app/global.css` and exposed via Tailwind semantic utilities (`bg-canvas`, `text-ink`, `border-line`, etc.).

| Role | Light | Dark | Light Contrast | Dark Contrast | Usage |
|---|---|---|---|---|---|
| `canvas` | `#ffffff` | `#0b0b0d` | — | — | Page background |
| `surface` | `#faf8f5` | `#131317` | — | — | Warm-tinted raised / inset panels, form wells |
| `surface-2` | `#f3efe9` | `#1c1c22` | — | — | Subtle hover fills, neutral chips |
| `line` | `#eae6e0` | `#26262d` | — | — | 1px hairlines, section dividers |
| `line-strong` | `#d6d0c7` | `#383842` | — | — | Input borders, interactive hover hairlines |
| `ink` | `#171615` | `#f2f0ed` | 17.9:1 | 17.2:1 | Headings, primary labels, active nav |
| `body` | `#4d4a47` | `#a8a49f` | 8.5:1 | 8.1:1 | Body paragraphs |
| `muted` | `#6e6963` | `#8f8b87` | 5.2:1 | 6.0:1 | Dates, metadata, captions |
| `accent` | `#c2410c` | `#fb923c` | 5.18:1 | 8.69:1 | Primary CTAs, active nav, company/category highlights, focus rings |
| `on-accent` | `#ffffff` | `#0b0b0d` | 5.18:1 | 8.69:1 | Foreground text on accent buttons |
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
