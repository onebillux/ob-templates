# Colors

## Primary Lookup — color-map.json

**When Extract sees a Figma fill color, the first step is always:**

```
Figma hex/rgba → look up color-map.json → use token_tailwind class
```

File: `component-docs/design-tokens/color-map.json`

This is the single source of truth for Figma → Tailwind mapping. Never invent a color class — always look here first.

### Unmapped color rule

If a Figma color has no entry in `color-map.json`:
1. Check if it's a Tailwind default gray (see table below) — use the gray class directly
2. If still no match — emit the raw hex as an inline style and add an `extractionWarning`
3. Never silently drop the color or substitute a different token

---

## CSS Variables

Two files define the CSS custom properties. Both must be read together:

| Variable | Defined in | Value |
|---|---|---|
| `--primaryThemeColor` | `src/index.scss` `:root` | `240 80 40` (tenant-overridable) |
| `--fontSize` | `src/index.scss` `:root` | `0.9rem` |
| `--white` | `Base/colors.css` | `255 255 255` |
| `--black` | `Base/colors.css` | `52 55 71` |
| `--primary-bg` | `Base/colors.css` | `239 243 246` |
| `--secondary-bg` | `Base/colors.css` | `209 217 230` |
| `--text-base` | `Base/colors.css` | `58 64 67` |
| `--input-border-color` | `Base/colors.css` | `209 217 230` |
| `--link` | `Base/colors.css` | `0 51 153` |

> **`--base-bg-color` WARNING:** Referenced in `Component/backgroundColors.json` → `"base"` token and in `slider.scss` but **never defined** in any CSS file. Do not use `bg-base` — it will resolve to nothing. Use `bg-surface-primary` instead.

> **Theme mode variables** (`--base-light-100`, `--base-mode1-100`, `--base-mode2-100`, `--green`, `--red`, `--orange`, `--gray`) are **commented out** in `colors.css`. The `borderColors.json` tokens that reference them (`border-base-light`, `border-base-mode1`, etc.) will produce no output. Do not use these tokens.

All values are RGB space-separated so Tailwind alpha modifiers work: `rgb(var(--black) / 0.5)`.

---

## Background Colors

| Tailwind Class | CSS Variable | Hex | Usage |
|---|---|---|---|
| `bg-surface-primary` | `--primary-bg` | `#eff3f6` | Page/section background |
| `bg-surface-secondary` | `--secondary-bg` | `#d1d9e6` | Secondary surface |
| `bg-white` | `--white` | `#ffffff` | Card background |
| `bg-black` | `--black` | `#343747` | Dark surface |
| `bg-primary` | `--primaryThemeColor` | `#f05028` | Branding strip, active states |
| `bg-primary/5` | — | — | Input focus background |
| `bg-primary/10` | — | — | Table header tint |
| `bg-primary/25` | — | — | Nav hover |
| `bg-primary/40` | — | — | Active nav item |
| `bg-black/5` | — | — | Input default background |
| `bg-black-5` | `--black` | — | `rgba(52 55 71 / 0.05)` |
| `bg-black-10` | `--black` | — | Disabled state |
| `bg-black-50` | `--black` | — | Active tab |
| `bg-white-85` | `--white` | — | Semi-transparent overlay |

---

## Text Colors

| Tailwind Class | CSS Variable | Hex | Usage |
|---|---|---|---|
| `text-color-base` | `--text-base` | `#3a4043` | Default body text |
| `text-primary` | `--primaryThemeColor` | `#f05028` | Primary accent text |
| `text-white` | `--white` | `#ffffff` | On dark backgrounds |
| `text-black` | `--black` | `#343747` | Strong text |
| `text-link` | `--link` | `#003399` | Hyperlinks |
| `text-gray-700` | Tailwind default | `#374151` | Labels |
| `text-gray-800` | Tailwind default | `#1f2937` | Input text |
| `text-gray-900` | Tailwind default | `#111827` | Table cell text |

---

## Border Colors

| Tailwind Class | CSS Variable | Usage |
|---|---|---|
| `border-gray-300` | Tailwind default | Most common border (tables, cards, sections) |
| `border-gray-200` | Tailwind default | Lighter borders (table head cells) |
| `border-primary` | `--primaryThemeColor` | Primary accent border |
| `border-primary/60` | — | LeftNav hover border |
| `border-InputBorderColor` | `--input-border-color` | Form input borders |

---

## Tailwind Default Grays (no CSS variable — Tailwind only)

These are used heavily in the codebase but have no corresponding CSS custom property. Map Figma grays by closest value:

| Tailwind Class | Hex | Usage |
|---|---|---|
| `gray-100` | `#f3f4f6` | Lightest bg tint |
| `gray-200` | `#e5e7eb` | Table head cell borders |
| `gray-300` | `#d1d5db` | Standard borders (table, card, section) |
| `gray-400` | `#9ca3af` | Placeholder text, muted icons |
| `gray-500` | `#6b7280` | Secondary labels |
| `gray-600` | `#4b5563` | Subdued text |
| `gray-700` | `#374151` | Form labels |
| `gray-800` | `#1f2937` | Input text |
| `gray-900` | `#111827` | Table cell text, strong labels |
