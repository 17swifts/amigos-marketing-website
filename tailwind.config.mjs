/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        cream: "#FAF4EC",
        ink: "#2E2A6E",
        purple: {
          DEFAULT: "#8B7FE0",
          soft: "#C7BEFF",
          deep: "#6B5BD6",
        },
        coral: "#F4A6A0",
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
      },
      maxWidth: {
        content: "72rem",
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(46, 42, 110, 0.18)",
      },
    },
  },
  plugins: [],
};
