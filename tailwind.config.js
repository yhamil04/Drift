/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Light mode colors
        background: '#FFFFFF',
        surface: '#F8F9FA',
        'surface-elevated': '#FFFFFF',
        primary: '#1A1A1A',
        secondary: '#6B7280',
        muted: '#9CA3AF',
        border: '#E5E7EB',
        accent: '#3B82F6',
        'accent-muted': '#93C5FD',
        danger: '#EF4444',
      },
    },
  },
  plugins: [],
}

