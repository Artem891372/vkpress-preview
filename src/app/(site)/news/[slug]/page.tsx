import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  DEMO_ARTICLES,
  articleBySlug,
  popularArticles,
  relatedArticles,
  sectionOf,
} from "@/lib/demo-data";
import { absoluteUrl } from "@/lib/base";
import { bodyToHtml, formatDate, formatTime, readingTime } from "@/lib/content";
import { CoverImage } from "@/components/site/CoverImage";
import { AuthorAvatar, RelatedCard } from "@/components/site/ArticleCard";
import { PopularList, SubscribeCard, EditorNote, SidebarHeading } from "@/components/site/Sidebar";
import { ArrowRightIcon, CheckIcon, ClockIcon, EyeIcon } from "@/components/site/Icons";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return DEMO_ARTICLES.filter((a) => a.status === "published").map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articleBySlug(slug);
  if (!article) return {};
  const section = sectionOf(article);
  const url = absoluteUrl(`/news/${article.slug}/`);
  return {
    title: article.title,
    description: article.lead,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.lead,
      url,
      siteName: "ВК Пресс",
      locale: "ru_RU",
      publishedTime: new Date(article.publishedAt).toISOString(),
      modifiedTime: new Date(article.publishedAt).toISOString(),
      authors: [article.author],
      section: section.name,
      images: [{ url: absoluteUrl(article.cover), width: 1200, height: 675, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.lead,
      images: [absoluteUrl(article.cover)],
    },
  };
}

