/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        cream: "#FAF4EC",
        sand: "#F1E8D8",
        ink: "#2E2A6E",
        "ink-deep": "#1F1B5C",
        purple: {
          DEFAULT: "#8B7FE0",
          soft: "#C7BEFF",
          deep: "#6B5BD6",
          ink: "#392C97",
        },
        coral: {
          DEFAULT: "#F4A6A0",
          deep: "#E07A73",
        },
        blue: {
          soft: "#BFD3F2",
        },
      },
      fontFamily: {
        sans: [
          "Mulish",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        display: [
          "Fraunces",
          "ui-serif",
          "Georgia",
          "Cambria",
          "Times New Roman",
          "Times",
          "serif",
        ],
      },
      maxWidth: {
        content: "76rem",
        prose: "65ch",
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(46, 42, 110, 0.18)",
        lift: "0 20px 45px -18px rgba(46, 42, 110, 0.28)",
      },
      keyframes: {
        "blob-drift": {
          "0%, 100%": {
            transform: "translate3d(0, 0, 0) rotate(var(--blob-rot, 0deg)) scale(1)",
          },
          "50%": {
            transform:
              "translate3d(8px, -10px, 0) rotate(calc(var(--blob-rot, 0deg) + 4deg)) scale(1.04)",
          },
        },
        "underline-draw": {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translate3d(0, 14px, 0)" },
          "100%": { opacity: "1", transform: "translate3d(0, 0, 0)" },
        },
        "wave-hand": {
          "0%, 60%, 100%": { transform: "rotate(0deg)" },
          "10%, 30%": { transform: "rotate(14deg)" },
          "20%, 40%": { transform: "rotate(-8deg)" },
        },
      },
      animation: {
        "blob-drift": "blob-drift 14s ease-in-out infinite",
        "underline-draw": "underline-draw 700ms cubic-bezier(.2,.8,.2,1) 250ms forwards",
        "fade-up": "fade-up 600ms cubic-bezier(.2,.8,.2,1) forwards",
        "wave-hand": "wave-hand 2.4s ease-in-out 600ms 2",
      },
    },
  },
  plugins: [],
};
