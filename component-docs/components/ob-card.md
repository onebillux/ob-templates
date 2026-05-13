# ObCard1

import { ObCard1 } from '@/components';
Source: src/components/Card/ObCard1.jsx
Rule: Exported as ObCard1, not ObCard. Renders a fieldset with a styled slate header tab — use for grouping related form sections or view panels.

---

## Props

  title:
    type: node
    usage: "section heading displayed in the slate header tab — usually FormattedMessage or a plain string"
    most_used: true
    example: '<ObCard1 title={<FormattedMessage id="_ADDITIONALINFORMATION_" />}>'

  children:
    type: node
    usage: "card body — wrap in a div with padding, e.g. className='p-5'"
    example: '<ObCard1 title="Metered"><div className="p-5"><Table1 /></div></ObCard1>'

  # secondary — layout / style overrides

  className:
    type: string
    usage: "override the outer fieldset border/rounding — appended to the default 'rounded-xl border-2 border-gray-600'"
    example: 'className="mt-4"'

  titleClassName:
    type: string
    usage: "override the slate header tab background or text style"
    example: 'titleClassName="bg-blue-700"'

  id:
    type: string
    usage: "anchor / scroll target for the card — passed through to the fieldset"
    example: 'id={title}'

---

## Anti-patterns

- Do not use ObCard (different component path) — the barrel export is ObCard1
- Do not place padding on ObCard1 itself — add a padding wrapper div around children (className="p-5")
- Do not use ObCard1.Root — the compound API was trialled and commented out in the codebase
