
# Listing Page Pattern

Dashboard / listing pages with a header strip, optional search + filters, a data table, and optional pagination.
**Default table: [Table](../components/table.md) from `@/components`.** (Table1 is the alternate for enclosed card grids — see bottom of this doc.)

---

## Page Shell (MANDATORY) — `ObLayout.Root` + single-title `TabList`

Every feature page in pricing-studio is wrapped in `ObLayout.Root` — that's what provides the white card frame (shadow + `rounded-lg` + `bg-surface-primary`) and the orange `branding-strip` with the **page title pill** at the top. A listing page with a title pill and back button MUST use this wrapper — otherwise the page renders as a bare body with no title and no card border, which is wrong for this module.

```
ObLayout.Root                                   ← card frame (shadow, rounded-lg, bg-surface-primary)
├── (optional) <ObButton variant="plainLink">   ← absolute-positioned Back on left of branding strip
│      + ChevronLeftIcon + _Back_
└── ObLayout.TabGroup selectedIndex={0}
    ├── ObLayout.TabList tabList={['FeatureName']}  ← orange branding strip with the page title pill
    └── ObLayout.TabPanels (body padding lives here)
        └── .ob-spacing                         ← space-y-6 between the blocks below
            ├── .section-header (or feature-specific header with tabs + actions)
            ├── ObSearch (optional)
            ├── filter row (optional)
            ├── Table (primary data grid)
            └── pagination (usually passed as Table's tableFooter prop)
```

**When to skip the wrapper:** only when the feature is a **sub-panel** nested inside a parent page that already renders its own `ObLayout.Root` + `TabList` (e.g. `CategoriesMainView` sits inside the Products module tab strip rendered upstream). If the Figma shows an orange branding strip with a title pill at the top of your page, you own the shell — do NOT assume a parent provides it.

**Single-title pattern (what renders the pill):** `<ObLayout.TabList tabList={['FeatureName']}>` renders one pill in the branding strip with label looked up from `_FeatureName_` i18n key. Precedents in the codebase:

| File | TabList value |
|------|---------------|
| `Contract/CreateUpdate/CreateUpdateContract.jsx` | `tabList={['Contract']}` |
| `Rules/RulesLeftPanel.jsx`                       | `tabList={['RulesCategory']}` |
| `Rules/RuleContentPanel.jsx`                     | `tabList={['ViewEdit']}` |
| `ContractMainView.jsx`                           | `tabList={contractsTab}` (dynamic — same shape) |

**Back button in the branding strip:** when Figma shows a `< Back` on the left of the orange strip, render it as an absolutely-positioned `ObButton variant="plainLink"` child of `ObLayout.Root` (not inside `TabList.children` — those render inside the dark pill container). Feature SCSS positions it:

```scss
.ob-<feature>__back {
  @apply absolute left-3 top-1.5 z-10 inline-flex items-center gap-1 !text-white;
}
```

**Body padding:** `ObLayout.TabPanels` has no default padding. Add `p-4` via className on `TabPanels` (or a BEM class on a feature SCSS rule) so the listing body doesn't touch the branding strip.

---

## Structure (body contents inside `ObLayout.TabPanels`)

```
ObLayout.TabPanels.ob-<feature>__panels (p-4)
└── .ob-spacing (space-y-6 between blocks)
    ├── .section-header       ← title + action buttons (create / export / help / …)
    ├── ObSearch (optional)
    ├── filter row (optional: selects / chips)
    ├── Table (primary data grid)
    └── pagination (usually passed as Table's tableFooter prop)
```

---

## Canonical example

