
# ObToggle

import { ObToggle } from '@/components';
Source: src/components/ToggleSwitch/ObToggle.jsx
Rule: Use for binary on/off settings, not for boolean form fields that submit a value — use ObCheckbox for those.

---

## Props

  checked:
    type: boolean
    usage: "Controlled on/off state"
    mandatory_for: [all usages]
    example: "checked={checkboxStates.skipProvision}  or  checked={values.subLevelSkipTax}"

  onChange:
    type: function
    usage: "Called with the new boolean value (not a native event) — component inverts checked internally and passes !checked"
    mandatory_for: [all usages]
    example: "onChange={onCurrencyConversionChange}  or  onChange={(v) => setFieldValue('subLevelSkipTax', v)}"

  label:
    type: ReactNode
    usage: "Visible label rendered to the right of the toggle"
    example: 'label={getFormattedMessage("_SkipProvision_")}  or  label={<FormattedMessage id="_PrimaryQuotes_" />}'

  id:
    type: string
    usage: "DOM id forwarded to the underlying Headless UI Switch for QA selectors"
    example: 'id="skip-provision-checkbox"  or  id="primaryQuote"'

  description:
    type: ReactNode
    usage: "Help text rendered below the label using Switch.Description"
    example: 'description={<FormattedMessage id="_ProvisionableToggleSupportText_" />}'

  # secondary — styling overrides

  parentClassName:
    type: string
    usage: "Override outer ob-switch wrapper"
    example: 'parentClassName="mt-2"'

  labelClassName:
    type: string
    usage: "Override ob-label style on the Switch.Label"
    example: 'labelClassName="!text-sm"'

  className:
    type: string | function
    usage: "Extra classes on the Switch track element. Accepts a function ({ checked }) => string for state-dependent styling"
    example: 'className={({ checked }) => checked ? "opacity-100" : "opacity-50"}'

  innerSwitchClassName:
    type: string | function
    usage: "Extra classes on the thumb span. Accepts a function ({ checked }) => string"
    example: 'innerSwitchClassName="translate-x-1"'

---

## Anti-patterns

- ❌ Expecting `onChange` to receive a native event — it receives the new boolean value directly
- ❌ Using ObToggle for form fields that submit a boolean value — use ObCheckbox instead
- ❌ Passing `onClick` instead of `onChange` — click is consumed internally by Headless UI
- ❌ Using native `<input type="checkbox">` for toggles anywhere in feature code
