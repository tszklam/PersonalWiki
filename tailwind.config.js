/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg: '#080B12',
        surface: '#0F1117',
        card: '#13161E',
        border: '#1E2230',
        purple: '#7C3AED',
        'purple-light': '#8B5CF6',
      },
    },
  },
  plugins: [],
}
