export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          500: '#6366F1',
          600: '#4F46E5',
          700: '#4338CA',
        },
        accent: '#06B6D4',
        violet: '#8B5CF6',
      },
    },
  },
  plugins: [],
}
