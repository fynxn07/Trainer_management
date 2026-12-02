/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      colors: {
        navy: { 950: '#0a1a3f', 900: '#0f2557', 800: '#16327a', 700: '#1e429f' },
        brand: { 50: '#eff5ff', 100: '#dbe8fe', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8' },
      },
      boxShadow: { card: '0 1px 2px rgba(15,37,87,.06), 0 1px 3px rgba(15,37,87,.08)' },
    },
  },
  plugins: [],
};
