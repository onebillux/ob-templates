
# ObSearch

import ObSearch from '@/components/OBDS/CommonComponent/ObSearch';
Source: src/components/OBDS/CommonComponent/ObSearch.jsx
Rule: Fully controlled — you own the string state. Never pass onChange; use setSearchString.

---

## Props

  searchString:
    type: string
    usage: "Current controlled value of the search input"
    mandatory_for: [all usages]
    example: "searchString={operation.searchString}  or  searchString={filters?.localSearchString}"

  setSearchString:
    type: function
    usage: "State setter called with the new string on each keystroke, and with '' on Escape or X-clear"
    mandatory_for: [all usages]
    example: "setSearchString={(value) => setOperation((prev) => ({ ...prev, searchString: value }))}"

  placeholder:
    type: string
    usage: "Input placeholder text — pass raw string (intl.formatMessage) or literal"
    example: 'placeholder="Price Plan Search"  or  placeholder={intl.formatMessage({ id: "_SearchProducts_" })}'

  id:
    type: string
    usage: "DOM id for QA selectors"
    example: 'id="price-plan-search"  or  id="product-search"'

  # secondary — conditional / situational

  slashNotRequired:
    type: boolean
    default: false
    usage: "Hide the / keyboard-shortcut chip in the suffix — use when multiple searches appear on the same screen"
    example: "<ObSearch searchString={q} setSearchString={setQ} slashNotRequired />"

  controlState:
    type: "{ isOpen: boolean }"
    usage: "Scopes the global / focus shortcut so it only activates while the container (slider, modal) is open"
    example: "<ObSearch searchString={q} setSearchString={setQ} controlState={{ isOpen: isSliderOpen }} />"

  name:
    type: string
    usage: "HTML name attribute — used when ObSearch sits inside a form"
    example: 'name="partnerSearch"  or  name="search"'

---

## Behavior

- Pressing / globally focuses the input (unless another input is focused, or controlState.isOpen === false).
- Pressing Escape calls setSearchString('').
- When searchString is non-empty the suffix shows a red X button that calls setSearchString('').
- When searchString is empty the suffix shows the / chip (suppressed by slashNotRequired).
- Supports ref forwarding — ref is forwarded to the inner <input> element.

---

## Anti-patterns

- ❌ Passing `onChange` or `onSearch` — there is no such prop; use `setSearchString`
- ❌ Rendering multiple ObSearch without `slashNotRequired` or `controlState` — only one input should own the / shortcut
- ❌ Using uncontrolled mode — `searchString` and `setSearchString` are always required
- ❌ Passing `value` directly — always use `searchString`
