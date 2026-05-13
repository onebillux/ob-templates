# Tippy

import Tippy from '@tippyjs/react';
Source: external package @tippyjs/react — NOT a local component
Rule: Use for icon-only button tooltips and truncated-text hover labels. Do not use for rich interactive content — use ObModal or ObCard instead.

---

## Props

  content:
    type: ReactNode | string
    usage: "Tooltip body — can be a string, FormattedMessage, or JSX span"
    mandatory: [content]
    example: '<Tippy content={<FormattedMessage id="_Delete_" />}>'

  placement:
    type: "top | bottom | left | right | top-end | bottom-end | ..."
    default: "top"
    usage: "Position of the tooltip relative to the trigger element"
    example: '<Tippy content={label} placement="top">'

  disabled:
    type: boolean
    default: false
    usage: "Conditionally suppress the tooltip (e.g. when value is empty)"
    example: '<Tippy content={value ?? ""} disabled={!value}>'

  # secondary — situational

  trigger:
    type: string
    default: "mouseenter focus"
    usage: "Override trigger event — use 'mouseenter' to suppress focus-trigger on icon buttons"
    example: '<Tippy trigger="mouseenter" content={<FormattedMessage id="_Edit_" />}>'

  theme:
    type: string
    usage: "Visual theme override — 'light' for white background, 'light no-padding' for table cell tooltips"
    example: '<Tippy content={richContent} theme="light no-padding">'

---

## Examples

  Icon-only table action button:
    <Tippy trigger="mouseenter" content={<FormattedMessage id="_Delete_" />} placement="top-end">
      <span>
        <ObButton variant="link" aria-label="Delete"><TrashIcon className="h-4 w-4" /></ObButton>
      </span>
    </Tippy>

  Truncated text cell:
    <Tippy content={rowData.orderName}>
      <div className="max-w-[12rem] truncate">{rowData.orderName}</div>
    </Tippy>

  Conditional tooltip (suppress when empty):
    <Tippy content={value ?? ''} disabled={!value}>
      <div>{truncate(value)}</div>
    </Tippy>

  Rich multi-line tooltip:
    <Tippy
      placement="bottom"
      content={
        <span className="inline-flex gap-1">
          <span>{count}</span>
          <FormattedMessage id="_items_" />
        </span>
      }
    >
      <span>{count}</span>
    </Tippy>

---

## Anti-patterns

- ❌ Wrapping an ObButton directly — Tippy needs a DOM element child; wrap in <span> when the trigger is a button
- ❌ Using Tippy for forms or interactive content — use ObModal
- ❌ Omitting content prop — renders an empty tooltip that still triggers on hover
- ❌ Using theme="dark" — not configured in pricing-studio; stick to default or "light"
