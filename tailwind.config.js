/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F5F0E8',
        paper: '#EDE8DF',
        'card-a': '#EAE4DA',
        'card-b': '#F0ECE4',
        ink: '#1A1814',
        ink2: '#2E2B26',
        stone: '#6B6560',
        pebble: '#A09990',
        light: '#D4CEC6',
        'week-1': '#C0392B',
        'week-2': '#4A7C59',
        'week-3': '#2C5F8A',
        'week-4': '#1A1814',
        'week-5': '#8B4513',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', "'Helvetica Neue'", 'sans-serif'],
      },
      letterSpacing: {
        tight: '-0.02em',
      },
      lineHeight: {
        relaxed: '1.6',
      },
      borderRadius: {
        card: '10px',
        pill: '5px',
      },
      maxWidth: {
        content: '1100px',
      },
    },
  },
  plugins: [],
}
