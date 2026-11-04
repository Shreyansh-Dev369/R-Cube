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
          bg: "#F3F0E8",         // Primary Warm Beige / Soft Ivory
          surface: "#E9E5DA",    // Secondary Warm Stone / Light Sand
          card: "#FBFAF6",       // Elevated Card Surface / Crisp Ivory
          deep: "#E2DDD1",       // Architectural Border & Section Dividers
          text: "#181B19",       // High-Contrast Deep Graphite
          muted: "#6E706A",      // Muted Industrial Charcoal
          border: "#E2DDD1",     // Clean Hairline Border
        },
        charcoal: {
          950: "#131715",        // Deepest Obsidian Forest
          900: "#19211D",        // Primary Forest Charcoal
          850: "#212A26",        // Elevated Dark Card Surface
          800: "#2B3631",        // Dark Border & Dividers
          border: "#33403A",     // Dark Hairline Border
        },
        obsidian: {
          950: "#131715",
          900: "#19211D",
          850: "#212A26",
          800: "#2B3631",
          700: "#3D4B44",
          600: "#53645B",
          500: "#6E706A",
        },
        copper: {
          DEFAULT: "#D47C5C",    // Muted Copper / Terracotta Accent
          300: "#F0B5A0",
          400: "#E3987E",
          500: "#D47C5C",
          600: "#BE6748",
          700: "#A25235",
          light: "#FDF5F2",
        },
        forest: {
          DEFAULT: "#183D30",    // Sophisticated Deep Brand Green
          50: "#F2F7F4",
          100: "#E2ECE6",
          400: "#2C6B55",
          500: "#205342",
          600: "#183D30",
          700: "#133127",
          800: "#0E241D",
          900: "#091712",
        },
        mineral: {
          50: "#FBFAF6",
          100: "#F3F0E8",
          200: "#E9E5DA",
          300: "#E2DDD1",
          400: "#C8C3B7",
          500: "#A9AAA3",        // Muted Industrial Grey
          600: "#6E706A",
        },
        aluminum: {
          100: "#F4F5F6",
          200: "#E6E8EB",
          300: "#D3D7DC",
          400: "#A9AAA3",
          500: "#6E706A",
        },
        phosphor: {
          400: "#2DD4BF",
          500: "#14B8A6",
          600: "#0D9488",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Space Grotesk", "Plus Jakarta Sans", "sans-serif"],
        editorial: ["var(--font-display)", "Space Grotesk", "Newsreader", "Charter", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "IBM Plex Mono", "SF Mono", "monospace"],
      },
      boxShadow: {
        'warm-sm': '0 1px 3px rgba(24, 27, 25, 0.03), 0 1px 2px rgba(24, 27, 25, 0.02)',
        'warm': '0 4px 16px -2px rgba(24, 27, 25, 0.05), 0 2px 4px -1px rgba(24, 27, 25, 0.02)',
        'warm-md': '0 8px 24px -4px rgba(24, 27, 25, 0.06), 0 3px 6px -2px rgba(24, 27, 25, 0.03)',
        'warm-lg': '0 16px 36px -6px rgba(24, 27, 25, 0.08), 0 6px 12px -3px rgba(24, 27, 25, 0.04)',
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
        'card': '18px',
        'subtle': '8px',
      },
    },
  },
  plugins: [],
};

export default config;
