# Feature Precedent Reuse — Base + Delta Layering

When Figma describes a feature that already has a close-enough sibling in the target module (e.g. a new version of Rules, a variant of Contract), do **not** author CSS or chrome from scratch. The cheapest, safest, most visually-consistent path is:

1. **Base layer** — import the sibling feature's canonical CSS file and mirror its Tailwind utility compositions verbatim.
2. **Delta layer** — apply **only** the visual changes Figma shows that the precedent does not already provide.

Parallel CSS drift is the #1 failure mode in this pipeline. Two features shipping the "same" rule-card shell with different classes is how we end up with `shadow-drop-small` in one place and `shadow-[0_4px_10px_...]` in another. The precedent wins for everything the screenshot doesn't explicitly contradict.

This doc catalogues the canonical reusable patterns in the `pricing-studio` module (Rules feature is the current anchor). Treat the "Source" paths as the authoritative implementations — import or mirror them, never re-invent.

---

## Working rule

> **Base = precedent. Delta = Figma.** If Figma and precedent agree, reuse precedent. If Figma shows a genuine visual difference, layer the delta on top — and document why in `manifest_corrections[]`.

An empty delta layer is fine. An empty base layer when a sibling feature exists is a red flag.

---

## Canonical reusable patterns (pricing-studio)

### 1. Rule card shell (repeatable card with header + body + action footer)

**Figma looks like:** white rounded card with soft outer shadow, header row with drag handle + title + icon buttons, body with criteria lines, grey footer with action pill on the top edge.

| Source file | What to reuse |
|---|---|
| `src/pricing/pages/Rules/RuleReadViewDragable.jsx` | The full card composition: `flex flex-col rounded border border-gray-300 bg-surface-primary shadow-drop-small` — lines ~54–176 |
| `src/pricing/pages/Rules/common/Ruleview.scss` | `.rule-combination` (OR-list with tree pipes), `.ruleItems .ruleLine` (dashed vertical hierarchy line) |

**Delta opportunities (common Figma deviations):**
- Softer / larger radius (`rounded-xl` instead of `rounded`) — layer via a wrapper className, don't fork the source.
- Remove outer border, lean on shadow only — override `border-gray-300` with `border-0`.
- Bigger shadow (`shadow-drop` instead of `shadow-drop-small`).

---

### 2. Drag handle (9-dot grip on reorderable rows)

**Figma looks like:** a 3×3 grid of small dots on the far-left of a repeatable row header, `cursor: grab`.

| Source file | What to reuse |
|---|---|
| `src/pricing/pages/Rules/RuleReadViewDragable.jsx` lines 20–33 | The exact inline SVG with `className="w-3 cursor-grab active:cursor-grabbing"` — copy into a local `DragHandle` component, or wire up `sortableHandle(() => ...)` from `react-sortable-hoc` if you need drag-to-reorder |

**Never:** hand-roll a new SVG, use `EllipsisVerticalIcon`, use `GripVerticalIcon`, or invent a `__grip` BEM class.

---

### 3. Action pill on section divider

**Figma looks like:** a small pill label ("Action", "Default") straddling a horizontal divider between two sections of a card. Floats above the grey action-footer surface.

| Source file | What to reuse |
|---|---|
| `src/pricing/pages/Rules/RuleReadViewDragable.jsx` lines 165–170 and 347–351 | Exact class triple: outer `relative ... bg-black/5`, inner `absolute -top-3 left-3 rounded-full bg-surface-primary > div rounded-full bg-black-5 px-3 py-2 shadow-inner-small` |

For a **Default** variant with dark pill: swap inner `bg-black-5` → `bg-black-75 text-white`.

**Never:** author a new `__action-divider` + `__action-pill` BEM pair. The absolute-positioning + rounded-full chrome is already the canonical treatment.

---

### 4. OR separator between repeatable cards

**Figma looks like:** horizontal rule with a centered "OR" label sitting on top of it.

| Source file | What to reuse |
|---|---|
| `src/pricing/pages/Rules/RuleReadViewDragable.jsx` lines 291–305 | Pattern: absolute-positioned `<div className="w-full border-t border-gray-300" />` + relative-positioned `<span className="bg-surface-primary px-3 text-xs font-semibold">OR</span>` |

Register the `_OR_` i18n key — existing Rules feature already has it.

---

### 5. Circular icon button in card header (edit / clone / trash)

**Figma looks like:** small circular button with a 1px border, containing an icon glyph, usually grouped on the right side of a card header.

| Source file | What to reuse |
|---|---|
| `src/pricing/pages/Rules/RuleReadViewDragable.jsx` lines 99–155 | `<ObButton type="button" className="edit-rule group scale-90 !rounded-full !p-2" size="small" variant="neum">` with a module-native icon child |

**Icon choice — always prefer module-native `@/components/obIcons/*` over Heroicons:**

| Figma glyph | Use | Not |
|---|---|---|
| Pencil / edit | `OBEditIcon` | `PencilSquareIcon` |
| Two-paper copy / duplicate | `OBCloneIcon` | `DocumentDuplicateIcon` |
| Trash / delete | `OBTrashIcon` | `TrashIcon` |
| Plus / add | `OBPlusIcon` | `PlusIcon` |

