
# ObRadiobutton

import { ObRadiobutton } from '@/components';
Source: src/components/Radiobutton/ObRadiobutton.jsx

---

## Props

  checked:
    type: boolean
    usage: "Controlled selected state — compute from parent value (selectedValue === value)"
    mandatory_for: [all usages]
    example: "checked={selectedValue === value}  or  checked={isSelected}"

  name:
    type: string
    usage: "Groups radios into a mutually-exclusive set — must be identical across all options in the group"
    mandatory_for: [all usages]
    example: 'name="groupBy"  or  name="charge-selection"'

  value:
    type: string | any
    usage: "Option value passed through native input; used in onChange to identify which option was selected"
    mandatory_for: [all usages]
    example: 'value={REVIEW_GROUP_BY_OPTIONS.PURCHASE_TYPE}  or  value="replace"'

  onChange:
    type: function
    usage: "Called with native change event when this option is selected"
    mandatory_for: [all usages]
    example: "onChange={() => setGroupBy(REVIEW_GROUP_BY_OPTIONS.PURCHASE_TYPE)}"

  label:
    type: ReactNode
    usage: "Visible label rendered to the right of the radio input"
    example: 'label={<FormattedMessage id="_Replace_" />}'

  id:
    type: string
    usage: "Ties label htmlFor to input. Auto-derived from label text when omitted — provide explicit id in lists where label may repeat"
    example: 'id={`charge-selection-${rowData.priceplanEventId}-${selectedSubscription?.referenceId}`}'

  # secondary — situational

  description:
    type: ReactNode
    usage: "Help text rendered below the label"
    example: 'description={<FormattedMessage id="_OptionHint_" />}'

  className:
    type: string
    usage: "Extra class on the native radio input"
    example: 'className="mr-5"'

  labelClassName:
    type: string
    usage: "Override ob-label style on the label element"
    example: 'labelClassName="text-sm"'

  ariaDescribedBy:
    type: string
    usage: "Explicit aria-describedby id when description id must be stable"
    example: 'ariaDescribedBy="option-hint"'

---

## Anti-patterns

- ❌ Using native `<input type="radio">` anywhere in feature code
- ❌ Different `name` values across options in the same group — breaks mutual exclusion
- ❌ Computing `checked` without comparing to the group's selected value — always derive from state
- ❌ Omitting `id` in dynamic lists — duplicate auto-derived ids break label association
