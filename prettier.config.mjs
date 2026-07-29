/** @type {import("prettier").Config} */
const config = {
  plugins: ["prettier-plugin-tailwindcss"],
  tailwindStylesheet: "./styles/globals.css",
  printWidth: 90,
  semi: true,
  singleQuote: false,
  trailingComma: "all",
};

export default config;
