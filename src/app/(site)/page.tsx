import type { Metadata } from "next";
import Link from "next/link";
import {
  breakingArticle,
  featuredArticles,
  publishedArticles,
  popularArticles,
  articlesBySection,
  getSection,
  type DemoArticle,
} from "@/lib/demo-data";
import { HeroCard, SecondaryCard, FeedItem, RelatedCard } from "@/components/site/ArticleCard";
import { PopularList, ForYouList, SubscribeCard, EditorNote } from "@/components/site/Sidebar";
import { SectionBlock } from "@/components/site/SectionBlock";
import { ArrowRightIcon, BoltIcon } from "@/components/site/Icons";
import { formatTime } from "@/lib/content";
import { SITE_URL, absoluteUrl } from "@/lib/base";

const HOME_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "NewsMediaOrganization",
      "@id": `${SITE_URL}/#organization`,
      name: "ИА «ВК Пресс»",
      url: `${SITE_URL}/`,
      logo: absoluteUrl("/logo.png"),
      areaServed: "Краснодарский край",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "ВК Пресс",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "ru-RU",
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/search/?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export const metadata: Metadata = {
  alternates: { canonical: absoluteUrl("/") },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "ВК Пресс",
    url: absoluteUrl("/"),
    title: "ВК Пресс — новости Краснодара и Краснодарского края",
    description:
      "Городская и краевая повестка: что произошло, почему это важно и что будет дальше.",
    images: [
      {
        url: `${SITE_URL}/og-vkpress.jpg`,
        width: 1200,
        height: 675,
        alt: "ВК Пресс — новости Краснодара и Краснодарского края",
      },
    ],
  },
};

export default function HomePage() {
  const breaking = breakingArticle();
  const featured = featuredArticles();
  const lead = featured[0];
  const secondary = featured.slice(1, 3);
  const excluded = new Set([breaking?.id, ...featured.slice(0, 3).map((a) => a.id)]);
  const feed = publishedArticles().filter((a) => !excluded.has(a.id)).slice(0, 7);
  const popular = popularArticles(5);
  const forYou = ["v-krasnodare-blagoustroyat-dvory-v-novyh-mikrorayonah", "na-kubani-ozhidayutsya-pervye-zamorozki", "kuban-sobrala-rekordnyy-urozhay-risa"]
    .map((slug) => publishedArticles().find((a) => a.slug === slug))
    .filter((a): a is DemoArticle => Boolean(a))
    .slice(0, 3);
  const recommendations = publishedArticles().filter((a) => a.id !== lead?.id).slice(0, 4);
  const blockSections = ["ekonomika", "obschestvo", "kultura", "sport", "zhizn"];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_JSON_LD) }}
      />
      <h1 className="sr-only">Новости Краснодара и Краснодарского края — ИА «ВК Пресс»</h1>

      <div className="container-page">
        {breaking && (
          <div className="mt-4 flex items-center gap-3 border-y border-breaking/15 bg-breaking-soft px-3 py-2.5 sm:px-4">
            <span className="inline-flex shrink-0 items-center gap-1 bg-breaking px-2 py-1 text-[10px] font-extrabold uppercase tracking-[0.1em] text-white">
              <BoltIcon className="h-3 w-3" />
              Срочно
            </span>
            <Link href={`/news/${breaking.slug}`} className="min-w-0 truncate text-[13px] font-semibold text-ink transition hover:text-breaking">
              {breaking.title}
            </Link>
            <span className="ml-auto hidden shrink-0 text-[11px] text-muted sm:block">
              {formatTime(breaking.publishedAt)}
            </span>
          </div>
        )}

        <div className="grid gap-6 pt-5 lg:grid-cols-[1.58fr_1fr] lg:gap-7 lg:pt-6">
          {lead && <HeroCard article={lead} />}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-rule">
            {secondary.map((a) => (
              <SecondaryCard key={a.id} article={a} />
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_330px] lg:gap-11">
          <div>
            <div className="mb-1 flex items-end justify-between gap-4 border-b-2 border-ink pb-2.5">
              <div>
                <span className="eyebrow text-brand-dark">Лента</span>
                <h2 className="mt-1 text-[20px] font-extrabold tracking-[-0.02em] text-ink">Последние новости</h2>
              </div>
              <div className="flex items-center gap-4 pb-0.5">
                <span className="hidden text-[11px] text-muted sm:block">Сегодня, 7 декабря</span>
                <Link href="/section/obschestvo" className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-dark hover:text-brand">
                  Все новости <ArrowRightIcon className="h-3 w-3" />
                </Link>
              </div>
            </div>
            <div>
              {feed.map((a) => (
                <FeedItem key={a.id} article={a} />
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between gap-4 bg-paper-deep px-5 py-4">
              <div>
                <p className="text-[13px] font-bold text-ink">Хотите читать без рекламы и в одном месте?</p>
                <p className="mt-0.5 text-[12px] text-muted">Соберите свою ленту из разделов, которые важны именно вам.</p>
              </div>
              <button type="button" className="shrink-0 rounded-[3px] bg-ink px-4 py-2 text-[11px] font-bold text-white transition hover:bg-brand-dark">
                Настроить ленту
              </button>
            </div>
          </div>

          <aside className="space-y-8 lg:sticky lg:top-[64px] lg:self-start">
            <PopularList articles={popular} />
            <SubscribeCard />
            <ForYouList articles={forYou} />
            <EditorNote />
          </aside>
        </div>

        {blockSections.map((slug) => {
          const section = getSection(slug);
          if (!section) return null;
          const articles = articlesBySection(slug);
          return <SectionBlock key={slug} section={section} articles={articles} />;
        })}

        <section className="mt-12 border-t-2 border-ink pt-5">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <span className="eyebrow text-brand-dark">Подборка</span>
              <h2 className="mt-1 font-serif text-[28px] font-bold leading-none tracking-[-0.02em] text-ink">
                Вам может быть интересно
              </h2>
            </div>
            <span className="hidden text-[11px] text-muted sm:block">На основе ваших интересов</span>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {recommendations.map((a: DemoArticle) => (
              <RelatedCard key={a.id} article={a} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
