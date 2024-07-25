/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: "'Gelasio', serif",
        sans: "'Plus Jakarta Sans', sans-serif",
      }
    },
  },
  plugins: [],
}

