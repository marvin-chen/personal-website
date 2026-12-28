/** @type {import('tailwindcss').Config} */

// Colors are stored as RGB channels in CSS variables (see app/global.css)
// so Tailwind's opacity modifiers keep working: `bg-ink/5`, `border-line/60`.
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  darkMode: "class",
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./public/**/*.svg"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
        // Legacy aliases — single family on purpose.
        display: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        heading: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },

      // Type scale — one family, hierarchy carried by size, weight and tracking.
      fontSize: {
        caption: ["0.75rem", { lineHeight: "1rem", letterSpacing: "0" }], // 12
        meta: ["0.8125rem", { lineHeight: "1.25rem", letterSpacing: "0" }], // 13
        small: ["0.875rem", { lineHeight: "1.375rem", letterSpacing: "-0.005em" }], // 14
        body: ["1rem", { lineHeight: "1.625rem", letterSpacing: "-0.011em" }], // 16
        lead: ["1.125rem", { lineHeight: "1.75rem", letterSpacing: "-0.014em" }], // 18
        heading: ["1.25rem", { lineHeight: "1.75rem", letterSpacing: "-0.02em", fontWeight: "600" }], // 20
        title: ["1.75rem", { lineHeight: "2.125rem", letterSpacing: "-0.028em", fontWeight: "600" }], // 28
        display: ["2.75rem", { lineHeight: "3rem", letterSpacing: "-0.035em", fontWeight: "600" }], // 44
      },

      colors: {
        canvas: token("canvas"),
        surface: { DEFAULT: token("surface"), 2: token("surface-2") },
        line: { DEFAULT: token("line"), strong: token("line-strong") },
        ink: token("ink"),
        body: token("body"),
        muted: token("muted"),
        accent: {
          DEFAULT: token("accent"),
          // Legacy hues — removed once every page is migrated (Phase 2).
          blue: "#0ea5e9",
          purple: "#8b5cf6",
          emerald: "#10b981",
          amber: "#f59e0b",
        },
        danger: token("danger"),
        success: token("success"),
      },

      borderRadius: {
        control: "6px",
        card: "12px",
      },

      maxWidth: {
        page: "var(--page-width)",
        measure: "65ch",
      },

      spacing: {
        gutter: "var(--gutter)",
        section: "var(--space-section)",
      },

      transitionTimingFunction: {
        out: "var(--ease-out)",
        "in-out": "var(--ease-in-out)",
      },

      // Motion keyframes are untouched in this phase (audited in Phase 4).
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(5px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 5px currentColor, 0 0 10px currentColor, 0 0 15px currentColor" },
          "50%": { boxShadow: "0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor" },
        },
        "neon-flicker": {
          "0%, 100%": { opacity: "1" },
          "1%, 3%, 5%, 7%": { opacity: "0.8" },
          "2%, 4%, 6%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "slide-in-right": {
          "0%": { opacity: "0", transform: "translateX(100px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "bounce-in": {
          "0%": { opacity: "0", transform: "scale(0.3)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
          "70%": { transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "text-shimmer": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 0.2s ease-out forwards",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        "neon-flicker": "neon-flicker 1.5s infinite linear",
        float: "float 3s ease-in-out infinite",
        "slide-in-right": "slide-in-right 0.3s ease-out forwards",
        "bounce-in": "bounce-in 0.3s ease-out forwards",
        "text-shimmer": "text-shimmer 2s linear infinite",
        "spin-slow": "spin 3s linear infinite",
      },

      typography: {
        quoteless: {
          css: {
            "blockquote p:first-of-type::before": { content: "none" },
            "blockquote p:first-of-type::after": { content: "none" },
          },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
