# FlexBox

import FlexBox from '@/components/OBDS/FlexBox/FlexBox';
Source: src/components/OBDS/FlexBox/FlexBox.jsx
Rule: Use for flex rows/columns where you need alignment shorthands. For simple cases, plain Tailwind className on a div is fine.

---

## Props

  v-align:
    type: "top | center | bottom"
    usage: "Vertical alignment — maps to items-start / items-center / items-end"
    example: '<FlexBox v-align="center" className="gap-2">'

  h-align:
    type: "left | center | right | between"
    usage: "Horizontal alignment — maps to justify-start / justify-center / justify-end / justify-between"
    example: '<FlexBox h-align="between" className="gap-2">'

  col:
    type: boolean
    usage: "Switch to flex-col direction"
    example: '<FlexBox col className="gap-3">'

  # secondary — situational

  element:
    type: string
    default: "div"
    usage: "Override rendered HTML element (e.g. ul, section)"
    example: 'element="ul"'

  className:
    type: string
    usage: "Additional Tailwind classes — gap, width, padding, etc."
    example: 'className="gap-4 items-end"'

Note: FlexBox always renders with flex and w-full. Use className to override width (e.g. className="!w-auto").

---

## Examples

  Row with space-between and centered items:
    <FlexBox h-align="between" v-align="center" className="gap-3">
      <span>Label</span>
      <ObButton variant="primary">Save</ObButton>
    </FlexBox>

  Row of action buttons (right-aligned):
    <FlexBox className="justify-end gap-3.5">
      <ObButton variant="neum" onClick={handleCancel}><FormattedMessage id="_Cancel_" /></ObButton>
      <ObButton variant="primary" onClick={handleSave}><FormattedMessage id="_Save_" /></ObButton>
    </FlexBox>

  Form field row (items aligned to bottom edge):
    <FlexBox className="items-end gap-2.5">
      <ObForm.Root>...</ObForm.Root>
      <ObButton variant="neum">Add</ObButton>
    </FlexBox>

---

## Anti-patterns

- ❌ Using FlexBox when a plain div with Tailwind flex classes is clearer — FlexBox adds no abstraction benefit for trivial cases
- ❌ Passing gap as a prop — the gap CVA variant is non-functional; always use className="gap-N"
- ❌ Expecting FlexBox to NOT be w-full — it always renders w-full; override with className="!w-auto" if needed
