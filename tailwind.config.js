/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#06070A',
        surface: '#0E121D',
        primary: '#1D4ED8', // Dark Cobalt Blue
        accent: '#60A5FA', // Light Ice Blue
        secondary: '#3B82F6', // Cobalt Highlight
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}

