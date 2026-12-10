/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
    './lib/gallery-layouts.js',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      cursor: {
        pointer: 'var(--site-pointer, pointer)',
      },
      fontFamily: {
        sans: ['var(--font-instrument-sans)', 'system-ui', 'sans-serif'],
      },
      colors: {
        blue: {
          50: '#f6fafe',
          100: '#edf4fc',
          200: '#d9e8f9',
          300: '#b1cff3',
          400: '#75aae9',
          500: 'rgb(var(--brand-blue) / <alpha-value>)',
          600: '#1b65bd',
          700: '#15549d',
          800: '#0f427b',
          900: '#0a325e',
          950: 'rgb(var(--brand-ink) / <alpha-value>)',
        },
        slate: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e4e7eb',
          300: '#c3ccd4',
          400: '#a1aebb',
          500: '#5b728a',
          600: '#405a76',
          700: '#274564',
          800: '#163658',
          900: 'rgb(var(--brand-ink) / <alpha-value>)',
          950: '#06203d',
        },
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
