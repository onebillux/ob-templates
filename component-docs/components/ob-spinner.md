# ObSpinner

import ObSpinner from '@/components/Spinner/ObSpinner';
Source: src/components/Spinner/ObSpinner.jsx

---

## Props

  className:
    type: string
    usage: "override the SVG spinner size — default is h-12 w-12; use !h-* !w-* to force override"
    most_used: true
    example: '<ObSpinner className="!h-12 !w-12" />'

  parentClassName:
    type: string
    usage: "override the wrapper div layout — default is full-height centered flex column; use empty string to remove centering"
    example: '<ObSpinner parentClassName="" />'

  # the component has no other props

---

## Common patterns

  full-area loading replacement:
    usage: "replace content area while data loads"
    example: '{isLoading ? <ObSpinner /> : <Content />}'

  sized inline spinner:
    usage: "smaller spinner for inline or partial-area loading"
    example: '<ObSpinner className="h-5 w-full" parentClassName="flex justify-center items-center" />'

  translation loading gate:
    usage: "used in GlobalIntlProvider while locale messages load"
    example: '<ObSpinner className="!h-12 !w-12" />'

---

## Anti-patterns

- Do not use className to size when the default h-12 w-12 is acceptable — only override when the spinner must fit a constrained space
- Do not wrap ObSpinner in an extra centering div — parentClassName handles centering by default; set parentClassName="" to opt out
