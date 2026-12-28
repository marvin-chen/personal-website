/** @type {import('tailwindcss').Config} */

// Colors are stored as RGB channels in CSS variables (see app/global.css)
// so Tailwind's opacity modifiers keep working: `bg-ink/5`, `border-line/60`.
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  darkMode: "class",
  future: {
    hoverOnlyWhenSupported: true,
  },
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
        accent: token("accent"),
        "on-accent": token("on-accent"),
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

      keyframes: {
        "reveal-up": {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "reveal-fade": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "state-in": {
          "0%": { opacity: "0", transform: "scale(0.98)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        "reveal-lead": "reveal-up 360ms var(--ease-out) both",
        "reveal-support": "reveal-up 320ms var(--ease-out) 60ms both",
        "reveal-body": "reveal-fade 280ms var(--ease-out) 110ms both",
        "state-in": "state-in 180ms var(--ease-out) both",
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
