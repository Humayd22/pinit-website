import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // --- Aura tokens (same names as the app's Figma variables) ---
        content: {
          primary: "#0E1A2B",
          secondary: "#5B6478",
          tertiary: "#6B778A",
          accent: "#2A4CC0",
          inverse: "#FFFFFF",
        },
        aura: {
          surface: "#FFFFFF",
          "surface-secondary": "#F4F6FB",
          lilac: "#E4DCFF",
          blue: "#C7D5FF",
          "tint-lilac": "#ECE6FF",
          "tint-blue": "#DCE6FF",
          brand: "#0E1A2B",
          "brand-accent": "#2A4CC0",
          border: "#E7EAF0",
        },
        // --- Old site colours (current pages; removed once every page is redesigned) ---
        base: "#F8F9FB",
        surface: "#FFFFFF",
        ink: {
          DEFAULT: "#1A1A2E",
          soft: "#4A4A5E",
        },
        slate: {
          DEFAULT: "#90A4AE",
          light: "#B0BEC5",
          pale: "#E8EDF2",
        },
        hairline: "#DDE4EA",
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-urbanist)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1200px",
      },
      boxShadow: {
        bubble: "0 6px 18px 0 rgba(14, 26, 43, 0.08)",
        card: "0 12px 30px 0 rgba(14, 26, 43, 0.12)",
        soft: "0 8px 30px rgba(144, 164, 174, 0.15)",
        lift: "0 12px 36px rgba(144, 164, 174, 0.25)",
      },
      borderRadius: {
        // Aura radius: 12 badges · 16 small cards · 20–24 cards · 32–40 panels · full pills
        badge: "12px",
        "card-sm": "16px",
        "card-md": "20px",
        "card-lg": "24px",
        panel: "32px",
        "panel-lg": "40px",
        card: "16px",
        btn: "12px",
      },
      letterSpacing: {
        display: "-0.03em",
        heading: "-0.02em",
        eyebrow: "0.08em",
      },
    },
  },
  plugins: [],
};

export default config;
