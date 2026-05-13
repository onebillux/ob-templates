# Shadows

Neumorphic shadow system defined in `src/assets/DesignTokens/Base/shadow.css`.

## CSS Variables

```css
:root {
  --inner-shadow-small: inset -1px -1px 0px #fff, inset 1px 1px 1px rgba(13,39,80,0.18);
  --drop-shadow-small: -2px -2px 4px #fff, 2px 2px 4px rgba(0,0,0,0.25);
  --input-shadow: inset 2px 2px 2px rgba(78,78,78,0.4), inset -2px -2px 0px rgba(255,255,255,0.9);
  --drop-shadow-medium: -2px -2px 4px #fff, 2px 2px 4px rgba(0,0,0,0.25);
  --inner-shadow-medium: inset -2px -2px 4px #fff, inset 2px 2px 4px rgba(0,0,0,0.25);
  --drop-shadow-large: -4px -4px 8px #fff, 4px 4px 8px rgba(13,39,80,0.18);
  --inner-shadow-large: inset -4px -4px 8px #fff, inset 4px 4px 8px rgba(13,39,80,0.18);
}
```

## Tailwind Mappings

| Class | Variable | Usage |
|-------|----------|-------|
| `shadow-input` | `--input-shadow` | Neumorphic inset shadow for form inputs |
| `shadow-input-hover` | Custom | Primary-tinted neumorphic on focus |
| `shadow-drop` | `--drop-shadow-medium` | Cards, elevated surfaces |
| `shadow-drop-small` | `--drop-shadow-small` | Subtle elevation |
| `shadow-drop-large` | `--drop-shadow-large` | High elevation |
| `shadow-inner` | `--inner-shadow-medium` | Pressed/inset surfaces |
| `shadow-inner-small` | `--inner-shadow-small` | Active nav items, hover states |
| `shadow-inner-large` | `--inner-shadow-large` | Deep inset |
| `shadow-lg` | Tailwind default | Tables |
| `shadow-xl` | Tailwind default | Prominent cards |
| `shadow-md` | Tailwind default | Fieldsets |

## Neumorphic Design Pattern

The app uses a neumorphic (soft UI) design:

- **Inputs**: `bg-black/5` + `shadow-input` → on focus: `bg-primary/5` + `shadow-input-hover`
- **Cards**: `bg-surface-primary` + `shadow-drop`
- **Active nav**: `bg-primary/40` + `shadow-inner-small` + `ring-4 ring-primary/10`
- **Hover**: `hover:shadow-inner-small` (nav), `hover:bg-primary/5` (tables)
- **Content bg**: `linear-gradient(62deg, #8ec5fc3b 0%, #e0c3fc6b 100%)`
