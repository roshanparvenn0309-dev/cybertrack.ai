module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'charcoal': '#1a1a1a',
        'light-gray': '#d1d5db',
        'critical': '#ef4444',
        'warning': '#f97316',
        'safe': '#22c55e',
        'ai-analysis': '#3b82f6',
        'purple': '#9333ea',
      },
      borderRadius: {
        'md': '0.375rem',
      },
      boxShadow: {
        'glass': '0 4px 30px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
}