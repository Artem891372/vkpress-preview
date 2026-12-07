import type { MetadataRoute } from "next";
import { SECTIONS, publishedArticles } from "@/lib/demo-data";
import { absoluteUrl } from "@/lib/base";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = publishedArticles();

  return [
    {
      url: absoluteUrl("/"),
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 1,
    },
    ...SECTIONS.map((section) => ({
      url: absoluteUrl(`/section/${section.slug}/`),
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
    ...articles.map((article) => ({
      url: absoluteUrl(`/news/${article.slug}/`),
      lastModified: new Date(article.publishedAt),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
