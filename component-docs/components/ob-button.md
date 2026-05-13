
# ObButton

import { ObButton } from '@/components';
Source: src/components/Button/ObButton.jsx
Rule: Never use a native <button>. All button needs use this component.

---

## Props

  variant:
    primary:
      usage: "Main CTA — Create / Save / Submit"
      mandatory: [onClick, children]
      example: '<ObButton variant="primary" onClick={handleSave} isLoading={loading?.save}><FormattedMessage id="_Save_" /></ObButton>'

    neum:
      usage: "Cancel in modals, filter bar triggers, secondary actions"
      most_used: true   # 38 usages — preferred for cancel/secondary
      mandatory: [onClick, children]
      example: '<ObButton variant="neum" onClick={handleCancel}><FormattedMessage id="_Cancel_" /></ObButton>'

    secondary:
      usage: "Secondary actions (rarely used — prefer neum for cancel)"

    danger:
      usage: "Delete / Remove / Reject confirmation"
      mandatory: [onClick, children]
      optional: [isLoading]
      example: '<ObButton variant="danger" onClick={() => handleApproveAndReject(APPROVAL_STATUS.REJECTED)} isLoading={loading?.approval}><FormattedMessage id="_Reject_" /></ObButton>'

    link:
      usage: "Table row actions (edit, delete, view)"
      mandatory: [children]
      note: "aria-label required when child is icon-only"
      example: '<ObButton variant="link" aria-label="Edit policy"><PencilSquareIcon className="h-4 w-4" /></ObButton>'

    plainLink:
      usage: "Back navigation, Help links, clickable values in listings"
      mandatory: [onClick, children]
      example: '<ObButton variant="plainLink" onClick={() => navigate(-1)}><ChevronLeftIcon className="h-4 w-4" /><FormattedMessage id="_Back_" /></ObButton>'

    black:
      usage: "Order review footer CTAs, modal confirm actions (Save / Edit / Add)"
      mandatory: [onClick, children]
      note: "color override via className='!bg-green-500'"
      example: '<ObButton variant="black" onClick={handleSave}><FormattedMessage id="_Save_" /></ObButton>'

    custom:
      usage: "Icon-only buttons, pagination prev/next, fully custom-styled buttons"
      mandatory: [className]
      note: "bring your own shape — do NOT add ob-btn. Use !important Tailwind classes"
      example: '<ObButton variant="custom" className="p-1"><XMarkIcon className="h-5 w-5 text-red-500" /></ObButton>'

  onClick:
    type: function
    usage: "Handler called on button press"
    mandatory_for: [primary, neum, danger, plainLink, black]
    example: "onClick={handleSave}  or  onClick={() => dispatcher.delete(id)}"

  isLoading:
    type: boolean
    default: false
    usage: "Shows inline spinner and auto-disables button during async action"
    mandatory_for: []
    example: "isLoading={loading?.save}  or  isLoading={isTableDataLoading}"

  className:
    type: string
    usage: "Required for custom variant. On black use !important prefix for color override"
    mandatory_for: [custom]
    example: 'className="p-1"  or  className="!bg-green-500"'

  size:
    type: "base|small"
    default: "base"
    usage: "small → px-2.5 py-1 text-xs for compact layouts (modal footers, filter bars)"
    example: 'size="small"'

  type:
    type: "button|submit"
    default: "button"
    usage: "Set to submit when ObButton is inside a <form> element"
    example: 'type="submit"'

  disabled:
    type: boolean
    default: false
    usage: "Static disable (e.g. form not yet valid). Prefer isLoading when disabling during async"
    example: "disabled={!selectedDate}  or  disabled={!hasActiveFilters}"

  aria-label:
    type: string
    usage: "Required when button child is icon-only (no visible text)"
    mandatory_for: [link, custom]   # when icon-only
    example: 'aria-label="Edit policy"  or  aria-label="Clear search"'

  id:
    type: string
    usage: "QA selectors or direct DOM access (rare)"
    example: 'id="clear-filter"'

Base shape (all non-link variants): h-8 rounded-md px-4 py-1.5 text-base. Icons auto-size h-5 w-5 via .ob-btn svg.
Disabled: diagonal-stripe mixin + text-opacity-70; primary adds grayscale; neum → bg-black-10 text-gray-600.
Size small: px-2.5 py-1 text-xs.

---

## Common children

  i18n_text:    "<FormattedMessage id='_Key_' />                    # most common"
  icon_text:    "<HeroIcon className='h-5 w-5' /> + <FormattedMessage id='_Key_' />"
  icon_only:    "<HeroIcon className='h-4 w-4' />                   # requires aria-label on ObButton"
  dynamic_text: "{formattedValue}                                   # clickable numbers / labels"

---

## Anti-patterns

- ❌ Native <button> anywhere in feature code
- ❌ variant="outline" or variant="plain" — not defined in component
- ❌ Inline SVG children — always use heroicons
- ❌ className="bg-green-600" on variant="primary" — gradient leaks; use black + !important instead
- ❌ Editing _button.scss — repaints every button site-wide
- ❌ Icon-only button without aria-label
