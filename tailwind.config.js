import { default as defaultTheme } from 'tailwindcss/defaultTheme'
import {
  backgroundColors,
  borderColors,
  shadow,
  spacings,
  textColors,
} from './src/assets/DesignTokens/Tokens'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    fontSize: {
      sm: '0.9rem',
      xs: '0.8rem',
      base: '1rem',
      xl: '1.25rem',
      '2xl': '1.563rem',
      '3xl': '1.953rem',
      '4xl': '2.441rem',
      '5xl': '3.052rem',
    },
    extend: {
      colors: {
        primary: 'rgb(var(--primaryThemeColor)/<alpha-value>)',
        midred: '#a95a5a', //this used for trial description,
        ...backgroundColors,
      },
      padding: {
        ...spacings,
      },
      margin: {
        ...spacings,
      },
      gap: { ...spacings },
      spacing: { ...spacings },

      textColor: {
        ...textColors,
      },
      borderColor: { ...borderColors },
      fontFamily: {
        sans: ['Lato', ...defaultTheme.fontFamily.sans],
        display: ['Lexend', ...defaultTheme.fontFamily.sans],
      },
      boxShadow: {
        ...shadow,
        'input-hover': [
          '0px 4px 4px rgb(var(--primaryThemeColor)/0.25)',
          'inset 1px 1px 2px rgb(var(--primaryThemeColor)/0.5)',
          'inset -1px -1px 2px rgba(255, 255, 255, 0.9)',
          '2px 0px 2px rgb(var(--primaryThemeColor)/0.25)',
        ],
        'neum-hover': [
          '2px 2px 12px -2px rgb(var(--primaryThemeColor)/0.5)',
          'inset 1px 1px 2px rgb(var(--primaryThemeColor)/0.5)',
          'inset -1px -1px 2px rgba(255, 255, 255, 1)',
          // '2px 0px 2px rgb(var(--primaryThemeColor)/0.25)',
        ],
      },
      keyframes: {
        slideUpAndFade: {
          from: { opacity: 0, transform: 'translateY(2px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        slideRightAndFade: {
          from: { opacity: 0, transform: 'translateX(-2px)' },
          to: { opacity: 1, transform: 'translateX(0)' },
        },
        slideDownAndFade: {
          from: { opacity: 0, transform: 'translateY(-2px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        slideLeftAndFade: {
          from: { opacity: 0, transform: 'translateX(12px)' },
          to: { opacity: 1, transform: 'translateX(0)' },
        },
        hide: {
          from: { opacity: 1 },
          to: { opacity: 0 },
        },
        slideIn: {
          from: {
            transform: 'translateX(calc(100% + var(--viewport-padding)))',
          },
          to: { transform: 'translateX(0)' },
        },
        swipeOut: {
          from: { transform: 'translateX(var(--radix-toast-swipe-end-x))' },
          to: { transform: 'translateX(calc(100% + var(--viewport-padding)))' },
        },
        zoomOut: {
          '0%': { transform: 'scale(0%)' },
          '50%': { transform: 'scale(80%)' },
          '100%': { transform: 'scale(120%)' },
        },
      },
      animation: {
        slideUpAndFade: 'slideUpAndFade 400ms cubic-bezier(0.16, 1, 0.3, 1)',
        slideRightAndFade:
          'slideRightAndFade 400ms cubic-bezier(0.16, 1, 0.3, 1)',
        slideDownAndFade:
          'slideDownAndFade 400ms cubic-bezier(0.16, 1, 0.3, 1)',
        slideLeftAndFade:
          'slideLeftAndFade 400ms cubic-bezier(0.16, 1, 0.3, 1)',
        hide: 'hide 100ms ease-in',
        slideIn: 'slideIn 150ms cubic-bezier(0.16, 1, 0.3, 1)',
        swipeOut: 'swipeOut 100ms ease-out',
        zoomOut: 'zoomOut 300ms cubic-bezier(1,-0.01,.04,1.43)',
      },
    },
  },
  // variants: {
  //   extend: {
  //     backgroundColor: ['hover'],
  //     textColor: ['hover'],
  //   },
  // },
  // eslint-disable-next-line no-undef
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
}