const CHANNEL_LABELS: Record<string, string> = {
  telegram: "Telegram",
  dzen: "Дзен",
  vk: "ВКонтакте",
  ok: "Одноклассники",
  max: "MAX",
};

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = articleBySlug(slug);
  if (!article || article.status !== "published") notFound();

  const section = sectionOf(article);
  const shareUrl = absoluteUrl(`/news/${article.slug}/`);
  const shareText = encodeURIComponent(article.title);
  const encodedUrl = encodeURIComponent(shareUrl);
  const related = relatedArticles(article, 3);
  const popular = popularArticles(5).filter((a) => a.id !== article.id);
  const minutes = readingTime(article.body);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    mainEntityOfPage: { "@type": "WebPage", "@id": shareUrl },
    headline: article.title,
    description: article.lead,
    image: [absoluteUrl(article.cover)],
    datePublished: new Date(article.publishedAt).toISOString(),
    dateModified: new Date(article.publishedAt).toISOString(),
    author: { "@type": "Person", name: article.author },
    publisher: {
      "@type": "Organization",
      name: "ИА «ВК Пресс»",
      url: "https://www.vkpress.ru/",
      logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png") },
    },
    articleSection: section.name,
    inLanguage: "ru-RU",
    isAccessibleForFree: true,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container-page">
        <nav aria-label="Хлебные крошки" className="flex flex-wrap items-center gap-2 border-b border-rule py-3 text-[11px] text-muted">
          <Link href="/" className="transition hover:text-brand-dark">Главная</Link>
          <span className="text-rule-dark">/</span>
          <Link href={`/section/${section.slug}`} className="transition hover:text-brand-dark">{section.name}</Link>
          <span className="text-rule-dark">/</span>
          <span className="line-clamp-1 text-ink-soft">{article.title}</span>
        </nav>

        <div className="grid gap-10 pt-6 lg:grid-cols-[minmax(0,790px)_300px] lg:gap-12">
          <article>
            <div className="flex flex-wrap items-center gap-3">
              <Link href={`/section/${section.slug}`} className="eyebrow text-brand-dark hover:text-brand">
                {section.name}
              </Link>
              {article.breaking && (
                <span className="bg-breaking px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.1em] text-white">
                  Срочно
                </span>
              )}
            </div>

            <h1 className="mt-3 font-serif text-[32px] font-bold leading-[1.08] tracking-[-0.025em] text-ink sm:text-[40px] lg:text-[46px]">
              {article.title}
            </h1>
            <p className="mt-4 max-w-[720px] font-serif text-[18px] leading-[1.5] text-ink-soft sm:text-[20px]">
              {article.lead}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-y border-rule py-3.5">
              <div className="flex items-center gap-2.5">
                <AuthorAvatar name={article.author} />
                <div>
                  <p className="text-[12px] font-bold text-ink">{article.author}</p>
                  <p className="text-[10px] text-muted">Редакция «ВК Пресс»</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted">
                <time dateTime={article.publishedAt}>
                  {formatDate(article.publishedAt)}, {formatTime(article.publishedAt)}
                </time>
                <span className="inline-flex items-center gap-1.5"><ClockIcon className="h-3.5 w-3.5" />{minutes} мин чтения</span>
                <span className="inline-flex items-center gap-1.5"><EyeIcon className="h-3.5 w-3.5" />{article.views.toLocaleString("ru-RU")}</span>
              </div>
              <div className="ml-auto flex items-center gap-1.5">
                <a href={`https://t.me/share/url?url=${encodedUrl}&text=${shareText}`} target="_blank" rel="noreferrer" className="rounded-[3px] border border-rule px-2.5 py-1.5 text-[10px] font-semibold text-ink-soft transition hover:border-brand hover:text-brand-dark" aria-label="Поделиться в Telegram">TG</a>
                <a href={`https://vk.com/share.php?url=${encodedUrl}&title=${shareText}`} target="_blank" rel="noreferrer" className="rounded-[3px] border border-rule px-2.5 py-1.5 text-[10px] font-semibold text-ink-soft transition hover:border-brand hover:text-brand-dark" aria-label="Поделиться во ВКонтакте">VK</a>
                <a href={`https://connect.ok.ru/offer?url=${encodedUrl}&title=${shareText}`} target="_blank" rel="noreferrer" className="rounded-[3px] border border-rule px-2.5 py-1.5 text-[10px] font-semibold text-ink-soft transition hover:border-brand hover:text-brand-dark" aria-label="Поделиться в Одноклассниках">OK</a>
              </div>
            </div>

            <figure className="mt-6">
              <div className="overflow-hidden rounded-[3px] bg-paper-deep">
                <CoverImage src={article.cover} alt={article.title} priority className="aspect-[16/9] w-full object-cover" />
              </div>
              <figcaption className="mt-2 flex items-start justify-between gap-4 text-[11px] leading-[1.45] text-muted">
                <span>{article.coverCredit || "Фото: ИА «ВК Пресс»"}</span>
                <span className="shrink-0">Демонстрационный материал</span>
              </figcaption>
            </figure>

            <div className="article-body mt-7" dangerouslySetInnerHTML={{ __html: bodyToHtml(article.body) }} />

            {article.channels.length > 0 && (
              <div className="mt-8 border border-brand/20 bg-brand-soft px-4 py-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-deep">
                    <CheckIcon className="h-3.5 w-3.5" />
                    Опубликовано автоматически
                  </span>
                  <span className="text-[11px] text-muted">Материал уже вышел в:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {article.channels.map((c) => (
                      <span key={c} className="rounded-[3px] border border-brand/20 bg-white px-2 py-1 text-[10px] font-semibold text-brand-deep">
                        {CHANNEL_LABELS[c] ?? c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="mt-7 flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <Link key={tag} href={`/search?q=${encodeURIComponent(tag)}`} className="rounded-[3px] border border-rule px-2.5 py-1.5 text-[11px] font-medium text-ink-soft transition hover:border-brand hover:text-brand-dark">
                  #{tag}
                </Link>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-rule pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[12px] font-semibold text-ink">Поделиться материалом</p>
              <div className="flex gap-2">
                <a href={`https://t.me/share/url?url=${encodedUrl}&text=${shareText}`} target="_blank" rel="noreferrer" className="rounded-[3px] bg-[#229ED9] px-4 py-2 text-[11px] font-bold text-white transition hover:opacity-90">Telegram</a>
                <a href={`https://vk.com/share.php?url=${encodedUrl}&title=${shareText}`} target="_blank" rel="noreferrer" className="rounded-[3px] bg-[#0077FF] px-4 py-2 text-[11px] font-bold text-white transition hover:opacity-90">ВКонтакте</a>
                <a href={`https://connect.ok.ru/offer?url=${encodedUrl}&title=${shareText}`} target="_blank" rel="noreferrer" className="rounded-[3px] bg-[#EE8208] px-4 py-2 text-[11px] font-bold text-white transition hover:opacity-90">ОК</a>
              </div>
            </div>

            <div className="mt-8 bg-paper-deep p-5">
              <p className="eyebrow text-brand-dark">Материал подготовлен</p>
              <div className="mt-3 flex items-center gap-3">
                <AuthorAvatar name={article.author} />
                <div>
                  <p className="text-[14px] font-bold text-ink">{article.author}</p>
                  <p className="mt-0.5 text-[12px] leading-[1.5] text-muted">
                    Корреспондент редакции «ВК Пресс». Пишет о городской среде, людях и решениях, которые меняют повседневную жизнь края.
                  </p>
                </div>
              </div>
            </div>
          </article>

          <aside className="space-y-8 lg:sticky lg:top-[64px] lg:self-start">
            <PopularList articles={popular.slice(0, 4)} />
            <SubscribeCard />
            <EditorNote />
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-12 border-t-2 border-ink pt-5">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <span className="eyebrow text-brand-dark">По теме</span>
                <h2 className="mt-1 font-serif text-[28px] font-bold leading-none tracking-[-0.02em] text-ink">
                  Читайте также
                </h2>
              </div>
              <Link href={`/section/${section.slug}`} className="inline-flex items-center gap-1 pb-0.5 text-[12px] font-semibold text-ink-soft hover:text-brand-dark">
                Ещё в разделе <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((a) => (
                <RelatedCard key={a.id} article={a} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
