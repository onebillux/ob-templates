# StatusBadge

No import required — CSS-only. Classes are global (loaded via index.scss).
Rule: Use for entity status columns in tables and sliders. Always combine the base StatusBadge class with exactly one status modifier class.

---

## CSS Classes

  StatusBadge:
    usage: "base class — always required; sets shape, sizing, and ring"
    styles: "inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset"

  ActiveStatus:
    usage: "entity is currently active"
    styles: "bg-green-50 text-green-700 ring-green-600/20"
    example: '<span className="StatusBadge ActiveStatus">Active</span>'

  YetToStartStatus:
    usage: "entity is scheduled but not yet started"
    styles: "bg-yellow-50 text-yellow-800 ring-yellow-600/20"
    example: '<span className="StatusBadge YetToStartStatus">Yet to Start</span>'

  ExpriedStatus:
    usage: "entity has expired — note the typo in the class name is intentional (matches the source)"
    styles: "bg-red-50 text-red-700 ring-red-600/10"
    example: '<span className="StatusBadge ExpriedStatus">Expired</span>'

  InActiveStatus:
    usage: "entity is inactive or disabled"
    styles: "bg-gray-50 text-gray-600 ring-gray-500/10"
    example: '<span className="StatusBadge InActiveStatus">Inactive</span>'

---

## Dynamic status pattern

  usage: "map a status string to its class name, then apply with a template literal"
  example: |
    <span
      className={`StatusBadge ${
        grant?.grantStatus === CommonConstants.Active
          ? 'ActiveStatus'
          : grant?.grantStatus === CommonConstants.YetToStart
          ? 'YetToStartStatus'
          : grant?.grantStatus === CommonConstants.Expired
          ? 'ExpriedStatus'
          : 'InActiveStatus'
      }`}
    >
      {grant?.grantStatus}
    </span>

---

## Anti-patterns

- Do not omit the base StatusBadge class — the status modifier classes have no shape/sizing on their own
- Do not use ExpiredStatus (correct spelling) — the real class name is ExpriedStatus (typo in source)
- Do not use ObBadge for Active/Inactive/Expired/YetToStart entity status — StatusBadge is the correct pattern here
