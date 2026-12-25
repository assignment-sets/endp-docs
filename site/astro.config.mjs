import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
export default defineConfig({
  site: "https://assignment-sets.github.io",
  base: "/endp-docs/",
  trailingSlash: "always",
  integrations: [sitemap({ filter: (url) => !url.endsWith("/404/") })],
});
