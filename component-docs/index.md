# OneBill Pricing Studio - Component Documentation

> Component and pattern reference for the pricing-studio React module.
> Target: `reactjs/pricing-studio/src/`
> Styling: Tailwind CSS (NO prefix) + SCSS files with `ob-*` BEM-style class roots
> Fonts: Lato (sans), Lexend (display)

## Overview

- [Architecture](./architecture.md): App shell, layout pattern, fixed vs dynamic areas.
- [Design Tokens](./design-tokens/index.md): CSS variables, colors, spacing, shadows, border-radius.
- [Routing](./routing.md): Route structure, `RouteConstants`, and permission gating.

## Docs-First Usage Contract

Agents should reference these docs, not copy them into generated JSON.

- Start with [components/index.md](./components/index.md) to map a Figma element type to the default inbuilt component.
- Open the specific component doc only when that primitive is used; each component doc carries canonical import, props, default skin, Figma variant mapping, override guidance, and anti-patterns.
- Keep `architecture.json` compact: store `doc_file`, `usage_ref`, visual refs, and mapping refs. Do not embed full JSX trees, copied examples, or large prop schemas.
- If a component doc is missing usage details, fix the doc first, then implement from the doc.

## Components

### Layout & Navigation

- [ObLayout](./components/ob-layout.md): Tab layout system (Root, TabGroup, TabList, TabPanels, SubTabs, NeoTabs).
- [LeftNav](./components/left-nav.md): Collapsible sidebar navigation.
- [Header](./components/header.md): Top header with search, proxy, user menu.
- [Footer](./components/footer.md): Bottom footer with branding links.
- [FlexBox](./components/flexbox.md): CVA-based flex utility component.

### Data Display

- [Table1](./components/table1.md): CSS display:table component system.
- [ObCard](./components/ob-card.md): Card container component.
- [ObBadge](./components/ob-badge.md): Badge/status indicator component.
- [StatusBadge](./components/status-badge.md): Status badge CSS classes (Active, Inactive, etc).

### Form & Input

- [ObForm](./components/ob-form.md): Formik wrapper with neumorphic styling.
- [ObInput](./components/ob-input.md): Text input component.
- [ObSelect](./components/ob-select.md): Select dropdown component.
- [ObTextArea](./components/ob-textarea.md): Multi-line text input.
- [ObCheckbox](./components/ob-checkbox.md): Checkbox component.
- [ObRadiobutton](./components/ob-radiobutton.md): Radio button component.
- [ObToggle](./components/ob-toggle.md): Toggle switch component.

### Overlays & Feedback

- [ObModal](./components/ob-modal.md): Modal dialog component.
- [ObSlider](./components/ob-slider.md): Slide-out panel (drawer).
- [ObAlert](./components/ob-alert.md): Alert/notification component.
- [ObSpinner](./components/ob-spinner.md): Loading spinner.
- [ObDropdown](./components/ob-dropdown.md): Dropdown menu component.
- [Tippy](./components/tippy.md): Tooltip component.

### Utility

- [ObSearch](./components/ob-search.md): Search bar component.
- [ObButton](./components/ob-button.md): Button component.
- [ObPagination](./components/ob-pagination.md): Pagination component.

## Patterns

- [Pricing Studio Route/Layout Patterns](./patterns/pricing-studio-route-layout-patterns.md): RouteConstants-driven layout families and content block mapping.
- [Listing Page](./patterns/listing-page.md): Dashboard/listing page pattern.
- [Create/Update Page](./patterns/create-update-page.md): Form page pattern.
- [Service Hook](./patterns/service-hook.md): useService reducer pattern.
- [Permissions](./patterns/permissions.md): Permission/feature/config gating.
- [i18n](./patterns/i18n.md): Internationalization pattern.
- [Side Menu](./patterns/side-menu.md): Side menu data pattern.
