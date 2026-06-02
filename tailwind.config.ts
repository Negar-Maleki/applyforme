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
          50:  "#f0eeff",
          100: "#e3deff",
          200: "#c9bdff",
          300: "#a894ff",
          400: "#8b6dff",
          500: "#7c5cfd",
          600: "#6b3ff5",
          700: "#5a2dd8",
          800: "#4822ae",
          900: "#3b1d8a",
          950: "#1e0d50",
        },
        sidebar: {
          bg:     "#0B0B1E",
          border: "#1E1E38",
          text:   "#A0A0C0",
          hover:  "#16163A",
          active: "#1E1E4A",
          accent: "#8B6DFF",
        },
        surface: {
          DEFAULT: "#F6F6FB",
          card:    "#FFFFFF",
          border:  "#EAEAF4",
        },
      },
      fontFamily: {
        sans:  ["Inter", "system-ui", "sans-serif"],
        brand: ["Space Grotesk", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card:       "0 1px 4px 0 rgba(0,0,0,0.06), 0 4px 16px 0 rgba(0,0,0,0.04)",
        "card-hover":"0 2px 8px 0 rgba(0,0,0,0.08), 0 8px 24px 0 rgba(0,0,0,0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
