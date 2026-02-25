/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./public/index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F2742',
          50: '#F2F6FB',
          100: '#E3ECF6',
          200: '#C5D9ED',
          300: '#9BBEDC',
          400: '#6F9CC7',
          500: '#4C7FB0',
          600: '#346598',
          700: '#26507A',
          800: '#1A3A5D',
          900: '#0F2742',
        },
        secondary: {
          DEFAULT: '#C9A227',
          50: '#FFFBEF',
          100: '#FEF4D8',
          200: '#FDE9B0',
          300: '#FAD982',
          400: '#F3C855',
          500: '#E6B238',
          600: '#C9A227',
          700: '#A6861D',
          800: '#7A6217',
          900: '#5C4A14',
        },
        accent: {
          DEFAULT: '#F4EFE3',
          50: '#FFFFFF',
          100: '#FEFCF8',
          200: '#FCF8EF',
          300: '#F9F3E6',
          400: '#F6F1E2',
          500: '#F4EFE3',
          600: '#E9E2D2',
          700: '#DCCFAF',
          800: '#CFBC8B',
          900: '#B8A16B',
        },
      },
    },
  },
  plugins: [],
}
