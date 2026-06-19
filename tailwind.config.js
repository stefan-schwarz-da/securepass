/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // PC-Mentor Markenfarben (aus dem Logo entnommen)
        brand: {
          blue: "#0E6BAA",
          "blue-dark": "#0A527F",
          orange: "#F39200",
          green: "#80BA27",
          gray: "#6D6E71",
        },
      },
      fontFamily: {
        sans: ["system-ui", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
