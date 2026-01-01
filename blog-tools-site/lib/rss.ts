import { getAllPostsMeta } from "./blog";

function escapeXml(s: string) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function buildRssXml(siteUrl: string) {
  const posts = getAllPostsMeta();
  const items = posts.map((p) => {
    const link = `${siteUrl}/blog/${p.slug}`;
    return `
      <item>
        <title>${escapeXml(p.title)}</title>
        <link>${escapeXml(link)}</link>
        <guid>${escapeXml(link)}</guid>
        <pubDate>${new Date(p.date + "T00:00:00Z").toUTCString()}</pubDate>
        <description>${escapeXml(p.summary)}</description>
      </item>
    `.trim();
  }).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
  <rss version="2.0">
    <channel>
      <title>${escapeXml("Your Blog")}</title>
      <link>${escapeXml(siteUrl)}</link>
      <description>${escapeXml("Personal blog and tools collection")}</description>
      <language>en</language>
      ${items}
    </channel>
  </rss>`;
}
