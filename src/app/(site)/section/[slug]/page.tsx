import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  SECTIONS,
  articlesBySection,
  getSection,
  popularArticles,
} from "@/lib/demo-data";
import { absoluteUrl } from "@/lib/base";
import { formatDateTime, readingTime } from "@/lib/content";
import { CoverImage } from "@/components/site/CoverImage";
import { SectionCard } from "@/components/site/ArticleCard";
import { ArrowRightIcon, ClockIcon } from "@/components/site/Icons";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SECTIONS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const section = getSection(slug);
  if (!section) return {};
  const url = absoluteUrl(`/section/${section.slug}/`);
  return {
    title: `${section.name} — новости Краснодара и края`,
    description: section.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: `${section.name} — ВК Пресс`,
      description: section.description,
      url,
      siteName: "ВК Пресс",
      locale: "ru_RU",
    },
  };
}

export default async function SectionPage({ params }: PageProps) {
  const { slug } = await params;
  const section = getSection(slug);
  if (!section) notFound();

  const articles = articlesBySection(section.slug);
  const lead = articles[0];
  const rest = articles.slice(1);
  const otherSections = SECTIONS.filter((s) => s.slug !== section.slug);
  const popular = popularArticles(6).filter((a) => a.sectionSlug !== section.slug).slice(0, 3);

  return (
    <div className="container-page">
      <nav aria-label="Хлебные крошки" className="flex items-center gap-2 border-b border-rule py-3 text-[11px] text-muted">
        <Link href="/" className="transition hover:text-brand-dark">Главная</Link>
        <span className="text-rule-dark">/</span>
        <span className="text-ink-soft">{section.name}</span>
      </nav>

      <header className="grid gap-6 border-b border-rule py-7 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <span className="eyebrow text-brand-dark">Раздел</span>
          <h1 className="mt-1.5 font-serif text-[38px] font-bold leading-none tracking-[-0.03em] text-ink sm:text-[48px]">
            {section.name}
          </h1>
          <p className="mt-3 max-w-[650px] text-[14px] leading-[1.6] text-muted sm:text-[15px]">
            {section.description}
          </p>
        </div>
        <div className="text-left lg:text-right">
          <p className="text-[11px] uppercase tracking-[0.1em] text-muted">Материалов в разделе</p>
          <p className="mt-1 font-serif text-[32px] font-bold leading-none text-brand-dark">{articles.length}</p>
        </div>
      </header>

      {articles.length === 0 ? (
        <p className="py-16 text-center text-[14px] text-muted">В этом разделе пока нет опубликованных материалов.</p>
      ) : (
        <>
          {lead && (
            <div className="mt-6 grid gap-6 lg:grid-cols-[1.45fr_1fr]">
              <Link href={`/news/${lead.slug}`} className="group block">
                <div className="overflow-hidden rounded-[3px] bg-paper-deep">
                  <CoverImage src={lead.cover} alt={lead.title} priority className="aspect-[16/9] w-full object-cover transition duration-700 group-hover:scale-[1.02]" />
                </div>
                <h2 className="mt-3 font-serif text-[26px] font-bold leading-[1.14] tracking-[-0.02em] text-ink group-hover:text-brand-dark sm:text-[31px]">
                  {lead.title}
                </h2>
                <p className="mt-2 max-w-[680px] text-[14px] leading-[1.55] text-muted">{lead.lead}</p>
                <div className="mt-2.5 flex flex-wrap items-center gap-4 text-[11px] text-muted">
                  <span>{formatDateTime(lead.publishedAt)}</span>
                  <span className="inline-flex items-center gap-1.5"><ClockIcon className="h-3.5 w-3.5" />{readingTime(lead.body)} мин</span>
                </div>
              </Link>
              <div className="border-t border-rule pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                {rest.slice(0, 3).map((a, i) => (
                  <article key={a.id} className={`group py-4 ${i === 0 ? "pt-0" : ""} ${i !== 2 ? "border-b border-rule" : ""}`}>
                    <Link href={`/news/${a.slug}`}>
                      <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-brand-dark">{section.name}</span>
                      <h3 className="mt-1 font-serif text-[19px] font-bold leading-[1.2] text-ink group-hover:text-brand-dark">{a.title}</h3>
                      <p className="mt-1 clamp-2 text-[12.5px] leading-[1.5] text-muted">{a.lead}</p>
                    </Link>
                  </article>
                ))}

                {rest.length <= 3 && popular.length > 0 && (
                  <div className="mt-4 border-t border-rule pt-4">
                    <p className="eyebrow text-muted">Читают сейчас</p>
                    <div className="mt-1">
                      {popular.map((a, i) => (
                        <Link key={a.id} href={`/news/${a.slug}`} className="group flex gap-3 border-b border-rule py-3 last:border-0 last:pb-0">
                          <span className="w-4 shrink-0 font-serif text-[17px] font-bold leading-none text-rule-dark">{i + 1}</span>
                          <span className="min-w-0">
                            <span className="clamp-2 block text-[12.5px] font-semibold leading-[1.35] text-ink transition group-hover:text-brand-dark">{a.title}</span>
                            <span className="mt-1 block text-[10px] text-muted">{a.views.toLocaleString("ru-RU")} просмотров</span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {rest.length > 3 && (
            <div className="mt-10">
              <div className="mb-4 flex items-center justify-between border-b-2 border-ink pb-2">
                <h2 className="text-[15px] font-extrabold uppercase tracking-[0.06em] text-ink">Ещё в разделе</h2>
                <span className="text-[11px] text-muted">{articles.length} материалов</span>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {rest.slice(3).map((a) => (
                  <SectionCard key={a.id} article={a} />
                ))}
              </div>
            </div>
          )}

        </>
      )}

      <div className="mt-12 border-t border-rule pt-5">
        <span className="eyebrow text-muted">Смотреть другие разделы</span>
        <div className="mt-3 flex flex-wrap gap-2">
          {otherSections.map((s) => (
            <Link key={s.slug} href={`/section/${s.slug}`} className="inline-flex items-center gap-1.5 rounded-[3px] border border-rule bg-white px-3 py-2 text-[12px] font-semibold text-ink-soft transition hover:border-brand hover:text-brand-dark">
              {s.name} <ArrowRightIcon className="h-3 w-3" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
