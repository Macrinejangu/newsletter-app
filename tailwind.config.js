/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#f5f1eb',
        ink: '#2e2a38',
        'ink-soft': '#6b6577',
        peach: { bg: '#fff7f4', border: '#fcded2' },
        sky: { bg: '#f4faff', border: '#d6eaf8' },
        lav: { bg: '#faf8ff', border: '#e5dcf9' },
        mint: { bg: '#f2fdf7', border: '#d3f3e5' },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      boxShadow: {
        clay: '8px 8px 20px 0px #d5cdc5, -8px -8px 16px 0px white',
        'clay-sm': '4px 4px 10px 0px #d5cdc5, -4px -4px 8px 0px white',
        'clay-inset': 'inset 2px 2px 4px 0px rgba(0,0,0,0.08), inset -2px -2px 4px 0px rgba(255,255,255,0.5)',
      },
    },
  },
  plugins: [],
};
