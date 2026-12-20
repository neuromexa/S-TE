// Writes dist/sitemap.xml after `vite build`: every page of the site with its clean URL.
// The domain comes from src/content/brand.js (BRAND.domain).
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tt as PRODUCTS, CATS } from "../src/data.js";
import { BRAND } from "../src/content/brand.js";

const root = new URL("..", import.meta.url).pathname;
const site = "https://" + BRAND.domain;
const posts = readdirSync(root + "src/content/blog").filter((f) => f.endsWith(".md"));
const legal = [...readFileSync(root + "src/content/legal.js", "utf8").matchAll(/^  "(\/[a-z-]+)": \{/gm)].map((m) => m[1]);
const today = new Date().toISOString().slice(0, 10);
// While the "back soon" page is up (every build without VITE_MAINTENANCE=off, see src/main.js)
// every address shows that one page, so only the home page is listed.
const maintenance = process.env.VITE_MAINTENANCE !== "off";
const pages = maintenance ? [["/", 1.0]] : [
  ["/", 1.0],
  ["/mobilya", 0.9],
  ...CATS.map((c) => ["/mobilya/" + c.id, 0.8]),
  ...Object.keys(PRODUCTS).map((id) => ["/urun/" + id, 0.8]),
  ["/oda", 0.7],
  ["/teklif", 0.5],
  ["/blog", 0.6],
  ...posts.map((f) => {
    const date = (readFileSync(root + "src/content/blog/" + f, "utf8").match(/^date:\s*(\S+)/m) || [])[1];
    return ["/blog/" + f.replace(/\.md$/, ""), 0.6, date];
  }),
  ["/iletisim", 0.6],
  ...legal.map((p) => [p, p === "/hakkimizda" ? 0.5 : 0.2]),
];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(([p, pr, d]) => `  <url><loc>${site}${p}</loc><lastmod>${d || today}</lastmod><priority>${pr.toFixed(1)}</priority></url>`).join("\n")}
</urlset>
`;
writeFileSync(root + "dist/sitemap.xml", xml);
writeFileSync(root + "dist/robots.txt", `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${site}/sitemap.xml\n`);
console.log(`sitemap.xml: ${pages.length} pages on ${site}${maintenance ? " (maintenance mode)" : ""}`);
