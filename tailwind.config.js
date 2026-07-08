/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // <-- ESTA É A LINHA MÁGICA!
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}