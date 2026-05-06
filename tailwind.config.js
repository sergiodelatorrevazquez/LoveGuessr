/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#e91e63', dark: '#c2185b', light: '#f8bbd0' },
        secondary: '#ff6f00',
        accent: '#00bcd4',
        dark: '#1a1a2e',
        darker: '#0f0f1a',
        card: { DEFAULT: '#16213e', light: '#1a2744' },
        success: '#4caf50',
        warning: '#ff9800',
        text: { DEFAULT: '#e0e0e0', muted: '#9e9e9e' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
