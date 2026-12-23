import { defineConfig } from "vite";
import tailwind from "@tailwindcss/vite";
const url = (
  process.env.SITE_URL ||
  "https://" +
    (process.env.VERCEL_PROJECT_PRODUCTION_URL || "glam-studio-web.vercel.app")
).replace(/\/?$/, "/");
export default defineConfig({
  base: new URL(url).pathname,
  plugins: [
    tailwind(),
    {
      name: "site-metadata",
      transformIndexHtml(html) {
        return html.replaceAll("__SITE__", url);
      },
      generateBundle() {
        this.emitFile({
          type: "asset",
          fileName: "robots.txt",
          source: "User-agent: *\nAllow: /\nSitemap: " + url + "sitemap.xml\n",
        });
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source:
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
            url +
            "</loc></url></urlset>",
        });
      },
    },
  ],
});
