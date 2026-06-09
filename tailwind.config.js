/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        parchment: {
          50: '#fdf8f0',
          100: '#f9eed8',
          200: '#f2d9a8',
          300: '#e8bf72',
          400: '#dca045',
          500: '#c8852a',
          600: '#a86820',
          700: '#86501c',
          800: '#6b3f1c',
          900: '#58341b',
        },
        ink: {
          DEFAULT: '#2c1810',
          light: '#4a2c1a',
          faded: '#7a5c42',
        },
        gold: {
          DEFAULT: '#c9973a',
          light: '#e8c068',
          dark: '#9a6f22',
        },
      },
      fontFamily: {
        serif: ['"Palatino Linotype"', 'Palatino', 'Georgia', 'serif'],
        display: ['"Times New Roman"', 'Times', 'serif'],
      },
    },
  },
  plugins: [],
}
