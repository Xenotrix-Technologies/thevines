import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          white: "#FFFFFF",
          smoke: "#BEBEBE",
          background: "#EBEBEB",
          text: "#424141",
          footer: "#000000",
          "footer-text": "#FFFFFF",
          honeydew: "#EBEBEB",
          forest: "#424141",
          botanical: "#2E2D2D",
          sage: "#A6A6A6",
          gold: "#BEBEBE",
          ink: "#424141",
          light: "#EBEBEB",
          border: "#A6A6A6",
          subtle: "#BEBEBE",
          gray: "#424141",
          charcoal: "#424141",
          darkgray: "#2E2D2D",
          deep: "#000000",
          black: "#000000",
        },
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "Cambria", "'Times New Roman'", "Times", "serif"],
        sans: ["'Plus Jakarta Sans'", "Inter", "system-ui", "-apple-system", "BlinkMacSystemFont", "'Segoe UI'", "Roboto", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.2em",
        tightest: "-0.03em",
      },
    },
  },
  plugins: [],
};

export default config;
