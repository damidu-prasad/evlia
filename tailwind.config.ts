import type { Config } from "tailwindcss";

// EVLIA live-themeable design tokens powered by CSS variables (editable from /admin/appearance)
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "rgb(var(--evlia-brand) / <alpha-value>)",
          dark: "rgb(var(--evlia-brand-dark) / <alpha-value>)",
        },
        blush: {
          DEFAULT: "rgb(var(--evlia-blush) / <alpha-value>)",
          soft: "rgb(var(--evlia-blush-soft) / <alpha-value>)",
        },
        cream: "rgb(var(--evlia-cream) / <alpha-value>)",
        cocoa: "rgb(var(--evlia-cocoa) / <alpha-value>)",
        sage: {
          DEFAULT: "rgb(var(--evlia-sage) / <alpha-value>)",
          dark: "rgb(var(--evlia-sage-dark) / <alpha-value>)",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      borderRadius: { card: "1.25rem" },
      boxShadow: { soft: "0 10px 30px -10px rgb(var(--evlia-brand) / 0.22)" },
    },
  },
  plugins: [],
};

export default config;
