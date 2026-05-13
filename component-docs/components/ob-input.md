# ObInput

import ObInput from '@/components/OBDS/Input/ObInput';
Source: src/components/OBDS/Input/ObInput.jsx
Rule: Wraps ObForm.Root internally — all label/error/help messaging is handled by the shell; do not wrap ObInput inside a separate ObForm.Root.

---

## Props

  label:
    type: node
    usage: "renders ob-form-label above the input with required asterisk when required is set"
    example: 'label={<FormattedMessage id="_Name_" />}'

  value:
    type: string | number
    usage: "controlled value — always pass alongside onChange"
    example: 'value={values.name}'

  onChange:
    type: function
    usage: "change handler; receives native event (e.target.value)"
    example: 'onChange={handleChange}'

  name:
    type: string
    usage: "field name used by Formik handleChange dispatch"
    example: 'name="description"'

  required:
    type: boolean
    default: false
    usage: "shows red asterisk on the label"
    example: 'required'

  disabled:
    type: boolean
    default: false
    usage: "greys out the field; applies cursor-not-allowed striped background via parent-root-disabled"
    example: 'disabled={isReadOnly}'

  errorMessage:
    type: node
    usage: "shows red error-message div below; also applies parent-root-error styling to wrapper"
    example: 'errorMessage={errors.name}'

  type:
    type: string
    default: "text"
    usage: "native input type; use 'number' for numeric tier/amount fields"
    example: 'type="number"'

  id:
    type: string
    usage: "ties label htmlFor; derived from label text if omitted"
    example: 'id="invoice-description"'

  prefixElement:
    type: node
    usage: "icon or label rendered inside the left slot of the input wrapper"
    example: 'prefixElement={<MagnifyingGlassIcon className="h-5 w-5" />}'

  suffixElement:
    type: node
    usage: "icon or unit label rendered inside the right slot of the input wrapper"
    example: 'suffixElement={<span className="text-xs text-gray-400">USD</span>}'

  size:
    type: "'base' | 'small'"
    default: "base"
    usage: "use 'small' for in-table or dense-list inputs"
    example: 'size="small"'

  tooltip:
    type: string | node
    usage: "shows a help-circle icon with a Tippy tooltip next to the label"
    example: 'tooltip="Used for internal reference only"'

  helpText:
    type: node
    usage: "secondary hint displayed below when no error is present"
    example: 'helpText={<FormattedMessage id="_NameHelp_" />}'

  # secondary — situational / layout

  outer:
    type: boolean
    usage: "applies parent-root-out styling (borderless, no shadow) instead of the default inset shadow"
    example: 'outer={true}'

  searchButton:
    type: boolean
    default: false
    usage: "renders an attached search button inside the right slot; enables onSearch / searchButtonLabel / loading / searchButtonVariant"
    example: 'searchButton onSearch={handleSearch} searchButtonLabel="Find"'

  className:
    type: string
    usage: "applied to the ObForm.Root wrapper div"
    example: 'className="flex-1"'

  inputClassName:
    type: string
    usage: "applied to the inner ObForm.Input element"
    example: 'inputClassName="!font-medium !text-blue-600"'

  wrapperClassName:
    type: string
    usage: "applied to the ObForm.Wrapper div"
    example: 'wrapperClassName="flex-1"'

---

## Anti-patterns

- ❌ Do not wrap ObInput in ObForm.Root — ObInput renders its own Root internally; double-wrapping duplicates error/help message divs.
- ❌ Do not import from `@/components` — only `src/components/OBDS/Input/ObInput.jsx` exposes the full label/error API. The barrel export at `@/components` ships a different, simpler ObInput without ObForm.Root integration.
- ❌ Do not pass a plain string label without i18n (`label="Name"`) in production feature code — always use `<FormattedMessage />` for translated labels.
- ❌ Do not omit `value` + `onChange` when using inside Formik — ObInput is uncontrolled by default and will not sync with Formik state.
