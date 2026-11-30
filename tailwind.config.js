/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f6f7f9',
          100: '#eceef2',
          200: '#d4d8e0',
          300: '#aab2c2',
          400: '#78849c',
          500: '#525e75',
          600: '#3b4659',
          700: '#2c3547',
          800: '#1f2636',
          900: '#141925',
        },
        royal: {
          50: '#eef3fb',
          100: '#d6e2f4',
          200: '#aec5e9',
          300: '#7ba0db',
          400: '#4a78c4',
          500: '#2d5aa8',
          600: '#1f4684',
          700: '#193a6c',
          800: '#152e54',
          900: '#0f1f3a',
        },
        gold: {
          100: '#f5ecd2',
          200: '#ecd9a4',
          300: '#dcc173',
          400: '#c9a64b',
          500: '#b18a35',
        },
        cream: '#faf8f3',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 24px -8px rgba(20, 25, 37, 0.12)',
        card: '0 10px 40px -16px rgba(20, 25, 37, 0.18)',
        deep: '0 30px 70px -24px rgba(15, 31, 58, 0.35)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.8s ease both',
        'scale-in': 'scale-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};
