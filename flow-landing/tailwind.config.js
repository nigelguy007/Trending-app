/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ground: "#0B0F14",
        surface: "#131A22",
        surface2: "#1C242E",
        ink: "#EDEFF2",
        inkSoft: "#8B96A3",
        line: "#232C36",
        teal: "#3EDCB4",
        violet: "#8477F2",
        coral: "#FF7A59",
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
