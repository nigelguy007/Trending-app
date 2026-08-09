/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        porcelain: "#F5F6F4",
        panel: "#FFFFFF",
        ink: "#181D22",
        inkSoft: "#5A636C",
        line: "#E3E6E2",
        carbon: "#2B4C9B",
        carbonDeep: "#16264F",
        carbonSoft: "#EDF1FA",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
