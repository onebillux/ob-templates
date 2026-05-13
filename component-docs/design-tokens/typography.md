# Typography

## Font Families

| Class | Font | Usage |
|-------|------|-------|
| `font-sans` | Lato | Body text, labels, inputs (default) |
| `font-display` | Lexend | Headings, page titles, branding strip |

---

## Base Font Size

```css
/* src/index.scss */
:root { --fontSize: 0.9rem; }
html  { font-size: var(--fontSize); }
```

All `rem` values scale with `--fontSize`. Tenant can override this variable. Default `1rem` = `0.9rem` in this app.

---

## Font Sizes

| Tailwind Class | Computed Size | Usage |
|---|---|---|
| `text-xs` | 0.72rem (~10.4px) | Helper text, captions, badge labels |
| `text-sm` | 0.81rem (~11.6px) | Secondary labels, table cell text |
| `text-base` | 0.9rem (~12.9px) | Default body, form inputs |
| `text-xl` | 1.125rem (~16.1px) | Section headings |
| `text-2xl` | 1.41rem (~20px) | Page titles |
| `text-3xl` | 1.76rem (~25px) | Display headings |

---

## Font Weights

| Tailwind Class | Value | Usage |
|---|---|---|
| `font-normal` | 400 | Default body text, table cells |
| `font-medium` | 500 | Labels, nav items, tab titles |
| `font-semibold` | 600 | Section headings, card titles |
| `font-bold` | 700 | Page titles, branding strip text, strong emphasis |

---

## Line Heights

| Tailwind Class | Value | Usage |
|---|---|---|
| `leading-none` | 1 | Compact badges, chips |
| `leading-tight` | 1.25 | Headings, title strips |
| `leading-snug` | 1.375 | Sub-headings |
| `leading-normal` | 1.5 | Body text (default) |
| `leading-relaxed` | 1.625 | Form helper text |

---

## Common Text Patterns

### Page / branding strip title
```jsx
<span className="font-display font-bold text-xl text-white leading-tight">
  {title}
</span>
```

### Section heading
```jsx
<h2 className="font-semibold text-base text-color-base">
  {heading}
</h2>
```

### Form label
```jsx
<label className="font-medium text-sm text-gray-700">
  {label}
</label>
```

### Table header cell
```jsx
<th className="font-semibold text-sm text-color-base">
  {column}
</th>
```

### Table body cell
```jsx
<td className="font-normal text-sm text-gray-900">
  {value}
</td>
```

### Input placeholder
```
text-gray-400 (Tailwind default — no custom variable)
```

### Helper / error text
```jsx
<span className="font-normal text-xs text-gray-500">{helperText}</span>
<span className="font-normal text-xs text-red-500">{errorText}</span>
```

### Badge / status label
```jsx
<span className="font-medium text-xs leading-none">
  {status}
</span>
```

---

## Figma → Tailwind Font Mapping

When Extract reads a Figma TEXT node:

| Figma property | Map to |
|---|---|
| `fontFamily: "Lato"` | `font-sans` |
| `fontFamily: "Lexend"` | `font-display` |
| `fontWeight: 400` | `font-normal` |
| `fontWeight: 500` | `font-medium` |
| `fontWeight: 600` | `font-semibold` |
| `fontWeight: 700` | `font-bold` |
| `lineHeight: { unit: "AUTO" }` | `leading-normal` |
| `lineHeight: { unit: "PIXELS", value: N }` | compute closest Tailwind class or use `leading-[Npx]` |
| `lineHeight: { unit: "PERCENT", value: N }` | compute `N/100` → closest Tailwind class |
| `fontSize` | find closest class in size table above; use `text-[Npx]` if no match |
