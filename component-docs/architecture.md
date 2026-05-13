# Architecture

The pricing-studio app uses a **fixed shell layout** where only the content area changes per route.

## App Shell

```
App.jsx
├── <main class="flex min-h-screen gap-2 bg-surface-primary">
│   ├── <MainNav />                          ← Fixed left sidebar
│   └── <section class="main-content-panel"> ← ml-16 flex flex-1 flex-col
│       ├── <Header />                       ← Fixed top header
│       ├── <section id="content-section">   ← ONLY THIS CHANGES per route
│       │   └── <RootRouting />
│       └── <Footer />                       ← Fixed bottom footer
```

## Key Classes

| Area | Class | Resolved |
|------|-------|----------|
| Main wrapper | `flex min-h-screen gap-2 bg-surface-primary` | Full viewport, flex row |
| Content panel | `main-content-panel` → `ml-16 flex flex-1 flex-col bg-surface-primary` | Offset for sidebar |
| Content section | `main-container rounded-l-xl border border-r-0 border-gray-300 bg-primary/5 p-6` | Rounded left, 24px padding |
| Content background | `linear-gradient(62deg, #8ec5fc3b 0%, #e0c3fc6b 100%)` | Subtle blue-purple gradient |

## Critical Rule

> When generating new pages, ONLY generate content for inside `content-section`. Never regenerate Header, LeftNav, or Footer.

## Provider Hierarchy

```
Root.jsx
└── GlobalIntlProvider (react-intl)
    └── GlobalSearchContext.Provider
        └── AllIntegrationsContext.Provider
            └── BrowserRouter
                └── ObComponentProvider (locale, rounding, currency)
                    └── UserContext.Provider
                        └── OperarionStore (OperationContext)
                            └── App.jsx
                                └── ProductStore (ProductContext)
                                    └── Shell layout
```

## Context Stores

| Context | Purpose |
|---------|---------|
| `UserContext` | User data, branding, permissions, locale |
| `ProductContext` | Product/bundle state, metadata |
| `OperationContext` | UI operation state, proxy, navigation |
| `GlobalSearchContext` | Global search metadata |
| `AllIntegrationsContext` | Integration config state |
