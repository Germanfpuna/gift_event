// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      transformStyle: {
        '3d': 'preserve-3d'
      }
    }
  },
  plugins: [],
}
