/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  safelist: ['flex'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      colors: {
        brand: {
          50: '#fff8f1',
          100: '#fdeee4',
          200: '#fad6bc',
          300: '#f8b067',
          400: '#dd953f',
          500: '#be7f35',
          600: '#a06b2b',
          700: '#855822',
          800: '#6d471a',
          900: '#4e3210',
          950: '#2c1a06',
        },
      },
    },
  },
  plugins: [],
};