```jsx
import { useState } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { ChevronLeftIcon, PlusIcon } from '@heroicons/react/20/solid';
import { useNavigate } from 'react-router';

import {
  ObButton,
  Table, TableHead, TableRowGroup, TableRow, TableCell,
} from '@/components';
import ObLayout from '@/components/Layout/ObLayout';
import ObSearch from '@/components/OBDS/CommonComponent/ObSearch';
import ObPagination from '@/components/Pagination/ObPagination';

const TITLE_TABS = ['MyFeature'];

const MyListingPage = ({ items, total, page, onPageChange }) => {
  const intl = useIntl();
  const navigate = useNavigate();
  const [searchString, setSearchString] = useState('');

  return (
    <ObLayout.Root className="ob-my-feature-layout">
      <ObButton
        variant="plainLink"
        className="ob-my-feature__back"
        onClick={() => navigate(-1)}
      >
        <ChevronLeftIcon className="h-4 w-4" aria-hidden="true" />
        <FormattedMessage id="_Back_" defaultMessage="Back" />
      </ObButton>
      <ObLayout.TabGroup selectedIndex={0}>
        <ObLayout.TabList tabList={TITLE_TABS} />
        <ObLayout.TabPanels className="ob-my-feature__panels">
          <div className="ob-spacing">
            {/* Section Header */}
            <div className="section-header">
        <h2 className="heading">
          <FormattedMessage id="_MyFeature_" defaultMessage="My Feature" />
        </h2>
        <div className="flex items-center gap-3">
          <ObButton variant="primary" onClick={onCreate}>
            <PlusIcon className="h-4 w-4" aria-hidden="true" />
            <FormattedMessage id="_Create_" defaultMessage="Create" />
          </ObButton>
        </div>
      </div>

      {/* Search */}
      <ObSearch
        searchString={searchString}
        setSearchString={setSearchString}
        placeholder={intl.formatMessage({ id: '_SearchItems_', defaultMessage: 'Search items' })}
      />

      {/* Table with pagination as footer slot */}
      <Table
        tableFooter={
          <ObPagination
            currentPage={page}
            totalRecords={total}
            onPageChange={onPageChange}
          />
        }
      >
        <TableHead>
          <TableCell>
            <FormattedMessage id="_Name_" defaultMessage="Name" />
          </TableCell>
          <TableCell>
            <FormattedMessage id="_Status_" defaultMessage="Status" />
          </TableCell>
          <TableCell className="text-center">
            <FormattedMessage id="_Actions_" defaultMessage="Actions" />
          </TableCell>
        </TableHead>
        <TableRowGroup>
          {items.map((item) => (
            <TableRow
              key={item.id}
              className={item.highlight ? 'is-highlighted' : undefined}
            >
              <TableCell>{item.name}</TableCell>
              <TableCell>
                <span className={`StatusBadge ${item.status}Status`}>
                  {item.status}
                </span>
              </TableCell>
              <TableCell className="text-center">
                <ObButton
                  variant="link"
                  onClick={() => onEdit(item.id)}
                  aria-label={intl.formatMessage({ id: '_Edit_', defaultMessage: 'Edit' })}
                >
                  <PencilSquareIcon className="h-4 w-4" aria-hidden="true" />
                </ObButton>
              </TableCell>
            </TableRow>
          ))}
        </TableRowGroup>
      </Table>
          </div>
        </ObLayout.TabPanels>
      </ObLayout.TabGroup>
    </ObLayout.Root>
  );
};
```

**Paired feature SCSS (required alongside the JSX above):**

```scss
.ob-my-feature-layout {
  .ob-my-feature__back {
    @apply absolute left-3 top-1.5 z-10 inline-flex items-center gap-1 !text-white;
  }
  .ob-my-feature__panels {
    @apply p-4;
  }
}
```

---

## Key utility classes

| Element | Class | Tailwind expansion |
|---------|-------|--------------------|
| Page spacing | `ob-spacing` | `space-y-6` |
| Section header | `section-header` | `flex items-center justify-between gap-4 border-b border-gray-300 py-3` |
| Title | `heading` | `text-base font-normal text-primary brightness-[.4]` |
| Sticky table footer | `FooterSticky` | `sticky bottom-0 rounded-b-lg border-t border-gray-300 bg-gray-300/10 p-4 backdrop-blur` |

---

## Tabs + table (filtered per-tab)

When the Figma shows tabs above the table (each filters the same grid):

```jsx
import ObLayout from '@/components/Layout/ObLayout';

<ObLayout.Root>
  <ObLayout.TabGroup selectedIndex={tabIndex} onChange={setTabIndex}>
    <ObLayout.SubTabList
      tabList={['Active', 'Inactive', 'Archived']}
      resultCount={filteredRows.length}
    />
    <ObLayout.TabPanels>
      {TAB_IDS.map((id) => (
        <ObLayout.TabPanel key={id}>
          <Table>…</Table>
        </ObLayout.TabPanel>
      ))}
    </ObLayout.TabPanels>
  </ObLayout.TabGroup>
</ObLayout.Root>
```

