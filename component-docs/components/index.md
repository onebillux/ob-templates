
# Component Docs — Master Index

Single-page map from Figma `ui-manifest.json` element types → **our inbuilt default components**.
Every entry below already exists in `reactjs/pricing-studio/src/` and ships with its own CSS.
**Never hand-roll a primitive that is listed here.**

## Agent Usage

Use this file as the compact lookup table from Figma element to OBDS primitive. Generated plans should cite the component doc (`doc_file`) and a short `usage_ref`; they should not paste full usage examples, prop tables, or JSX trees into `architecture.json`. The Code agent opens the cited doc for exact imports, props, variants, default skin, and override rules.

---

## 1. Canonical imports (the short list)

Most pages only need these 4 imports. All other primitives are deep-imports.

```jsx
import {
  ObButton,
  ObBadge,
  ObAlert,
  Table, TableHead, TableRowGroup, TableRow, TableCell,
} from '@/components';
```

Deep imports when needed:

```jsx
import ObLayout from '@/components/Layout/ObLayout';        // tabs
import Layout from '@/components/Layout';                   // left-nav + content split (pageLeftNav)
import ObSearch from '@/components/OBDS/CommonComponent/ObSearch';
import ObForm  from '@/components/OBDS/Form/Form';
import ObSelect from '@/components/OBDS/Select/ObSelect';
import ObSpinner from '@/components/Spinner/ObSpinner';
import FlexBox from '@/components/OBDS/FlexBox/FlexBox';
import { DeleteConfirmationModal } from '@/components/DeleteConfirmationModal';
import { ObPagination } from 'ob-ui-component-library';     // external package, NOT @/components
import Table1 from '@/components/Table1/Table1';            // card-enclosed variant only
import TableHead1 from '@/components/Table1/TableHead';
import TableRowGroup1 from '@/components/Table1/TableRowGroup';
import TableRow1 from '@/components/Table1/TableRow';
import TableCell1 from '@/components/Table1/TableCell';
```

Custom hooks:

```jsx
import { useOpenState, usePermission } from '@/CustomHooks';
import useDynamicTabs from '@/CustomHooks/useDynamicTabs';
```

Icons: **always** `@heroicons/react/20/solid` (never inline SVG).

i18n: `import { FormattedMessage } from 'react-intl';` with id `"_KeyName_"`.

---

## 2. Figma element → default component (authoritative map)

| Figma element (from ui-manifest `components[*].type`) | Default component (this repo) | Doc |
|---|---|---|
| `button` (primary / cta) | `<ObButton variant="primary">` | [ob-button.md](./ob-button.md) |
| `button` (secondary / outline) | `<ObButton variant="secondary">` | [ob-button.md](./ob-button.md) |
| `button` (danger) | `<ObButton variant="danger">` | [ob-button.md](./ob-button.md) |
| `helpLink`, text-only link with icon | `<ObButton variant="plainLink">` | [ob-button.md](./ob-button.md) |
| `backButton` | `<ObButton variant="plainLink">` + `ChevronLeftIcon` | [ob-button.md](./ob-button.md) |
| Icon-only action (row edit / row delete) | `<ObButton variant="link">` + heroicon | [ob-button.md](./ob-button.md) |
| `input` (text / email / number / search) | `<ObInput>` | [ob-input.md](./ob-input.md) |
| `searchbar` / `globalSearch` | `<ObSearch searchString setSearchString>` | [ob-search.md](./ob-search.md) |
| `select` / `dropdown` (native options) | `<ObSelect>` inside `<ObForm>` | [ob-select.md](./ob-select.md) |
| `dropdown` (menu of actions) | `<ObDropdown>` + `<ObDropdownItem>` | [ob-dropdown.md](./ob-dropdown.md) |
| `checkbox` | `<ObCheckbox>` | [ob-checkbox.md](./ob-checkbox.md) |
| `radioButton` | `<ObRadiobutton>` | [ob-radiobutton.md](./ob-radiobutton.md) |
| `toggle` / `switch` | `<ObToggle>` | [ob-toggle.md](./ob-toggle.md) |
| `badge` (colored pill with label) | `<ObBadge variant="primary\|secondary\|success\|danger\|warning">` | [ob-badge.md](./ob-badge.md) |
| `statusPill` (Active / Inactive / Expired / YetToStart) | `<span className="StatusBadge ActiveStatus">` (CSS-only) | [status-badge.md](./status-badge.md) |
| `tabs` (main branding strip, pills) | `<ObLayout.Root>` + `<ObLayout.TabList>` | [ob-layout.md](./ob-layout.md) |
| `tabs` (underline, simple sub-nav, active count badge) | `<ObLayout.SubTabList tabList resultCount>` | [ob-layout.md](./ob-layout.md) |
| `tabs` (pill-style "neo") | `<ObLayout.NeoTabList>` | [ob-layout.md](./ob-layout.md) |
| `tabs` (per-tab count **and** dot indicator — NOT covered by ObLayout) | direct `<Tab>` from `@headlessui/react` with custom render | [ob-layout.md](./ob-layout.md) § "When ObLayout tabs are not enough" |
| `table` (listing / dashboard, full-width, horizontal scroll) | **`Table` family from `@/components`** | [table.md](./table.md) |
| `table` (enclosed card with rounded corners + shadow) | **`Table1` family from `@/components/Table1/`** | [table1.md](./table1.md) |
| `card` / grouped container | `<ObCard1>` | [ob-card.md](./ob-card.md) |
| `modal` / dialog | `<ObModal>` | [ob-modal.md](./ob-modal.md) |
| `drawer` / side panel | `<ObSlider>` | [ob-slider.md](./ob-slider.md) |
| `alert` / toast inline | `<ObAlert>` | [ob-alert.md](./ob-alert.md) |
| `spinner` / loading indicator | `<ObSpinner>` | [ob-spinner.md](./ob-spinner.md) |
| `pagination` | `<ObPagination>` | [ob-pagination.md](./ob-pagination.md) |
| `tooltip` | `Tippy` (`@tippyjs/react`) | [tippy.md](./tippy.md) |
| `formField` (label + input + helpText/error) | `<ObForm label required>` wrapper | [ob-form.md](./ob-form.md) |
| `textarea` | `<ObTextarea>` | [ob-textarea.md](./ob-textarea.md) |
| `flexRow` / `flexCol` / alignment wrapper | `<FlexBox>` | [flexbox.md](./flexbox.md) |
| `deleteConfirmation` / confirm-before-delete | `<DeleteConfirmationModal>` | — (from `@/components/DeleteConfirmationModal`) |
| `leftNavSplit` / left-nav + content layout | `<Layout pageLeftNav={…}>` | [ob-layout.md](./ob-layout.md) § Layout wrapper |

