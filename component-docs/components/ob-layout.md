# ObLayout

import ObLayout from '@/components/Layout/ObLayout';
Source: src/components/Layout/ObLayout.jsx
Rule: Every feature page opens with ObLayout.Root. It provides the card frame, branding strip, and tab system.
Reference precedent: `reactjs/pricing-studio/src/pricing/pages/Products/View/ListingMainView.jsx`

---

## Composition

  ObLayout.Root              ← card frame (rounded-lg, bg-surface-primary, box-shadow, position: relative)
  ├── overlay siblings       ← Clone/Delete/ProductLink/Slider/Export modals mounted near top-level, not inside TabList
  └── ObLayout.TabGroup      ← headlessui Tab.Group (selectedIndex + onChange for controlled tabs)
      ├── ObLayout.TabList   ← orange branding strip with pill tabs (main page-level tabs)
      ├── ObLayout.SubTabList ← underline-style sub-tabs (filter/status tabs below the strip)
      │   └── ObLayout.SubTab ← manual sub-tab (for custom click handlers or per-tab badges)
      ├── ObLayout.NeoTabList ← pill-style tabs (for inline section switching, not page level)
      │   └── ObLayout.NeoTab ← individual neo tab
      └── ObLayout.TabPanels ← tab.Panels wrapper
          └── ObLayout.TabPanel ← tab.Panel wrapper (one per tab)

---

## Props

  ObLayout.Root:
    className:
      type: string
      usage: "Feature-scoped BEM block class, split ratio (e.g. !basis-4/12), or utility overrides"
      example: '<ObLayout.Root className="productListingPage">'

  ObLayout.TabGroup:
    selectedIndex:
      type: number
      usage: "Controlled active tab index — required when tabs are programmatically switched"
      example: '<ObLayout.TabGroup selectedIndex={valueToIndex[currentTab]} onChange={(i) => setCurrentTab(indexToValue[i])}>'

    onChange:
      type: function
      usage: "Called with new index when user clicks a tab"
      example: 'onChange={setActiveTab}'

  ObLayout.TabList:
    tabList:
      type: string[]
      usage: "Tab names — rendered as i18n keys _TabName_. Single entry = page title pill, multiple = true tab navigation"
      mandatory: [tabList]
      example: '<ObLayout.TabList tabList={["General", "Advanced"]} />'

    errors:
      type: boolean[]
      usage: "Show red * on tabs with validation errors — index-matched to tabList"
      example: 'errors={[hasGeneralError, hasAdvancedError]}'

    children:
      type: ReactNode
      usage: "Renders inside the dark pill container — use for inline alert state, overflow dropdown (ObDropdown), or create actions aligned to the right. NOT for Back buttons or page-level modals/sliders"
      example: '<ObLayout.TabList tabList={visibleTabs}>{showError && <ObAlert .../>}{overflowCount > 0 && <ObDropdown .../>}</ObLayout.TabList>'

  ObLayout.SubTabList:
    tabList:
      type: string[]
      usage: "Auto-render sub-tabs from an array. Omit to use manual ObLayout.SubTab children instead"
      example: '<ObLayout.SubTabList tabList={["Active", "Archived"]} resultCount={count} />'

    resultCount:
      type: number
      usage: "Count badge shown on active tab only (single number)"
      example: 'resultCount={handleNumberFormatter(items.length, locale)}'

    resultCountRequired:
      type: boolean
      default: true
      usage: "Set false to hide count badge entirely (settings tabs, config forms)"
      example: '<ObLayout.SubTabList tabList={tabList} resultCountRequired={false}>'

    className:
      type: string
      usage: "Override sticky positioning or remove shadow"
      example: 'className="border-b !pt-0 !shadow-none"'

  ObLayout.SubTab:
    selected:
      type: boolean
      usage: "Manual selected state — required when using SubTab children (not tabList prop)"
      example: '<ObLayout.SubTab selected={status === "ACTIVE"} onClick={() => setStatus("ACTIVE")}>'

    onClick:
      type: function
      usage: "Manual tab switch handler"
      example: 'onClick={() => handleTabChange(idx)}'

  ObLayout.NeoTabList / ObLayout.NeoTab:
    usage: "Pill-style inline section toggle — for sub-sections within a TabPanel (e.g. channel type switcher)"
    example: '<ObLayout.NeoTabList><ObLayout.NeoTab>Partner</ObLayout.NeoTab></ObLayout.NeoTabList>'

---

