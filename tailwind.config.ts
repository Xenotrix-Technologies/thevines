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
          honeydew: "#F0FFF0",
          forest: "#173D2B",
          botanical: "#285C40",
          sage: "#D5E8D5",
          gold: "#C5A572",
          ink: "#26332B",
          light: "#F0FFF0",
          border: "#D5E8D5",
          subtle: "#D5E8D5",
          gray: "#26332B",
          charcoal: "#173D2B",
          darkgray: "#285C40",
          deep: "#173D2B",
          black: "#173D2B",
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
