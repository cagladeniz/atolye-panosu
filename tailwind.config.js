/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1B222C",
        inkLight: "#262F3B",
        paper: "#F6F1E4",
        paperDim: "#EDE6D3",
        mustard: "#E8A33D",
        teal: "#3E8989",
        clay: "#B5502E",
        line: "#3A4452",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
      boxShadow: {
        pin: "0 6px 16px -4px rgba(0,0,0,0.35)",
      },
    },
  },
  plugins: [],
};
