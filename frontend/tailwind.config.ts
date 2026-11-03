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
        obsidian: {
          950: "#07080A",
          900: "#090A0D",
          850: "#0E1116",
          800: "#141820",
          700: "#1D232D",
          600: "#2A3342",
          500: "#4B566B",
        },
        copper: {
          300: "#E89B84",
          400: "#DE856A",
          500: "#C86D51",
          600: "#AC543B",
          700: "#863C27",
        },
        forest: {
          400: "#3D7863",
          500: "#2D5E4D",
          600: "#23493C",
          700: "#1B382B",
          800: "#14281F",
        },
        mineral: {
          50: "#FAF9F5",
          100: "#F5F5F0",
          200: "#E8E7DF",
          300: "#D8DCE3",
          400: "#B0B7C3",
          500: "#8A94A6",
          600: "#5A6474",
        },
        aluminum: {
          100: "#F2F4F7",
          200: "#E3E6EB",
          300: "#D0D5DD",
          400: "#98A2B3",
          500: "#667085",
        },
        phosphor: {
          400: "#24F0C8",
          500: "#00E5B9",
          600: "#00B894",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Barlow Condensed", "Impact", "sans-serif"],
        editorial: ["var(--font-display)", "Newsreader", "Charter", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "SF Mono", "Fira Code", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.025em",
        tight: "-0.015em",
        wide: "0.04em",
        wider: "0.08em",
        widest: "0.15em",
      },
    },
  },
  plugins: [],
};

export default config;