## Patterns

  Single-tab page (title pill only):
    <ObLayout.Root className="ob-my-feature">
      <ObLayout.TabGroup>
        <ObLayout.TabList tabList={['MyFeature']} />
        <ObLayout.TabPanels>
          {/* page body */}
        </ObLayout.TabPanels>
      </ObLayout.TabGroup>
    </ObLayout.Root>

  Multi-tab page:
    <ObLayout.Root>
      <ObLayout.TabGroup selectedIndex={activeTab} onChange={setActiveTab}>
        <ObLayout.TabList tabList={['Invoices', 'Revenue', 'Resell']} />
        <ObLayout.TabPanels>
          <ObLayout.TabPanel>Invoices content</ObLayout.TabPanel>
          <ObLayout.TabPanel>Revenue content</ObLayout.TabPanel>
          <ObLayout.TabPanel>Resell content</ObLayout.TabPanel>
        </ObLayout.TabPanels>
      </ObLayout.TabGroup>
    </ObLayout.Root>

  Listing page (TabList + SubTabList + table):
    <ObLayout.Root className="productListingPage">
      <CloneProduct ... />
      <DeleteProducts ... />
      <ProductLink ... />
      <ViewProductSlider ... />
      <ExportProduct ... />
      <ObLayout.TabGroup>
        <ObLayout.TabList tabList={['Partners']}>
          {errorMessage && (
            <ObAlert
              show={!!errorMessage}
              variant="danger"
              title={errorMessage}
              onClose={clearErrorMessage}
            />
          )}
          <ObDropdown
            buttonProps={{ variant: 'neum' }}
            menuProps={{ align: 'end' }}
            buttonChildren={<span>Create Product</span>}
          >
            <ObDropdownItem onClick={handleCreateBase}><FormattedMessage id="_CreateBase_" /></ObDropdownItem>
            <ObDropdownItem onClick={handleCreateAddon}><FormattedMessage id="_CreateAddOn_" /></ObDropdownItem>
          </ObDropdown>
        </ObLayout.TabList>
        <ObLayout.TabPanels className="filter-sticky ProductListContent">
          <ObLayout.TabGroup>
            <ObLayout.SubTabList tabList={statusTabsList} resultCount={count}>
              <ObDropdown
                buttonProps={{ variant: 'plain', className: 'p-0' }}
                buttonChildren={<OBListIcon />}
              >
                <ObDropdownItem onClick={handleColumnChooser}><FormattedMessage id="_Columns_" /></ObDropdownItem>
              </ObDropdown>
            </ObLayout.SubTabList>
            <ObLayout.TabPanels>
              <Table>...</Table>
            </ObLayout.TabPanels>
          </ObLayout.TabGroup>
        </ObLayout.TabPanels>
      </ObLayout.TabGroup>
    </ObLayout.Root>

  Manual SubTab (per-tab badges or custom handlers):
    <ObLayout.SubTabList>
      {filters.map((item, idx) => (
        <ObLayout.SubTab
          key={item.key}
          selected={item.selected}
          onClick={() => handleTabChange(idx)}
        >
          {item.title}
          {item.count != null && <span className="badge ml-1.5">{item.count}</span>}
        </ObLayout.SubTab>
      ))}
    </ObLayout.SubTabList>

  Back button placement (absolute over branding strip):
    <ObLayout.Root className="ob-my-feature">
      <ObButton variant="plainLink" className="ob-my-feature__back" onClick={() => navigate(-1)}>
        <ChevronLeftIcon className="h-4 w-4" />
        <FormattedMessage id="_Back_" />
      </ObButton>
      <ObLayout.TabGroup>
        <ObLayout.TabList tabList={['MyFeature']} />
        ...
      </ObLayout.TabGroup>
    </ObLayout.Root>

  Overlay sibling pattern (from Products listing):
    <ObLayout.Root className="productListingPage">
      <CloneProduct cloneModalState={cloneModalState} ... />
      <DeleteProducts deleteModalState={deleteModalState} ... />
      <ProductLink productLinkModalState={productLinkModalState} ... />
      <ViewProductSlider viewSliderState={viewSliderState} ... />
      <ExportProduct exportModalState={exportModalState} ... />
      <ObLayout.TabGroup>...</ObLayout.TabGroup>
    </ObLayout.Root>

  Split-pane (two side-by-side card frames):
    <div className="flex h-full gap-4">
      <ObLayout.Root className="!basis-4/12">
        <ObLayout.TabGroup>
          <ObLayout.TabList tabList={['LeftPanel']} />
          <ObLayout.TabPanels><ObLayout.TabPanel>...</ObLayout.TabPanel></ObLayout.TabPanels>
        </ObLayout.TabGroup>
      </ObLayout.Root>
      <ObLayout.Root className="!basis-8/12">
        <ObLayout.TabGroup>
          <ObLayout.TabList tabList={['RightPanel']} />
          <ObLayout.TabPanels><ObLayout.TabPanel>...</ObLayout.TabPanel></ObLayout.TabPanels>
        </ObLayout.TabGroup>
      </ObLayout.Root>
    </div>

---

## i18n

  Every tabList entry is rendered as <FormattedMessage id="_TabName_" />. Always register _TabName_ in
  src/translations/en_US.json. Use PascalCase tab names (e.g. "CommissionPolicy", not "commission policy").

---

## Tab variant guide

  ObLayout.TabList    → orange branding strip pills — page-level navigation or single title
  ObLayout.SubTabList → underline tabs below strip — any secondary table/filter switching below the main strip (status, category, type, channel, view mode, etc.)
  ObLayout.NeoTabList → floating pill group inside a panel — inline section toggle (Partner / Agent channels)

Tab discrimination rule:
- Never infer `ObLayout.SubTabList` vs `ObLayout.NeoTabList` vs custom `Tab.Group` from `tabs[]` data alone
- The manifest must declare the tab implementation explicitly via `component.name` + `component.source`
- `tabs[]` only describes the tab labels/content; it does not choose the tab primitive

---

## Anti-patterns

- ❌ Placing Back button inside TabList children — it renders inside the dark pill container; use absolute positioning on Root instead
- ❌ Placing page-level modals/sliders/export overlays inside `ObLayout.TabList` or `ObLayout.TabPanels` — mount them as siblings directly under `ObLayout.Root`
- ❌ Nesting ObLayout.Root inside ObLayout.Root without basis-* split — causes double card-frame visual
- ❌ Using ObLayout.SubTabList for tabs with per-tab counts/dots — use headlessui Tab directly with feature SCSS
- ❌ Unregistered tabList keys — always add _TabName_ to en_US.json; never rely on auto-humanization fallback
- ❌ Omitting ObLayout.Root for a new feature page — every feature page needs the card frame
