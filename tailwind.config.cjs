 /** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'brand-olive': '#556B2F',
        'brand-mustard': '#BDB76B',
        'brand-thick-green': '#006400',
        'brand-light-green': '#90EE90',
        'light-bg': '#F5F5FF',
        'light-text': '#111827',
        'light-card-bg': '#FFFFFF',
        'dark-bg': '#111827',
        'dark-text': '#E5E7EB',
        'dark-card-bg': '#1F2937',
      },
      keyframes: {
        toastIn: { '0%': { transform: 'translateY(100%)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        toastOut: { '0%': { transform: 'translateY(0)', opacity: '1' }, '100%': { transform: 'translateY(100%)', opacity: '0' } },
      },
      animation: {
        toastIn: 'toastIn 0.3s ease-out forwards',
        toastOut: 'toastOut 0.3s ease-in forwards',
      },
    },
  },
  plugins: [],
}
