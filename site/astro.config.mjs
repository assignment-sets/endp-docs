import { defineConfig } from "astro/config";
import sitemap, { ChangeFreqEnum } from "@astrojs/sitemap";

const buildDate = new Date().toISOString();

export default defineConfig({
  site: "https://assignment-sets.github.io",
  base: "/endp-docs/",
  trailingSlash: "always",
  integrations: [
    sitemap({
      filter: (url) => !url.endsWith("/404/"),
      customPages: [
        "https://assignment-sets.github.io/endp-docs/llms.txt",
        "https://assignment-sets.github.io/endp-docs/llms-full.txt",
      ],
      serialize(item) {
        item.lastmod = buildDate;
        if (item.url === "https://assignment-sets.github.io/endp-docs/") {
          item.changefreq = ChangeFreqEnum.WEEKLY;
          item.priority = 1.0;
        } else if (item.url.endsWith(".txt")) {
          item.changefreq = ChangeFreqEnum.WEEKLY;
          item.priority = 0.7;
        } else if (/\/(about|contact|privacy|license)\/$/.test(item.url)) {
          item.changefreq = ChangeFreqEnum.MONTHLY;
          item.priority = 0.4;
        } else {
          item.changefreq = ChangeFreqEnum.MONTHLY;
          item.priority = 0.8;
        }
        return item;
      },
    }),
  ],
});
