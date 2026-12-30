import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
export default defineConfig({
  build: { inlineStylesheets: "always" },
  output: "static",
  site: process.env.SITE_URL || "http://localhost:4321",
  base: process.env.BASE_PATH || "/",
  integrations: [sitemap()],
  trailingSlash: "always",
});
