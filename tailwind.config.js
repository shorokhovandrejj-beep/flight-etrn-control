/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  // Тёмная тема включается классом `dark` на <html>
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      colors: {
        // Матовый чёрный — основной акцент интерфейса
        matte: {
          DEFAULT: '#111111',
          soft: '#1a1a1a',
          hover: '#000000',
        },
      },
      boxShadow: {
        matte: '0 4px 20px rgba(0,0,0,0.15)',
        lift: '0 14px 40px rgba(0,0,0,0.18)',
      },
    },
  },
  plugins: [],
};
