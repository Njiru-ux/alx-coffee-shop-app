/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#C67C4E',
        dark: {
          DEFAULT: '#2F2D2C',
          light: '#52555A',
        },
        gray: {
          DEFAULT: '#9B9B9B',
          light: '#E3E3E3',
        },
        background: {
          light: '#F9F9F9',
          dark: '#1C1C1C',
        }
      },
      fontFamily: {
        // You can add custom fonts here
      },
    },
  },
  plugins: [],
}