/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: "var(--framer-color-tint, #6c5ce7)",
          hover: "var(--framer-color-tint-dark, #5b4dd6)",
        },
        bg: {
          DEFAULT: "var(--framer-color-bg, #ffffff)",
          secondary: "var(--framer-color-bg-secondary, #f5f5f5)",
          tertiary: "var(--framer-color-bg-tertiary, #ebebeb)",
        },
        text: {
          primary: "var(--framer-color-text, #000000)",
          secondary: "var(--framer-color-text-secondary, #666666)",
          tertiary: "var(--framer-color-text-tertiary, #999999)",
        },
        divider: "var(--framer-color-divider, #e6e6e6)",
      },
      fontFamily: {
        sans: "var(--framer-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif)",
      },
    },
  },
  plugins: [],
};
