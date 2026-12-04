/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: {
          light: '#faf8f5',
          dark: '#0f1012',
        },
        band: {
          light: '#f3efe9',
          dark: '#15171b',
        },
        surface: {
          light: '#ffffff',
          dark: '#191b20',
        },
      },
    },
  },
  plugins: [],
};
