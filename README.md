# OneBill Shell Starter

A minimal React starter for building new OneBill modules. Ships with:

- The **app shell**: `<MainNav>` (LeftNav), `<Header>`, `<Footer>`, routing root.
- The **OBDS component library** (`src/components/*`): ObButton, ObInput, ObForm, ObModal, ObSlider, ObAlert, ObSpinner, ObBadge, ObCheckbox, ObRadiobutton, ObToggle, ObDropdown, ObCard, ObSearch, Table, Table1, FlexBox, Tippy, and more.
- **Design tokens** (`src/assets/DesignTokens/`) + Tailwind config wired to them.
- **Shared hooks** (`src/CustomHooks/`): `useOpenState`, `usePermission`, `useFeature`, `useConfiguration`, `useEvent`, `useLocalSearch`, `useKeyPress`, `useService`, etc.
- **Utils** (`src/utils/`): `DateFormatter`, `AmountFormatterUtil`, `PhoneNumberFormatter`, `ObUtils`.
- **i18n**: `react-intl` + bundled `en_US.json` + `GlobalIntlProvider`.
- **component-docs/**: the figma-pipeline design-system docs (components, patterns, tokens, routing, architecture). Reference these when building a new feature.

## Getting started

```bash
yarn install
yarn dev      # starts Vite on http://localhost:3000
```

## Project layout

```
onebill-shell-starter/
├── component-docs/              # Design-system + pattern docs (read these first)
│   ├── components/              #   → OBDS component reference
│   ├── patterns/                #   → listing-page, create-update-page, service-hook, i18n, permissions, side-menu
│   └── design-tokens/           #   → colors, spacing, shadows, typography
├── src/
│   ├── App.jsx                  # Shell layout: MainNav + Header + content + Footer
│   ├── Root.jsx                 # IntlProvider + Router + UserContext + OperationStore
│   ├── main.jsx                 # Entry point, bootstraps user data, mounts <Main>
│   ├── GlobalIntlProvider.jsx
│   ├── index.scss
│   │
│   ├── components/
│   │   ├── Layout/              # ObLayout (tabs), LeftNav, useSideMenuData (stub)
│   │   ├── Header.jsx           # Shell top bar (minimal)
│   │   ├── Footer.jsx           # Shell footer
│   │   ├── OBDS/                # Design-system primitives (Form, Input, Select, TextArea, etc.)
│   │   ├── Button/, Badge/, Alert/, Modal/, Slider/, Table/, Table1/ ...
│   │   ├── obIcons/             # Heroicon wrappers + custom SVG icons
│   │   ├── SessionExpiry/       # Idle timeout popup + manager
│   │   └── index.jsx            # Barrel export for the common components
│   │
│   ├── Routes/
│   │   └── RootRouting.jsx      # Add your feature routes here
│   │
│   ├── CustomHooks/             # useOpenState, usePermission, useFeature, ...
│   ├── hooks/                   # useTranslation, useSessionService
│   ├── utils/                   # DateFormatter, AmountFormatterUtil, PhoneNumberFormatter, helper/ObUtils
│   │
│   ├── api/
│   │   ├── API.jsx              # axios base
│   │   └── auth/                # LoginService, UserService, useUserService
│   ├── services/                # SessionService
│   │
│   ├── DataStore/
│   │   ├── Context.jsx          # UserContext, OperationContext, + extension points
│   │   ├── DataContext.jsx
│   │   └── OperationStore.jsx   # Shell-wide operation state (fullscreen, toasts, settings)
│   │
│   ├── constants/               # CommonConstants, Constants, PermissionConstants, RouteConstants (stub)
│   ├── translations/
│   │   └── en_US.json
│   ├── assets/
│   │   └── DesignTokens/        # Base CSS + Tailwind component token JSON
│   └── styles/
│       └── flatpickr_theme.css
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.cjs
├── prettier.config.cjs
├── jsconfig.json
└── package.json
```

## First edits to make this your project

1. **`package.json`** → rename `name`, update `description`, bump `version` when ready.
2. **`index.html`** → set `<title>`.
3. **`src/constants/RouteConstants.jsx`** → add your feature route paths.
4. **`src/components/Layout/useSideMenuData.jsx`** → replace the placeholder with real menu entries.
5. **`src/Routes/RootRouting.jsx`** → mount your feature routing components.
6. **`src/components/Header.jsx`** → wire real help links, and (if you need them) port the QuickFinder/Proxy flows from `pricing-studio/src/components/Header.jsx`.

## Working with `component-docs`

The `component-docs/` folder is the **source of truth** for which OBDS primitive to use for a given design. Follow this loop:

1. Look up the Figma element in [`component-docs/components/index.md`](./component-docs/components/index.md) § 2 — the "Figma element → default component" map.
2. Open the specific component doc (e.g. [`ob-button.md`](./component-docs/components/ob-button.md)) for the canonical import, props, default skin, and override rules.
3. If a doc is missing detail, **fix the doc first** — then implement from the doc.

Common patterns (listing pages, create/update forms, permissions, i18n, service-hook) live in [`component-docs/patterns/`](./component-docs/patterns/).

## What was NOT copied from pricing-studio

This starter deliberately omits the feature code from pricing-studio so you start with a clean surface:

- `src/pricing/`, `src/ordermanagement/`, `src/ChannelManagment/`, `src/SystemAdmin/` (feature modules)
- `src/DataStore/ProductStore.jsx`, `ContractStore.jsx`, `CatalogStore.jsx`, `UsageRating/` (feature stores)
- `src/Routes/*` feature folders (Bundle, Discounts, Promotions, Rules, Services, SettlementPolicy, TaxConfiguration, UOM, UsageRating, Contract, Categories, CurrencyConversion, ChannelManagement, CatalogFilter, Configurations, View, Routing)
- `SettlementPolicyTab.jsx`, `DatePickerModal.jsx`
- `components/Proxy/` and `components/LocationSearch/` (pricing-dependent)
- `utils/helper/useCommonHelper.jsx` (pricing-dependent)
- Pricing-specific translations (`es_US.json`, `fr_CA.json`, `es_MX.json`, `order_en_US.json`)
- `Header.jsx` and `LeftNav.jsx` were **rewritten** to minimal shell versions (the originals were 60KB and 20KB respectively, hard-coded to the pricing surface).

If you need any of these, port them from [`pricing-studio`](../pricing-studio/) one at a time, keeping the component-docs contract intact.
