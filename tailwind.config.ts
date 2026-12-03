import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        teal: {
          deep: "#15343D",
          dark: "#0E252C",
        },
        gold: {
          champagne: "#D8C09D",
          muted: "#C4A77D",
        },
        ivory: "#FAF8F4",
        charcoal: "#202529",
        sage: "#A9B9AD",
        terracotta: "#C97860",
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "var(--font-sinhala)", "sans-serif"],
        display: ["var(--font-fraunces)", "var(--font-sinhala)", "Georgia", "serif"],
        sinhala: ["var(--font-sinhala)", "var(--font-jakarta)", "sans-serif"],
      },
      borderRadius: {
        card: "20px",
        hero: "28px",
      },
    },
  },
  plugins: [],
};
export default config;
