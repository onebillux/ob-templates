# Pricing Studio Route + Layout Patterns

Use this doc before converting Figma layers into `layout_blueprint` and `content_blueprint`.

The target app already has route-family conventions. A Figma screen should first be matched to one of these families, then mapped to documented components.

## Source Of Truth

- Route map: `src/constants/RouteConstants.jsx`
- Root routing: `src/Routes/RootRouting.jsx`
- Layout docs: `component-docs/components/ob-layout.md`
- Component map: `component-docs/components/index.md`
- Reusable chrome: `component-docs/patterns/feature-precedent-reuse.md`
- Precedent signatures: `component-docs/patterns/precedent-catalog.json`

## Route Families

| Family | Route Shape | Common UI Shape | Pattern Id |
|---|---|---|---|
| Catalog filter | `CATALOG_FILTER.MAIN`, `CREATE`, `LISTING`, `UPDATE` | listing page or create/update form | `listing-page` / `create-update-form` |
| Contract | `CONTRACT.MAIN`, `CREATE`, `LISTING`, `UPDATE` | listing + create/update details | `listing-page` / `create-update-form` |
| Product / Bundle | `PRODUCT.*`, `BUNDLES.*`, `TABS` | left nav + multi-step content | `product-create-shell` |
| Rules | `RULES.MAIN` | left accordion + right rule/card editor | `rules-split-editor` |
| Promotions / Discount rules | `PROMOTIONS.MAIN`, discount-like routes | rule editor, cards, filters, modals/sliders | `rules-split-editor` or `listing-page` |
| Channel management | `CHANNELMANAGEMENT.*` | account listing, detail panels, create/edit flows | `listing-page` / `create-update-form` |
| Settlement / Channel settings | `SETTLEMENT_POLICY.*`, `CHANNEL_SETTINGS.*` | tabbed settings/listing pages | `listing-page` |
| Rating engine | `RATING_ENGINE.*` | nested rules/listing/config pages | `listing-page` / `rules-split-editor` |
| Currency conversion | `CURRENCY_CONVERSION.*` | ObLayout listing with toolbar, modals/sliders | `listing-page` |
| Modal / slider only | no unique route or child overlay | parent page + `ObModal`/`ObSlider` | `overlay-child` |

## Pattern Ids

### `listing-page`

Use when Figma shows a top-level list, table, grid, dashboard, or settings list.

Typical implementation:

- `ObLayout.Root`
- `ObLayout.TabGroup`
- `ObLayout.TabList`
- optional `ObLayout.SubTabList`
- toolbar actions/search
- `Table` or repeated cards/list rows
- empty/loading states
- optional listing footer/pagination

Representative files:

- `src/pricing/pages/CatalogFilter/View/CatalogFilterMainView.jsx`
- `src/pricing/pages/CurrencyConversion/CurrencyConversionMainView.jsx`
- `src/pricing/pages/Products/View/ListingMainView.jsx`

Manifest hints:

```json
{
  "pattern_source": { "id": "listing-page" },
  "layouts": [
    {
      "pattern": "oblayout-multi-tab",
      "props": { "tabList": ["CatalogFilter"] },
      "content_blueprint": [
        { "kind": "toolbar" },
        { "kind": "table" }
      ]
    }
  ]
}
```

### `create-update-form`

Use when Figma shows a create/edit page with fields, validation, and save/cancel actions.

Typical implementation:

- `ObLayout.Root`
- optional back button on title strip
- `Formik`
- `ObForm` wrappers around `ObInput`, `ObSelect`, `ObCheckbox`, `ObTextArea`, etc.
- `StickyFooter` with cancel/save actions
- `ObModal`/`DeleteConfirmationModal` when needed

Representative files:

- `src/pricing/pages/CatalogFilter/Create/CreateUpdateCatalogFilter/CreateUpdateCatalogFilter.jsx`
- `src/pricing/pages/Contract/CreateUpdate/CreateUpdateContract.jsx`

Manifest hints:

```json
{
  "pattern_source": { "id": "create-update-form" },
  "layouts": [
    {
      "pattern": "oblayout-single-title",
      "props": { "tabList": ["CatalogFilter"], "hasBackButton": true },
      "content_blueprint": [
        { "kind": "form" },
        { "kind": "modal" }
      ]
    }
  ]
}
```

