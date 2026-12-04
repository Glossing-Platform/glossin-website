import { defineConfig } from "astro/config";

// Hosted on GitHub Pages at https://glossing-platform.github.io/glossin-website/ for now.
// With a custom domain later, set GLOSSIN_SITE_URL to it and GLOSSIN_BASE to "/".
export default defineConfig({
  site: process.env.GLOSSIN_SITE_URL ?? "https://glossing-platform.github.io",
  base: process.env.GLOSSIN_BASE ?? "/glossin-website",
  trailingSlash: "ignore",
});
