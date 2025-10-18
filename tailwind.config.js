// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  // 'content' SANGAT PENTING agar Tailwind memindai file .vue kita
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Dikosongkan, karena kita sudah pakai @theme di style.css
    },
  },
  plugins: [],
}