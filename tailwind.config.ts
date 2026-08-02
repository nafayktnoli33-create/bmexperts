import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0A58E4",
          deep: "#0A43C2",
          strong: "#0D4ED8",
          soft: "#DDEBFF",
          lighter: "#EAF2FF",
          wash: "#F4F9FF",
          wash2: "#EAF2FF",
          wash3: "#DDEBFF",
          chip: "#C7DCFF",
        },
        ink: {
          DEFAULT: "#06111F",
          muted: "#5F6B7A",
          faint: "#7A8698",
          soft: "#7E8A9A",
        },
        slate: {
          50: "#F7F9FC",
          100: "#EEF3F8",
          200: "#DDE5EE",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(10, 30, 70, 0.05), 0 10px 30px rgba(10, 30, 70, 0.06)",
        nav: "0 8px 24px rgba(10, 30, 70, 0.08)",
        soft: "0 12px 40px rgba(10, 30, 70, 0.06)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(112deg, #0D4ED8 0%, #2667F3 53%, #5C95FF 100%)",
        "hero-glow":
          "radial-gradient(60% 60% at 15% 0%, rgba(221,235,255,0.9) 0%, rgba(221,235,255,0) 72%), radial-gradient(60% 60% at 88% 2%, rgba(221,235,255,0.9) 0%, rgba(221,235,255,0) 72%)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
      },
      fontSize: {
        display: "clamp(2.5rem, 4vw, 4.25rem)",
        "display-sm": "clamp(2rem, 3vw, 2.75rem)",
      },
    },
  },
  plugins: [],
};
export default config;
