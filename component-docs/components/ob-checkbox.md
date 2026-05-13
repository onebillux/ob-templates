
# ObCheckbox

import { ObCheckbox } from '@/components';
Source: src/components/Checkbox/ObChecbox.jsx
Rule: Always use controlled mode — pass checked + onChange. Never use uncontrolled.

---

## Props

  type:
    check:
      usage: "Standard single checkbox for boolean field or row-selection"
      most_used: true
      mandatory: [checked, onChange]
      optional: [label, id, disabled, className]
      example: '<ObCheckbox id="selectAllOrderElement" checked={allSelected} onChange={(e) => handleSelectAll(e)} />'

    minus:
      usage: "Indeterminate / partial-selection state in table headers"
      mandatory: [checked, onChange]
      example: '<ObCheckbox type="minus" checked={someSelected} onChange={handleToggle} />'

  checked:
    type: boolean
    usage: "Controlled checked state"
    mandatory_for: [check, minus]
    example: "checked={!!checked}  or  checked={allSelected}"

  onChange:
    type: function
    usage: "Called with native change event on toggle"
    mandatory_for: [check, minus]
    example: "onChange={(e) => handleSelectAll(e)}"

  label:
    type: ReactNode
    usage: "Visible label rendered to the right of the input"
    example: 'label={<FormattedMessage id="_SelectAll_" />}'

  id:
    type: string
    usage: "Ties label htmlFor to input. Auto-derived from label text when omitted"
    example: 'id="selectAllOrderElement"  or  id={`${device.deviceId}-device-checkbox`}'

  disabled:
    type: boolean
    default: false
    usage: "Prevents interaction when row/action is not selectable"
    example: "disabled={isDisabled}"

  className:
    type: string
    usage: "Override input size — common in dense tables"
    example: 'className="!h-4 !w-4"'

  parentClassName:
    type: string
    usage: "Override outer ob-form-control wrapper spacing"
    example: 'parentClassName="!m-0"'

  # secondary — situational

  description:
    type: ReactNode
    usage: "Help text rendered below the label (rare — use in forms, not tables)"
    example: 'description={<FormattedMessage id="_HelpText_" />}'

  labelClassName:
    type: string
    usage: "Override ob-label style on the label element"
    example: 'labelClassName="text-sm text-gray-600"'

  ariaDescribedBy:
    type: string
    usage: "Explicit aria-describedby id when description id must be stable"
    example: 'ariaDescribedBy="my-hint"'

---

## Anti-patterns

- ❌ Passing `defaultChecked` — component is always controlled, use `checked`
- ❌ Using native `<input type="checkbox">` anywhere in feature code
- ❌ `type="minus"` for a standard boolean field — only use for partial-selection states
- ❌ Omitting `onChange` — `checked` without `onChange` creates a read-only input with console warning