### `product-create-shell`

Use when Figma shows a multi-step product/bundle flow with a feature-local left nav and changing content panel.

Typical implementation:

- `Layout pageLeftNav={...}`
- left nav component
- nested route/content panel
- multiple tab groups or step sections

Representative files:

- `src/pricing/pages/Products/Create/CreateProductMain.jsx`
- `src/pricing/pages/Bundles/View/BundleMainView.jsx`

Manifest hints:

```json
{
  "pattern_source": { "id": "product-create-shell" },
  "layouts": [
    {
      "pattern": "layout-left-nav-content",
      "props": { "needsLayoutWrapper": true },
      "content_blueprint": [
        { "kind": "tabs-body" },
        { "kind": "form" }
      ]
    }
  ]
}
```

### `rules-split-editor`

Use when Figma shows a left accordion/category panel and a right rule editor with cards, criteria, actions, OR separators, version strip, or footer actions.

Typical implementation:

- `Layout pageLeftNav={...}`
- left `ObLayout.Root` with `TabList`
- right `ObLayout.Root` with `TabList`
- category accordion/list in left panel
- toolbar and version strip in right panel
- repeated rule cards in right panel
- OR separators between rule cards
- footer action bar
- version history as `ObSlider`

Representative files:

- `src/pricing/pages/Rules/RulesMain.jsx`
- `src/pricing/pages/Rules/RulesLeftPanel.jsx`
- `src/pricing/pages/Rules/RuleContentPanel.jsx`
- `src/pricing/pages/Rules/RuleReadViewDragable.jsx`
- `src/pricing/pages/Rules/common/Ruleview.scss`

Manifest hints:

```json
{
  "pattern_source": {
    "id": "rules-split-editor",
    "source_files": [
      "src/pricing/pages/Rules/RulesMain.jsx",
      "src/pricing/pages/Rules/RulesLeftPanel.jsx",
      "src/pricing/pages/Rules/RuleContentPanel.jsx"
    ],
    "route_family": "RULES"
  },
  "layouts": [
    {
      "id": "shell",
      "pattern": "layout-left-nav-content",
      "props": { "leftNavClassName": "!basis-4/12" },
      "regions": { "leftNav": "nodeRef", "rightPanel": "nodeRef" }
    },
    {
      "id": "leftPanel",
      "pattern": "oblayout-single-title",
      "props": { "tabList": ["RulesCategory"] },
      "content_blueprint": [
        { "kind": "accordion", "component_hint": "category accordion" }
      ]
    },
    {
      "id": "rightPanel",
      "pattern": "oblayout-multi-tab",
      "props": { "tabList": ["Label", "Label"] },
      "content_blueprint": [
        { "kind": "toolbar" },
        { "kind": "toolbar", "id": "versionStrip" },
        { "kind": "card-list", "item_pattern": { "kind": "rule-card" } }
      ]
    }
  ]
}
```

## Content Block Mapping

After the route/layout family is selected, classify each visible direct child in the body:

| Figma content | `content_blueprint.kind` | Preferred component/doc |
|---|---|---|
| search/filter/action row | `toolbar` | `ob-search.md`, `ob-select.md`, `ob-dropdown.md`, `ob-button.md` |
| repeated rows with columns | `table` | `table.md` / `table1.md` |
| labeled fields | `form` | `ob-form.md` and field docs |
| single panel/card | `card` | `ob-card.md` |
| repeated cards/rules | `card-list` | `ob-card.md`, `feature-precedent-reuse.md` |
| left category list with expand/collapse | `accordion` | `ob-layout.md`, local precedent |
| tab panel body | `tabs-body` | `ob-layout.md` |
| modal overlay | `modal` | `ob-modal.md` |
| slide-out overlay | `drawer` | `ob-slider.md` |
| pagination controls | `pagination` | `ob-pagination.md` |

Each content block must include `nodeRef`, `doc_file`, `component_hint`, `props`, and `screenshot_region`.

## Extraction Rules

- Match visible structure first. Text/route names are secondary.
- Prefer existing route family patterns over inventing a new shell.
- Do not copy service hooks or backend wiring into Extract output.
- Use `pattern_source` as a guide for Code; Code still uses component docs for exact imports and props.
- If no existing family fits, set `pattern_source.id = "none"` and explain the mismatch.
