/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: 'rgb(var(--color-cream) / <alpha-value>)',
        white: 'rgb(var(--color-surface) / <alpha-value>)',
        ink: 'rgb(var(--color-ink) / <alpha-value>)',
        'ink-soft': 'rgb(var(--color-ink-soft) / <alpha-value>)',
        peach: { bg: 'rgb(var(--color-peach-bg) / <alpha-value>)', border: 'rgb(var(--color-peach-border) / <alpha-value>)' },
        sky: { bg: 'rgb(var(--color-sky-bg) / <alpha-value>)', border: 'rgb(var(--color-sky-border) / <alpha-value>)' },
        lav: { bg: 'rgb(var(--color-lav-bg) / <alpha-value>)', border: 'rgb(var(--color-lav-border) / <alpha-value>)' },
        mint: { bg: 'rgb(var(--color-mint-bg) / <alpha-value>)', border: 'rgb(var(--color-mint-border) / <alpha-value>)' },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      boxShadow: {
        clay: 'var(--shadow-clay)',
        'clay-sm': 'var(--shadow-clay-sm)',
        'clay-inset': 'var(--shadow-clay-inset)',
      },
    },
  },
  plugins: [],
};
