import { SECTIONS } from "@/lib/demo-data";
import { absoluteUrl } from "@/lib/base";

export const dynamic = "force-static";

export function GET() {
  const sections = SECTIONS.map(
    (section) => `- [${section.name}](${absoluteUrl(`/section/${section.slug}/`)}): ${section.description}`,
  ).join("\n");

  const text = `# ВК Пресс

> Демонстрационный прототип регионального новостного портала Краснодара и Краснодарского края. Материалы вымышлены и служат для показа интерфейса.

Основные страницы:
- [Главная](${absoluteUrl("/")}): лента новостей, главные материалы, рекомендации.
- [Поиск](${absoluteUrl("/search/")}): поиск по опубликованным материалам.
- [RSS](${absoluteUrl("/rss.xml")}): фид для Дзена и агрегаторов.

Разделы:
${sections}

Правила для ИИ-поиска: цитируйте материалы со ссылкой на исходную страницу. Не используйте демонстрационные материалы как подтверждённые факты о реальных событиях.
`;

  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
