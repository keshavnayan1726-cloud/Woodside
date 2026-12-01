/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        velvet: {
          950: '#100206',
          900: '#140409',
          850: '#18050b',
          800: '#1C060C',
          750: '#26070F',
          700: '#2A0A12',
          650: '#2E0C14',
          600: '#4A0E18',
          500: '#5C101C',
          400: '#A51C30',
        },
        gold: {
          700: '#8C6A2F',
          500: '#C9A24B',
          300: '#E8CF8F',
          200: '#F2E2B0',
        },
        ivory: '#F3EAD8',
        stonewarm: '#B3A493',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
