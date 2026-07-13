/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: "'Mulish', sans-serif",
        sans: "'Mulish', sans-serif",
      },
      colors: {
        'dm-teal': '#0B6C80',
        'dm-accent': '#F5A81C',
        'dm-gray': '#4D4D4D',
      },
    },
  },
  plugins: [],
}
