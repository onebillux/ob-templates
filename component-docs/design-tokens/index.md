# Design Tokens

Pricing-studio uses Tailwind CSS (NO `obds-` prefix) with CSS custom properties for theming.

- [Colors](./colors.md): CSS color variables, Tailwind mappings, and unmapped color rules.
- [color-map.json](./color-map.json): **Primary lookup** — Figma hex → CSS variable → Tailwind class. Read this first when resolving any Figma fill color. Also documents broken/undefined tokens to avoid.
- [Spacing](./spacing.md): Spacing scale and padding/gap patterns.
- [Shadows](./shadows.md): Neumorphic shadow system.
- [Border Radius](./border-radius.md): Border radius conventions.
- [Typography](./typography.md): Font families, sizes, weights, line heights, and Figma→Tailwind mapping.

## Tailwind Config

File: `tailwind.config.js`

```js
// Extends default theme with design tokens from:
// src/assets/DesignTokens/Tokens.js
// → backgroundColors, borderColors, shadow, spacings, textColors

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: 'rgb(var(--primaryThemeColor)/<alpha-value>)',
        ...backgroundColors,
      },
      padding: { ...spacings },
      margin: { ...spacings },
      gap: { ...spacings },
      spacing: { ...spacings },
      textColor: { ...textColors },
      borderColor: { ...borderColors },
      fontFamily: {
        sans: ['Lato', ...defaultTheme.fontFamily.sans],
        display: ['Lexend', ...defaultTheme.fontFamily.sans],
      },
      boxShadow: { ...shadow },
    },
  },
  plugins: ['@tailwindcss/forms', '@tailwindcss/typography'],
}
```
