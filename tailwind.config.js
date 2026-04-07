/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    "node_modules/flowbite-react/lib/esm/**/*.js"
  ],
  theme: {
    extend: {
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        raleway: ['Raleway', 'sans-serif'],
      },
      colors: {
        cielo: {
          50:  '#F7FBFF',
          100: '#EEF6FF',
          200: '#DDEEFF',
          300: '#A8D4F5',
          400: '#5B9FD4',
          500: '#3A7FC1',
          600: '#1A5A9A',
          900: '#0F2E52',
        }
      }
    },
  },
  plugins: [
    require('flowbite/plugin')
  ],
}