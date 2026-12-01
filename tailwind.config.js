export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: {
    colors: { red: { DEFAULT: "#ef2d35", dark: "#c81e26" }, ink: "#000", paper: "#f3f1ee", cobalt: "#1f3ad6", hot: "#ff3d8b", mustard: "#f5b800" },
    fontFamily: { serif: ['"Bodoni Moda"', "Didot", "Georgia", "serif"], sans: ["Manrope", "system-ui", "sans-serif"] },
  } },
  plugins: [],
};
