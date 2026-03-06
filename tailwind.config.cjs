/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#050816",
        secondary: "#aaa6c3",
        tertiary: "#151030",
        "black-100": "#100d25",
        "black-200": "#090325",
        "white-100": "#f3f3f3",
        "neon-blue": "#00f3ff",
        "red-accent": "#ff003c",
      },
      boxShadow: {
        card: "0px 35px 120px -15px #211e35",
        neon: "0 0 5px #00f3ff, 0 0 20px #00f3ff",
        "neon-red": "0 0 5px #ff003c, 0 0 20px #ff003c",
      },
      screens: {
        xs: "450px",
      },
    },
  },
  plugins: [],
};
