/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy:   '#0B1B5E',
        brand:  '#1A3CFF',
        orange: '#FF6B35',
        mint:   '#00C9A7',
        purple: '#C850C0',
      },
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease both',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: 0, transform: 'translateY(16px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        }
      }
    }
  },
  plugins: [],
}
