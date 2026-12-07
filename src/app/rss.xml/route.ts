import { SITE_URL, absoluteUrl } from "@/lib/base";
import { publishedArticles, sectionOf } from "@/lib/demo-data";

export const dynamic = "force-static";

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function GET() {
  const articles = publishedArticles().slice(0, 30);
  const items = articles
    .map((article) => {
      const url = absoluteUrl(`/news/${article.slug}/`);
      const section = sectionOf(article);
      return `<item>
  <title>${escapeXml(article.title)}</title>
  <link>${url}</link>
  <guid isPermaLink="true">${url}</guid>
  <pubDate>${new Date(article.publishedAt).toUTCString()}</pubDate>
  <description><![CDATA[${article.lead}]]></description>
  <category>${escapeXml(section.name)}</category>
  <enclosure url="${absoluteUrl(article.cover)}" type="image/webp" />
</item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>ВК Пресс — новости Краснодара и Краснодарского края</title>
  <link>${SITE_URL}/</link>
  <description>Демонстрационный RSS-фид для проверки автоматической выгрузки в Дзен и агрегаторы.</description>
  <language>ru-RU</language>
  <lastBuildDate>${new Date(articles[0]?.publishedAt ?? Date.now()).toUTCString()}</lastBuildDate>
  <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${items}
</channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}
