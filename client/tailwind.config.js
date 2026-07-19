/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      colors: {
        'brand-primary': '#0F766E', // Teal-700
        'brand-secondary': '#16A34A', // Green-600
        'brand-accent': '#F59E0B', // Amber-500
        'brand-bg': '#FAFAFA',
        'bolt-dark': '#293C35',
        'bolt-card': '#33463D',
        'bolt-green': '#289862',
        'bolt-text': '#D1D5DB'
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      }
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: ["light", "dark"],
  },
}