---

## 3. Tables — pick the right one

Both table families are `display:table` div-based (not native `<table>`).
They are **NOT interchangeable**: header background, corners, shadow, and wrapper behavior differ.

| Aspect | `Table` (`@/components`) | `Table1` (`@/components/Table1/`) |
|---|---|---|
| Canonical use | **Listing pages / dashboards** (the default) | **Enclosed card views** (policy detail, nested grids) |
| Wrapper class | `obds-table-wrap` inside `.ob-table-list-wrapper` | `obds-table1-wrap` |
| Outer shadow / border | none — flat, full-bleed | `rounded-xl border border-gray-300 shadow-lg` |
| Rounded corners | none | yes (`first:rounded-tl-xl`, `last:rounded-tr-xl`, last-row `first:rounded-bl-xl`) |
| Header background | `bg-primary/20` | `bg-primary/10` |
| Cell padding | `p-2.5` | `py-2 pl-4 pr-3` |
| Horizontal scroll built-in | ✅ `.ob-table-list-wrapper` (`overflow-x-auto`, `w-[calc(100vw-10rem)]`) | ❌ (add your own if needed) |
| Footer slot | ✅ `tableFooter` prop | ❌ |
| Barrel export at `@/components` | ✅ (`Table`, `TableHead`, `TableRow`, `TableRowGroup`, `TableCell`) | ❌ (deep-import only) |
| Used by | `pricing/pages/*/ListView.jsx`, products listing, commission policy list | Compact card grids, nested breakdown tables |

**Rule of thumb.** If the Figma element is a *listing* in a top-level page (filters + rows + maybe footer), use `Table`. If it's a *small enclosed grid* inside a card/modal/drawer with visible rounded corners and a card border, use `Table1`.

**Why two exist.** They evolved at different times. `Table` became the barrel-exported default; `Table1` stayed for enclosed card contexts where the rounded shell looks right.

---

## 4. Inputs — pick the right one

| Figma element | Default component | Notes |
|---|---|---|
| Bare text/number/email/password field | `<ObInput>` | Provided by `@/components` barrel. Supports `prefixElement`, `suffixElement`, `size`, `errorMessage`, `helpText`, `successMessage`, `clear`, `label`. |
| Search bar (with slash shortcut + clear) | `<ObSearch searchString={s} setSearchString={setS} />` | Controlled. `slashNotRequired` to hide the `/` hint. Wraps `ObInput` with search icon prefix. |
| Label + input + help text + error | `<ObForm label={...} required>{children}</ObForm>` | Neumorphic wrapper; gives `h-[2.2rem]`, `shadow-input`, and focus ring to the enclosed input. |
| Native select | `<ObSelect>` inside `<ObForm>` | For small fixed option lists. |
| Rich searchable select | `<ObDropdown>` + `<ObDropdownItem>` | For dynamic menus. |

