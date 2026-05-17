import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#fffaf4",
        mist: "#f5f1ee",
        graphite: "#252226",
        muted: "#6f6872",
        blush: "#f6d7dc",
        accent: {
          DEFAULT: "#b86cf2",
          soft: "#f1ddff",
          deep: "#7d3fc3"
        }
      },
      boxShadow: {
        glow: "0 20px 80px rgba(184, 108, 242, 0.18)",
        card: "0 18px 50px rgba(41, 35, 45, 0.08)"
      },
      borderRadius: {
        card: "1.5rem"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: [typography]
};

export default config;
