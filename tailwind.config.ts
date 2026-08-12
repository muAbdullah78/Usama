import type { Config } from "tailwindcss";

/**
 * UTS DESIGN SYSTEM — Light corporate theme, brand navy + brand gold.
 *
 * Anchored on the exact colours from the UTS shield crest:
 *    navy-900 = #0A1F44   (brand navy)
 *    gold-500 = #C9A227   (brand gold)
 *
 * ⚠️  IMPORTANT COLOUR RULE — please don't break this:
 *  Brand gold (#C9A227) only reaches 2.42:1 contrast on white, so it is
 *  UNREADABLE as text on a light background. It is therefore split into
 *  two roles:
 *     • gold-500  → FILLS ONLY on light (buttons, bars, icon tiles),
 *                   and text/rules on navy (6.72:1 — perfectly readable).
 *     • gold-700  → the ONLY gold safe for text on white (5.35:1).
 *     • gold-600  → focus rings, icon strokes and 2px rules on white (3.47:1).
 *  Labels on a gold button must be navy-950, never white.
 */
const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ---- Brand navy — the structural colour -----------------------
        navy: {
          50: "#f2f6fc",
          100: "#e2eaf6",
          200: "#c7d6ec",
          300: "#9db5db",
          400: "#6d8dc4",
          500: "#4a6dac",
          600: "#35538c",
          700: "#274071",
          800: "#1a2e57",
          900: "#0a1f44", // ← exact brand navy
          950: "#061532",
        },
        // ---- Brand gold — the accent (see the rule above) -------------
        gold: {
          50: "#fbf7ea",
          100: "#f6edce",
          200: "#eeda9c",
          300: "#e3c266",
          400: "#d6ac3e",
          500: "#c9a227", // ← exact brand gold. FILL ONLY on light.
          600: "#a9851c", // rings, icon strokes, rules on white
          700: "#866619", // the only gold safe as text on white
          800: "#6b521a",
          900: "#5a4519",
          950: "#33260c",
        },
        // ---- Blue-tinted neutrals so greys harmonise with navy --------
        grey: {
          50: "#f7f9fb",
          100: "#eff3f7",
          200: "#e2e8f0", // decorative card borders & dividers only
          300: "#cbd4df",
          400: "#9faec0",
          450: "#7c93ae", // control borders (inputs/buttons) — 3.16:1
          500: "#5e6e82", // muted text — passes on every light surface
          600: "#4c5b6e", // secondary text — 6.93:1
          700: "#3a4757",
          800: "#283340",
          900: "#171e27",
          950: "#0d1219",
        },
        whatsapp: {
          DEFAULT: "#0a8043", // 5.02:1 with a white label
          hover: "#0b6f3c",
        },
        success: { DEFAULT: "#0f7a4a", soft: "#e9f6ef" },
        warning: { DEFAULT: "#8a5a00", soft: "#fdf3e2" },
        danger: { DEFAULT: "#b3261e", soft: "#fdeceb" },
      },

      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-inter)", "sans-serif"],
      },

      /**
       * Fluid type — every size scales smoothly between a 360px phone and
       * a 1440px laptop, then stops. rem terms are preserved so browser
       * zoom still works for users who need larger text.
       */
      fontSize: {
        "display-1": [
          "clamp(2.125rem, 1.4167rem + 3.1481vw, 4.25rem)",
          { lineHeight: "1.04", letterSpacing: "-0.022em", fontWeight: "800" },
        ],
        "display-2": [
          "clamp(1.875rem, 1.4167rem + 2.037vw, 3.25rem)",
          { lineHeight: "1.08", letterSpacing: "-0.02em", fontWeight: "800" },
        ],
        "heading-1": [
          "clamp(1.625rem, 1.2917rem + 1.4815vw, 2.625rem)",
          { lineHeight: "1.14", letterSpacing: "-0.018em", fontWeight: "700" },
        ],
        "heading-2": [
          "clamp(1.3125rem, 1.1667rem + 0.6481vw, 1.75rem)",
          { lineHeight: "1.25", letterSpacing: "-0.014em", fontWeight: "700" },
        ],
        "heading-3": [
          "clamp(1.125rem, 1.0625rem + 0.2778vw, 1.3125rem)",
          { lineHeight: "1.32", letterSpacing: "-0.01em", fontWeight: "700" },
        ],
        "body-lg": [
          "clamp(1.0625rem, 1.0208rem + 0.1852vw, 1.1875rem)",
          { lineHeight: "1.62" },
        ],
        body: ["1rem", { lineHeight: "1.65" }],
        "body-sm": ["0.9375rem", { lineHeight: "1.6" }],
        caption: ["0.8125rem", { lineHeight: "1.5" }],
        eyebrow: [
          "0.75rem",
          { lineHeight: "1.2", letterSpacing: "0.14em", fontWeight: "700" },
        ],
      },

      maxWidth: {
        page: "80rem", // 1280px content container
        prose: "68ch",
      },

      borderRadius: {
        card: "1rem",
        panel: "1.5rem",
      },

      /** Soft, light-theme shadows — navy-tinted rather than pure black. */
      boxShadow: {
        xs: "0 1px 2px rgba(10, 31, 68, 0.05)",
        sm: "0 2px 6px -1px rgba(10, 31, 68, 0.07)",
        card: "0 6px 20px -8px rgba(10, 31, 68, 0.13)",
        "card-hover": "0 14px 34px -12px rgba(10, 31, 68, 0.2)",
        soft: "0 10px 40px -12px rgba(10, 31, 68, 0.16)",
        gold: "0 10px 26px -10px rgba(201, 162, 39, 0.55)",
      },

      backgroundImage: {
        "grid-navy":
          "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
        /** Light diagonal hatch used by the photo placeholder. */
        "hatch-navy":
          "repeating-linear-gradient(45deg, #e2eaf6 0 2px, transparent 2px 10px)",
      },

      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s cubic-bezier(0.22, 1, 0.36, 1) both",
        marquee: "marquee 34s linear infinite",
      },

      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
