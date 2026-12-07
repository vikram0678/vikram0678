/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', '"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Manrope"', 'sans-serif'],
        mono: ['"DM Mono"', '"JetBrains Mono"', 'monospace'],
      },
      colors: {
        ai: {
          bg: '#05070e',
          surface: '#0a0e19',
          card: '#0e1424',
          cardHover: '#131b31',
          border: 'rgba(56, 189, 248, 0.18)',
          borderHover: 'rgba(56, 189, 248, 0.45)',
          cyan: '#00f5ff',
          teal: '#14b8a6',
          purple: '#a855f7',
          emerald: '#10b981',
          amber: '#f59e0b',
          muted: '#94a3b8',
        },
        minimal: {
          bg: '#05070e',
          surface: '#0a0e19',
          text: '#f1f5f9',
          muted: '#94a3b8',
          border: 'rgba(56, 189, 248, 0.18)',
          accent: '#00f5ff',
        }
      },
      animation: {
        'pulse-glow': 'pulse-glow 2.5s infinite ease-in-out',
        'scanline': 'scanline 8s linear infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.9' },
        },
        'scanline': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
      }
    },
  },
  plugins: [],
}
