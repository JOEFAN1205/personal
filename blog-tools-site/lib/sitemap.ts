import { getAllPostSlugs } from "./blog";

export function buildSitemapXml(siteUrl: string) {
  const staticRoutes = ["", "/blog", "/tools", "/about"];
  const postRoutes = getAllPostSlugs().map((slug) => `/blog/${slug}`);

  const urls = [...staticRoutes, ...postRoutes].map((route) => {
    const loc = `${siteUrl}${route}`;
    return `<url><loc>${loc}</loc></url>`;
  }).join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${urls}
  </urlset>`;
}
