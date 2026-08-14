/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "selector",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "rgb(var(--base) / <alpha-value>)",
          surface: "rgb(var(--base-surface) / <alpha-value>)",
          raised: "rgb(var(--base-raised) / <alpha-value>)",
          border: "rgb(var(--base-border) / <alpha-value>)",
        },
        ink: {
          DEFAULT: "rgb(var(--ink) / <alpha-value>)",
          muted: "rgb(var(--ink-muted) / <alpha-value>)",
          faint: "rgb(var(--ink-faint) / <alpha-value>)",
        },
        signal: {
          amber: "#F0A93A",
          amberDim: "#B97F27",
          indigo: "#6E7BFF",
          indigoDim: "#4A52B0",
          emerald: "#10B981",
          ruby: "#F43F5E",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      fontSize: {
        xs: ["0.75rem", { lineHeight: "1rem" }],
        sm: ["0.875rem", { lineHeight: "1.25rem" }],
        base: ["1rem", { lineHeight: "1.5rem" }],
        lg: ["1.125rem", { lineHeight: "1.75rem" }],
        xl: ["1.25rem", { lineHeight: "1.75rem" }],
        "2xl": ["1.5rem", { lineHeight: "2rem" }],
        "3xl": ["1.875rem", { lineHeight: "2.25rem" }],
        "4xl": ["2.25rem", { lineHeight: "2.5rem" }],
        "5xl": ["3rem", { lineHeight: "1.2" }],
        "6xl": ["3.75rem", { lineHeight: "1.2" }],
        "7xl": ["4.5rem", { lineHeight: "1.1" }],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, rgba(10,12,18,0) 0%, #0A0C12 100%)",
        "gradient-amber":
          "linear-gradient(135deg, #F0A93A 0%, #B97F27 100%)",
        "gradient-indigo":
          "linear-gradient(135deg, #6E7BFF 0%, #4A52B0 100%)",
        "gradient-sunrise":
          "linear-gradient(135deg, #F0A93A 0%, #6E7BFF 50%, #10B981 100%)",
        "glass-border":
          "linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.02))",
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(240,169,58,0.35)",
        glowIndigo: "0 0 40px -10px rgba(110,123,255,0.35)",
        glowEmerald: "0 0 40px -10px rgba(16,185,129,0.35)",
        "glass-sm": "0 1px 2px 0 rgba(0,0,0,0.05), 0 1px 4px 0 rgba(0,0,0,0.08)",
        "glass-md":
          "0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -2px rgba(0,0,0,0.08), 0 8px 16px -4px rgba(0,0,0,0.12)",
        "glass-lg":
          "0 10px 15px -3px rgba(0,0,0,0.05), 0 4px 6px -2px rgba(0,0,0,0.08), 0 24px 48px -12px rgba(0,0,0,0.16)",
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "pulse-glow": {
          "0%, 100%": {
            opacity: "1",
            filter: "brightness(1) saturate(1)",
          },
          "50%": {
            opacity: "0.8",
            filter: "brightness(1.1) saturate(1.2)",
          },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4px)" },
        },
        spin: {
          to: { transform: "rotate(360deg)" },
        },
        "fade-in-up": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.95)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        marquee: "marquee 28s linear infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        float: "float 4s ease-in-out infinite",
        spin: "spin 1s linear infinite",
        "fade-in-up": "fade-in-up 0.4s ease-out forwards",
        "scale-in": "scale-in 0.3s ease-out forwards",
      },
      transitionProperty: {
        height: "height",
        spacing: "margin, padding",
        colors: "color, background-color, border-color, text-decoration-color, fill, stroke",
      },
    },
  },
  plugins: [],
};