For destructive variants, use the stroke color: `className="stroke-red-600"` on `OBTrashIcon`.

**Never:** author a new `__icon-button` BEM class, wrap Heroicons in a custom button, or use a native `<button>` with hand-rolled padding/border.

---

### 6. Criteria / hierarchy tree pipe

**Figma looks like:** nested criteria lines with a vertical pipe on the left indicating hierarchy, sometimes with dashed horizontal connectors into an action line.

| Source file | What to reuse |
|---|---|
| `src/pricing/pages/Rules/common/Ruleview.scss` `.rule-combination` block | `@apply`-driven `::before` / `::after` pseudo-elements that draw the hierarchy lines — IMPORT this SCSS file |
| `src/pricing/pages/Rules/common/Ruleview.scss` `.ruleItems .ruleLine` | Dashed vertical line for sub-ticket hierarchy |

For a simpler tree pipe (single border-left on a criteria row), reuse the class pattern `border-l border-gray-400 pl-3`. For the dashed arrow into an action row, reuse the pseudo-element `border-dashed` trick in the Rules SCSS — don't re-write the tree geometry.

---

### 7. Default rule dark pill

**Figma looks like:** same as action pill, but with a dark fill and white text, used for "Default Rule" / "Else" blocks.

| Source file | What to reuse |
|---|---|
| `src/pricing/pages/Rules/RuleReadViewDragable.jsx` lines 347–351 | `bg-black-75 text-white` variant of the action pill |

---

## Where the precedent lives (quick grep reference)

Run these before authoring new chrome. If a hit comes back, use the source classes — don't invent:

| Pattern | Grep query |
|---|---|
| Drag handle | `rg "sortableHandle\|cursor-grab active:cursor-grabbing" src/` |
| Action pill on divider | `rg "absolute -top-3 left-3 rounded-full" src/` |
| Circular icon button | `rg "!rounded-full !p-2.*variant=.neum." src/` |
| OR separator | `rg "_OR_.*bg-surface-primary" src/` |
| Tree / hierarchy pipe | `rg "rule-combination\|ruleLine" src/` |
| Card shell | `rg "rounded.*bg-surface-primary.*shadow-drop" src/` |
| Default pill | `rg "bg-black-75 text-white.*rounded-full" src/` |

---

## What lives in a new feature's SCSS vs what doesn't

**Belongs in the new feature's SCSS:**
- Layout-specific neumorphic shells that the new feature introduces (e.g. a new left-panel category row style that doesn't exist in Rules).
- New visual treatments that the base precedent genuinely doesn't cover.

**Does NOT belong in the new feature's SCSS:**
- Re-declarations of the rule card, drag handle, action pill, OR separator, icon button chrome, or tree pipe — these already have canonical implementations. `@import '../Rules/common/Ruleview.scss'` instead.
- Tokens you invented because you didn't find the real one (see `src/assets/DesignTokens/Component/*.json` for the real token names).

A feature's new `.scss` should justify every line that isn't a Figma-specific delta. If you hit ~80 lines and most of them could have been Tailwind utilities copied from the precedent source, delete and re-plan.

---

## `architecture.json.precedent_reuse[]` — required artifact

Every plan that targets a module with ≥1 existing feature must emit this array. One row per reused source:

```json
{
  "source_file": "src/pricing/pages/Rules/common/Ruleview.scss",
  "reuse_mode": "import-as-is",
  "selectors_used": [".rule-combination", ".ruleItems .ruleLine"],
  "in_plan_file": "src/pricing/pages/RulesV2/RuleV2ContentPanel.jsx",
  "why": "Hierarchical criteria-line tree pipes already solved in sibling feature."
},
{
  "source_file": "src/pricing/pages/Rules/RuleReadViewDragable.jsx",
  "reuse_mode": "pattern-mirror",
  "patterns_used": ["drag-handle-svg", "action-pill-divider", "or-separator", "icon-button-neum"],
  "in_plan_file": "src/pricing/pages/RulesV2/RuleV2ContentPanel.jsx",
  "why": "Copy Tailwind utility composition verbatim; no parallel BEM."
},
{
  "source_file": "@/components/obIcons",
  "reuse_mode": "import",
  "imports_used": ["OBEditIcon", "OBCloneIcon", "OBTrashIcon", "OBPlusIcon"],
  "in_plan_file": "src/pricing/pages/RulesV2/RuleV2ContentPanel.jsx",
  "why": "Module-native icon set — Heroicons equivalents would stylistically drift."
}
```

For every row, note the **delta** separately in `architecture.json.figma_deltas[]` — visual changes on top of the precedent that Figma requires:

```json
{
  "precedent": "rule-card-shell (border-gray-300 + shadow-drop-small + rounded)",
  "figma_shows": "No visible border, softer radius (~12px), slightly larger shadow",
  "delta_applied": "Override: border-0, rounded-xl — shadow-drop-small retained",
  "evidence": "rules-main.png zoomed 2× — card edges blend into canvas, no 1px line visible",
  "note": "Only these three overrides; all other classes from precedent retained verbatim"
}
```

**Validation:** if `precedent_reuse[]` is empty AND a sibling feature exists in the module, the plan is invalid. If `figma_deltas[]` claims a delta that isn't backed by a screenshot observation in `visual_inventory[]`, the plan is invalid.
