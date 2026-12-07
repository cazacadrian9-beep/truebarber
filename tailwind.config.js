/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#6F3417",
          soft: "#8B4A2A",
        },
        surface: {
          DEFAULT: "#0A0A0A",
          raised: "#141414",
          light: "#F4F4F2",
        },
      },
      fontFamily: {
        display: ['"Syne"', "sans-serif"],
        sans: ['"Outfit"', "sans-serif"],
      },
      boxShadow: {
        dock: "0 12px 40px rgba(0,0,0,0.45)",
      },
    },
  },
  plugins: [],
};
