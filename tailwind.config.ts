import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand navy — drawn from the UTS shield logo
        navy: {
          50: "#eef3fb",
          100: "#d6e0f4",
          200: "#adc1e8",
          300: "#7f9bd8",
          400: "#4f72c4",
          500: "#2f52a8",
          600: "#213e85",
          700: "#1a326b",
          800: "#122350",
          900: "#0b1a3f",
          950: "#060f28",
        },
        // Brand gold — the accent from the shield + wordmark
        gold: {
          50: "#fbf7e8",
          100: "#f8efcf",
          200: "#f1dd9c",
          300: "#e9c968",
          400: "#e2b840",
          500: "#d4a017",
          600: "#b8830f",
          700: "#93650f",
          800: "#7a5314",
          900: "#684616",
          950: "#3d2708",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(11, 26, 63, 0.18)",
        card: "0 8px 30px -10px rgba(11, 26, 63, 0.15)",
        gold: "0 10px 30px -8px rgba(212, 160, 23, 0.45)",
      },
      backgroundImage: {
        "grid-navy":
          "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "dash": {
          to: { strokeDashoffset: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