**Note on tab counts/dots.** `ObLayout.SubTabList` renders a single `resultCount` badge on the *active* tab only. If the Figma needs a per-tab count **or** a colored dot indicator per tab, wire `@headlessui/react` `Tab` directly and style with feature SCSS — see [ob-layout.md § When ObLayout tabs are not enough](../components/ob-layout.md).

---

## Alternate: Table1 for enclosed card grids

When the design shows a *card* with a bordered, rounded table inside (not a full-bleed listing), swap the table family only — structure is identical:

```jsx
import Table1 from '@/components/Table1/Table1';
import TableHead from '@/components/Table1/TableHead';
import TableRowGroup from '@/components/Table1/TableRowGroup';
import TableRow from '@/components/Table1/TableRow';
import TableCell from '@/components/Table1/TableCell';

<Table1>
  <TableHead>…</TableHead>
  <TableRowGroup>…</TableRowGroup>
</Table1>
```

See [components/table1.md](../components/table1.md) for the decision matrix.

---

## Split-pane listing pages (left-nav + content)

Some listing/editor pages have a **left category tree** alongside the main content. Two patterns exist:

**Pattern A — `Layout` with `pageLeftNav` (responsive collapse):**
```jsx
import Layout from '@/components/Layout';

<Layout pageLeftNav={<LeftNavContent />} leftNavClassName="!basis-4/12">
  <ObLayout.Root className="!basis-8/12">
    <ObLayout.TabGroup>
      <ObLayout.TabList tabList={['ContentPanel']} />
      <ObLayout.TabPanels>…</ObLayout.TabPanels>
    </ObLayout.TabGroup>
  </ObLayout.Root>
</Layout>
```
Precedent: `Rules/RulesMain.jsx`, `Products/Create/CreateProductMain.jsx`

**Pattern B — Sibling `ObLayout.Root` (always visible):**
```jsx
<div className="flex h-full gap-4">
  <ObLayout.Root className="!basis-1/5">
    <ObLayout.TabGroup>
      <ObLayout.TabList tabList={['Categories']} />
      <ObLayout.TabPanels>…left content…</ObLayout.TabPanels>
    </ObLayout.TabGroup>
  </ObLayout.Root>
  <ObLayout.Root className="!basis-3/5">
    <ObLayout.TabGroup>
      <ObLayout.TabList tabList={['Details']} />
      <ObLayout.TabPanels>…right content…</ObLayout.TabPanels>
    </ObLayout.TabGroup>
  </ObLayout.Root>
</div>
```
Precedent: `CatalogFilter/Create/CreateUpdateCatalogFilter.jsx`

**When to use which:**
- Use `Layout` (Pattern A) when the left panel should collapse on mobile (hamburger toggle)
- Use sibling `ObLayout.Root` (Pattern B) when both panels are always visible

---

## Checklist before you ship

- [ ] **Page shell is `ObLayout.Root` → `ObLayout.TabGroup` → `ObLayout.TabList tabList={[…]}` → `ObLayout.TabPanels`** — single-pill, multi-tab, or split-pane variant as appropriate. Unless the feature is explicitly a sub-panel nested under a parent that already renders its own shell.
- [ ] If Figma shows `< Back` on the left of the orange strip, an `ObButton variant="plainLink"` with `ChevronLeftIcon` is positioned absolutely over the branding strip (`navigate(-1)` onClick).
- [ ] `ObLayout.TabPanels` has body padding (e.g. `p-4` via className or a feature SCSS rule); the body itself is `<div className="ob-spacing">` — no `p-*` / `m-*` on the body.
- [ ] Section header uses `.section-header` + `h2.heading`.
- [ ] All buttons are `<ObButton>`, never native `<button>`.
- [ ] All icons come from `@heroicons/react/20/solid` (or `/24/solid`). No inline `<svg>`.
- [ ] Every visible string is `<FormattedMessage id="_Key_" defaultMessage="…" />` (with the underscore-wrapped key, never dot-notation).
- [ ] Table is `Table` (not `Table1`) unless the design explicitly shows a rounded card enclosure.
- [ ] Status columns use `<span className="StatusBadge …Status">`; colored pills use `<ObBadge variant="…">`.
- [ ] Row highlight applied via `className='is-highlighted'` on `<TableRow>` + feature SCSS rule.
- [ ] Pagination plugged into `<Table tableFooter={…}>`.
