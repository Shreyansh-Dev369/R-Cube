/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        recykal: {
          50: '#F0FDF4',
          100: '#DCFCE7',
          200: '#BBF7D0',
          300: '#86EFAC',
          400: '#4ADE80',
          500: '#00B050', // Core Brand Green
          600: '#009543',
          700: '#007A37',
          800: '#0E4429',
          900: '#092C1A',
          forest: '#062013',
          dark: '#082516',
          lime: '#84CC16',
          mint: '#ECFDF5',
          cream: '#F8FAF7',
          surface: '#F4F9F5',
        },
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 176, 80, 0.08), 0 2px 6px -1px rgba(0, 0, 0, 0.04)',
        'card': '0 10px 30px -5px rgba(9, 44, 26, 0.06), 0 4px 10px -2px rgba(0, 0, 0, 0.02)',
        'glow': '0 0 35px -5px rgba(0, 176, 80, 0.35)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
};
