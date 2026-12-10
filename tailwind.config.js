/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // <-- TAMBAHKAN BARIS INI
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1c4234", // hijau tua
        accent: "#95d5b2",   // hijau muda
        neutral: "#f0fdf4",
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        manrope: ["Manrope", "sans-serif"],
      },
    },
  },
  plugins: [],
};