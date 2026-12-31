// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { readFileSync, readdirSync } from "node:fs";

// SITE_URL / BASE_PATH let the same code deploy to GitHub Pages now and a custom domain / GCP later.
//   GitHub Pages project site:  SITE_URL=https://puremunky.github.io  BASE_PATH=/no-scroll-recipes
//   Custom domain or GCP:       SITE_URL=https://yourdomain.com      BASE_PATH=/
const site = process.env.SITE_URL || "https://noscrollrecipes.net";
const base = process.env.BASE_PATH || "/";

// Recipe pages carry their `added` date as <lastmod>, so crawlers can spot new recipes.
const recipeDir = new URL("./src/content/recipes/", import.meta.url);
const added = new Map(readdirSync(recipeDir).filter((f) => f.endsWith(".md")).map((f) => {
  const date = readFileSync(new URL(f, recipeDir), "utf8").match(/^added:\s*["']?(\d{4}-\d{2}-\d{2})/m)?.[1];
  return [f.replace(/\.md$/, ""), date];
}));

export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  // Leave noindex pages (search) out of the sitemap so Search Console doesn't flag them.
  integrations: [sitemap({
    filter: (page) => !page.endsWith("/search/"),
    serialize: (item) => {
      const date = added.get(item.url.match(/\/recipes\/([^/]+)\/$/)?.[1] ?? "");
      return date ? { ...item, lastmod: date } : item;
    },
  })],
  build: { format: "directory", inlineStylesheets: "never" },
});
