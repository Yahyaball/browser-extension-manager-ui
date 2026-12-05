const themeVariants = require("tailwindcss-theme-variants");

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  plugins: [themeVariants()],
  themeVariants: ["dark", "light"],
};
