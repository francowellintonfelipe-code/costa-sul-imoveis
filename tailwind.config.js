/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#6b7c93',
          500: '#486581',
          600: '#334e68',
          700: '#243b53',
          800: '#16263d',
          900: '#0d1b2a',
          950: '#07111e',
        },
        gold: {
          50: '#fdfaef',
          100: '#faf0d7',
          200: '#f3dea8',
          300: '#ebc778',
          400: '#e2b04c',
          500: '#d4a22d',
          600: '#b8841f',
          700: '#936319',
          800: '#7a4e1a',
          900: '#68401b',
        },
        sand: {
          50: '#faf8f4',
          100: '#f3efe5',
          200: '#e6ddc8',
          300: '#d4c5a0',
          400: '#c1ac76',
          500: '#b2965a',
          600: '#a0844b',
          700: '#856a3f',
          800: '#6f573a',
          900: '#5d4933',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.6s ease-out',
        slideUp: 'slideUp 0.5s ease-out',
        scaleIn: 'scaleIn 0.3s ease-out',
      },
    },
  },
  plugins: [],
};
