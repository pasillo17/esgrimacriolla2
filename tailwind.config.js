import forms from '@tailwindcss/forms';
import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './index.tsx',
    './App.tsx',
    './constants.ts',
    './components/**/*.{ts,tsx}',
    './data/**/*.{ts,tsx}',
    './services/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#8B5A2B',
        oxblood: '#6B1D14',
        brass: '#CAA462',
        parchment: '#EFE6D5',
        gold: 'rgb(var(--color-gold) / <alpha-value>)',
        void: 'rgb(var(--color-void) / <alpha-value>)',
        divider: 'rgb(var(--color-divider) / <alpha-value>)',
        'card-depth': 'rgb(var(--color-card-depth) / <alpha-value>)',
        stone: {
          100: 'rgb(var(--color-text-100) / <alpha-value>)',
          200: 'rgb(var(--color-text-200) / <alpha-value>)',
          300: 'rgb(var(--color-text-300) / <alpha-value>)',
          400: 'rgb(var(--color-text-400) / <alpha-value>)',
          500: 'rgb(var(--color-text-500) / <alpha-value>)',
          600: 'rgb(var(--color-text-600) / <alpha-value>)',
          700: 'rgb(var(--color-text-700) / <alpha-value>)',
          800: 'rgb(var(--color-text-800) / <alpha-value>)',
          900: 'rgb(var(--color-text-900) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", 'system-ui', '-apple-system', 'sans-serif'],
        display: ["'Plus Jakarta Sans'", 'system-ui', '-apple-system', 'sans-serif'],
        heritage: ["'Plus Jakarta Sans'", 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Georgia', "'Times New Roman'", 'serif'],
        criolloDisplay: ["'Antonio'", "'Plus Jakarta Sans'", 'sans-serif'],
        criolloSerif: ['Georgia', "'Times New Roman'", 'serif'],
        combatDisplay: ["'Antonio'", "'Plus Jakarta Sans'", 'sans-serif'],
        combatSans: ["'Plus Jakarta Sans'", 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [forms, typography],
};
