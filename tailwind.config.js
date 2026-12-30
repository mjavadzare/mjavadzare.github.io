/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "selector",
  content: [
    "./index.html",
    "./fa/index.html",
    "./404.html",
    "./demos/**/*.html",
    "./assets/js/**/*.js",
    "./src/**/*.{js,mjs,html}",
    "./scripts/**/*.mjs",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Outfit", "Shabnam", "sans-serif"],
        mono: ['"DM Mono"', "monospace"],
      },
      opacity: {
        8: "0.08",
        12: "0.12",
        14: "0.14",
        22: "0.22",
      },
    },
  },
  plugins: [],
};
