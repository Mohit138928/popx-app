/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "popx-bg": "#F7F8F9",
        "popx-purple": "#6C25FF",
        "popx-purple-light": "#6C25FF4B",
        "popx-text": "#1D2226",
      },
      fontFamily: {
        rubik: ["Rubik", "sans-serif"],
      },
    },
  },
  plugins: [],
};
