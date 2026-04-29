/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6366f1',
        secondary: '#ec4899',
        accent: '#06b6d4'
      },
      fontFamily: {
        sans: ['Segoe UI', 'Roboto', 'sans-serif']
      }
    }
  },
  plugins: []
}
