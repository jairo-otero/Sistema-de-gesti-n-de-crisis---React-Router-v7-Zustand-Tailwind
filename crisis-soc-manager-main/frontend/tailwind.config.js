/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': '#050b14',
        'surface': '#0a1628',
        'surface2': '#0d1f38',
        'border': '#1a3a5c',
        'accent': '#00d4ff',
        'green': '#00ff88',
        'red': '#ff3366',
        'yellow': '#ffd700',
        'orange': '#ff8c00',
        'text': '#c8d8e8',
        'muted': '#4a6a8a',
      },
      fontFamily: {
        'mono': ['Share Tech Mono', 'monospace'],
        'sans': ['Exo 2', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 2s ease-in-out infinite',
        'grid-move': 'gridMove 20s linear infinite',
      },
      keyframes: {
        gridMove: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '40px 40px' },
        }
      }
    },
  },
  plugins: [],
}