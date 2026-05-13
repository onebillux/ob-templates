# ObSlider

import { ObSlider } from '@/components';
Source: src/components/Slider/ObSlider.jsx
Rule: Use for slide-out drawers/detail panels. Never build a custom slide-in panel with CSS animations.

---

## Props

  controlState:
    type: object
    usage: "Preferred open/close control — pass useOpenState() return value or {isOpen, handleClose}"
    note: "When passed, 'show' is ignored. Use {isOpen: !!data, handleClose: fn} for data-driven panels"
    example: 'controlState={sliderState}  or  controlState={hierarchySliderStatus}'

  show:
    type: boolean
    usage: "Uncontrolled visibility — use when external state drives open without useOpenState"
    example: 'show={isOpen}'

  onClose:
    type: function
    usage: "Side-effect callback fired when the slider closes (state reset, data clear)"
    example: 'onClose={onClose}  or  onClose={() => resetSliderData()}'

  size:
    type: "sm|md|lg|full|custom"
    default: "md"
    usage: "Sets panel width via max-w. Use custom + className for arbitrary widths"
    example: 'size="lg"  or  size="custom"'

  className:
    type: string
    usage: "Tailwind max-w class — only used when size='custom'"
    mandatory_for: [size=custom]
    example: 'className="max-w-[95vw] xl:max-w-[95rem]"  or  className="max-w-5xl"'

  title:
    type: ReactNode
    usage: "Header content — renders as an h4 with bottom border. Can be a string, JSX, or <FormattedMessage />"
    example: 'title={<FormattedMessage id="_SettlementPolicy_" />}'

  titleStyle:
    type: string
    usage: "Extra Tailwind classes on the title h4 element"
    example: 'titleStyle="p-5 border-b font-semibold !text-base"'

  bodyStyle:
    type: string
    usage: "Extra Tailwind classes on the scrollable body div"
    example: 'bodyStyle="space-y-6 p-5"  or  bodyStyle="space-y-4 divide-y divide-gray-300"'

  footerChildren:
    type: ReactNode
    usage: "Content in the footer strip (Save/Cancel buttons). Renders a top-bordered footer bar"
    example: 'footerChildren={<div className="flex justify-end gap-2 p-3"><ObButton variant="neum" onClick={onClose}>Cancel</ObButton><ObButton variant="primary" onClick={handleSave}>Save</ObButton></div>}'

  footerStyle:
    type: string
    usage: "Extra Tailwind classes on the footer container"
    example: 'footerStyle="p-4 justify-end flex"'

  position:
    type: "'right'|'left'"
    default: "right"
    usage: "Which edge the panel slides in from"
    example: 'position="right"'

  isBackgroundClick:
    type: boolean
    default: true
    usage: "Set false to prevent closing when clicking the backdrop — use when slider has unsaved state"
    example: 'isBackgroundClick={false}'

  isCloseButton:
    type: boolean
    default: true
    usage: "Shows the floating X button outside the panel edge"
    example: 'isCloseButton={false}'

  # secondary — rarely used

  isDefaultButton:
    type: boolean
    default: false
    usage: "Renders a built-in trigger button inside the component. Prefer controlling open state externally"
    example: 'isDefaultButton={false}'

  sliderStyle:
    type: string
    usage: "Extra classes on the fixed positioning wrapper — adjusts slider placement offset"
    example: 'sliderStyle="top-16"'

  sliderInnerDivStyle:
    type: string
    usage: "Extra classes on the inner flex column container"
    example: 'sliderInnerDivStyle="bg-gray-50"'

---

## Sub-slider CSS pattern

For nested panels that slide out from the main slider (left edge), use these utility classes directly:

  .ob-sub-slider          absolute flex flex-col bottom-0 right-full min-w-96 rounded-bl rounded-tl border-r border-gray-300 bg-surface-primary
    .ob-sub-header        p-3 border-b border-gray-300
    .ob-sub-slider-body   overflow-auto min-h-72 flex-1
    .ob-sub-slider-footer flex justify-end p-3

---

## Anti-patterns

- ❌ Passing both controlState and show — controlState wins; show is ignored
- ❌ size="custom" without className — panel width is unconstrained
- ❌ Building a drawer with CSS translate transforms — always use ObSlider
- ❌ Inline footer buttons in children without footerChildren — breaks the sticky footer layout
