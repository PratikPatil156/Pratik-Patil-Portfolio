/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          950: '#060606',
          900: '#0a0a0a',
          850: '#111111',
          800: '#161616',
          700: '#222222',
        },
        lime: {
          accent: '#ccff00',
          glow: 'rgba(204, 255, 0, 0.4)',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      letterSpacing: {
        widest: '.2em',
        mega: '.35em',
      }
    },
  },
  plugins: [],
}
