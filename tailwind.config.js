/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        sandal: {
          50: '#FBF3E0',
          100: '#F5EFE0',
          200: '#E8D5B7',
          300: '#D4B896',
          400: '#B8935A',
          500: '#8B5A2B',
          600: '#6B4A1A',
          700: '#5C3A21',
          800: '#3A2410',
          900: '#1A0F05',
          950: '#0D0805',
        },
        cinnabar: {
          400: '#D44A4A',
          500: '#B33A3A',
          600: '#8B2A2A',
          700: '#6B2020',
        },
        gold: {
          300: '#FFE066',
          400: '#FFD700',
          500: '#D4A04A',
        }
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', '"Source Han Serif SC"', 'serif'],
        sans: ['"Noto Sans SC"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
};
