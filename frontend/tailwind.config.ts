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
        warm: {
          bg: "#EAE5D9",
          surface: "#F3EFE6",
          card: "#F8F5EE",
          deep: "#DCD5C8",
          text: "#191C1A",
          muted: "#64665F",
          border: "#D5CEC1",
        },
        charcoal: {
          950: "#101213",
          900: "#171A1B",
          850: "#1F2325",
          800: "#282D2F",
          border: "#303331",
        },
        obsidian: {
          950: "#101213",
          900: "#171A1B",
          850: "#1F2325",
          800: "#282D2F",
          700: "#363C3E",
          600: "#495054",
          500: "#64665F",
        },
        copper: {
          DEFAULT: "#C8785C",
          300: "#E69C84",
          400: "#D6886D",
          500: "#C8785C",
          600: "#B5664C",
          700: "#984F38",
          light: "#F9ECE8",
        },
        forest: {
          DEFAULT: "#244637",
          50: "#F0F5F2",
          100: "#DDE7E1",
          400: "#3D7863",
          500: "#2D5E4D",
          600: "#244637",
          700: "#1B382B",
          800: "#14281F",
          900: "#0D1E16",
        },
        mineral: {
          50: "#FAF9F5",
          100: "#F3EFE6",
          200: "#EAE5D9",
          300: "#DCD5C8",
          400: "#D5CEC1",
          500: "#8A94A6",
          600: "#64665F",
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
        display: ["var(--font-display)", "Space Grotesk", "Plus Jakarta Sans", "sans-serif"],
        editorial: ["var(--font-display)", "Space Grotesk", "Newsreader", "Charter", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "IBM Plex Mono", "SF Mono", "monospace"],
      },
      boxShadow: {
        'warm-sm': '0 1px 3px rgba(25, 28, 26, 0.04), 0 1px 2px rgba(25, 28, 26, 0.03)',
        'warm': '0 4px 16px -2px rgba(25, 28, 26, 0.06), 0 2px 4px -1px rgba(25, 28, 26, 0.03)',
        'warm-md': '0 8px 24px -4px rgba(25, 28, 26, 0.08), 0 3px 6px -2px rgba(25, 28, 26, 0.04)',
        'warm-lg': '0 16px 36px -6px rgba(25, 28, 26, 0.10), 0 6px 12px -3px rgba(25, 28, 26, 0.05)',
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.025em",
        tight: "-0.015em",
        normal: "0",
        wide: "0.03em",
        wider: "0.06em",
        widest: "0.12em",
      },
      borderRadius: {
        'card-sm': '14px',
        'card': '18px',
        'card-lg': '22px',
      }
    },
  },
  plugins: [],
};

export default config;