---

## 5. Not-a-component — shell pieces you must NOT regenerate

These exist in the running app and are injected by the shell. Referring to them in a plan is fine; re-creating them in a feature page is forbidden.

- [Header](./header.md) — top app bar (QuickFinder, proxy login, user menu, help, feedback)
- [LeftNav](./left-nav.md) — primary module navigation
- [Footer](./footer.md) — app footer
- Shell `#content-section` — already provides `p-6`; page root must **not** re-pad

---

## 6. Styling contract (every plan must obey)

- **Use Tailwind utilities first** (no prefix). Never hardcode hex — resolve via [design-tokens/color-map.json](../design-tokens/color-map.json).
- Feature-local SCSS only for things the token system can't express (e.g., `is-highlighted` row, deep child overrides).
- BEM for SCSS blocks: `.ob-<feature>__<element>--<modifier>`.
- All user-facing strings go through `<FormattedMessage id="_Key_" defaultMessage="…" />`.
- All icons come from `@heroicons/react/20/solid` (or `/24/solid` when the design calls for 24px) — **never** inline SVG.

---

## 7. Where each doc lives

- Components: `component-docs/components/*.md` (this folder)
- Patterns: [component-docs/patterns/](../patterns/) — listing-page, create-update-page, i18n, permissions, service-hook, side-menu
- Design tokens: [component-docs/design-tokens/](../design-tokens/) — colors, spacing, border-radius, shadows, typography

---

## 8. FAQ — "How do I know a component's default color / skin?"

Short answer: **read the component's doc in this folder. Every component doc carries a "Default skin" table with the exact colors each variant paints, so you never open the SCSS.**

### The 3-layer lookup (docs-first)

1. **Docs layer** (always start here)
   Open [`components/<name>.md`](./) → the "Default skin" table lists `Background`, `Text color`, `Border`, `Shadow`, `Hover` per `variant`/`size`. That IS the contract.

2. **Token layer** (when the doc says `bg-primary` / `text-link` and you want to know what color that actually is)
   [`design-tokens/colors.md`](../design-tokens/colors.md) + [`design-tokens/color-map.json`](../design-tokens/color-map.json) — maps Tailwind tokens (`bg-primary`, `text-color-base`, …) to the real hex / CSS var.

3. **Source layer** (only when you suspect the doc is wrong)
   `src/components/<Name>/_<name>.scss`. If you find a mismatch, **fix the doc** — don't leave the source as the only truth.

### Example — "I want the Create Policy button green, but the default is orange"

Walk through it:

1. Figma element = primary CTA → [`components/index.md`](./index.md) § 2 → `<ObButton variant="primary">`.
2. Open [`components/ob-button.md`](./ob-button.md) § **Default skin** → `variant="primary"` paints `bg-primary` (brand orange) + primary shadow. Confirmed — no guessing.
3. The design asks for green. Pick from [ob-button.md § "Overriding the default color"](./ob-button.md#overriding-the-default-color-the-i-want-create-policy-green-question):
   - **Option 1** (preferred): stop and ask — is the design-system rule changing, or is this page bending it? If the system is changing, propose the change globally rather than per-page.
   - **Option 2**: `<ObButton variant="custom" className="ob-btn bg-green-600 text-white shadow-md shadow-green-600/50 hover:enabled:bg-green-700">Create Policy</ObButton>` — keeps the shape (`ob-btn`), swaps only the palette.
   - **Option 3**: if "green" is semantic (success / go), use a semantic variant on whichever component exposes one (e.g. `ObBadge variant="success"`). `ObButton` does not ship a `success` variant today — adding one is a design-system PR, not a per-feature override.

### What every component doc in this folder MUST contain

Use this checklist when auditing/creating a component doc:

- [ ] **Canonical import** (barrel or deep import, with exact path).
- [ ] **Props table** (all real props — not fictional).
- [ ] **Default skin table** — `variant`/`size` → actual colors / shadows / shape utilities, lifted from the SCSS source so it's verifiable.
- [ ] **Figma element → variant** cheat-sheet.
- [ ] **Overriding the default** — at least one worked example of `variant="custom"` + Tailwind, so feature authors don't fork the component.
- [ ] **Anti-patterns** — explicit "don't do X, Y, Z".

If a doc is missing any of these, treat it as a bug in the doc and fix it **before** writing code against it.
