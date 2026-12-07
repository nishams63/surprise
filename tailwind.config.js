/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        blush: { 50: "#fff6f7", 100: "#fde8ec", 200: "#f9d0d9", 300: "#f3aebf", 400: "#e98aa3" },
        wine: { 500: "#9b2a46", 600: "#7f1d37", 700: "#64142b", 800: "#4a0e20", 900: "#2c0613" },
        cream: { 50: "#fffcf7", 100: "#fbf3e7", 200: "#f4e6d0" },
        rosegold: { 300: "#f1c3a8", 400: "#e3a585", 500: "#c98b6b", 600: "#a86e52" },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
        script: ['"Great Vibes"', "cursive"],
        body: ['"Jost"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(233,138,163,0.45), 0 0 90px rgba(201,139,107,0.25)",
        card: "0 30px 80px -20px rgba(44,6,19,0.55)",
      },
    },
  },
  plugins: [],
};
