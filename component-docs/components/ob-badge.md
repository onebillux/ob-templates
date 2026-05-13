# ObBadge

import { ObBadge } from '@/components';
Source: src/components/Badge/ObBadge.jsx
Rule: Use ObBadge for colored label pills (Immediate, Evergreen, order type). Use StatusBadge CSS classes for entity status columns (Active/Inactive/Expired/YetToStart).

---

## Props

  variant:
    primary:
      usage: "default blue pill — general labels, order types"
      most_used: true
      example: '<ObBadge variant="primary">{orderType}</ObBadge>'
    secondary:
      usage: "neutral gray — draft, disabled, or suppressed labels"
      example: '<ObBadge variant="secondary" size="small"><FormattedMessage id="_TAXEXEMPT_" /></ObBadge>'
    warning:
      usage: "amber — caution indicators, pending states"
      note: "extra className overrides are allowed: className='!rounded-md !border-solid !border-yellow-800'"
      example: '<ObBadge variant="warning"><FormattedMessage id="_OVERRIDDEN_" /></ObBadge>'
    success:
      usage: "green — evergreen, active-positive labels"
      example: '<ObBadge variant="success">Evergreen</ObBadge>'
    danger:
      usage: "red — failed, error labels"
      example: '<ObBadge variant="danger">Failed</ObBadge>'
    custom:
      usage: "when none of the semantic variants fit — provide all color classes via className"
      note: "keep ob-badge + ob-badge-base/ob-badge-small so shape still matches"
      example: '<ObBadge variant="custom" className="ob-badge ob-badge-base bg-purple-100 text-purple-800">Beta</ObBadge>'

  size:
    type: 'base' | 'small'
    default: 'base'
    usage: "small for dense table cells or inline pill lists"
    example: 'size="small"'

  className:
    type: string
    usage: "extra Tailwind overrides appended after variant class; required with variant='custom'"
    example: 'className="!rounded-md !border-solid !border-yellow-800"'

  children:
    type: node
    usage: "badge label — usually FormattedMessage or a plain string"
    example: '<ObBadge variant="primary"><FormattedMessage id="_IMMEDIATE_" /></ObBadge>'

  # secondary — rarely used

  content:
    type: any
    usage: "seen in a few legacy usages alongside color prop — prefer children"
    note: "not in the component signature; passed as a spread prop onto the wrapper div"
    example: '<ObBadge size="small" content={accounts?.[0]} color="blue" />'

---

## Anti-patterns

- Do not mix variant="primary" with a className="bg-red-100" — the blue background still applies; use a different variant or variant="custom"
- Do not edit _badge.scss to change ob-badge-blue — it repaints every page
- Do not use ObBadge for Active/Inactive/Expired/YetToStart entity status — use StatusBadge CSS classes instead
