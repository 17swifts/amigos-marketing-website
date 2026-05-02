import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import devContactPlugin from "./scripts/dev-contact-plugin.mjs";

// https://astro.build/config
export default defineConfig({
  site: "https://amigoseducation.nl",
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
  ],
  build: {
    format: "directory",
  },
  compressHTML: true,
  vite: {
    plugins: [devContactPlugin()],
  },
});
