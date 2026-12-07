import Link from "next/link";
import type { DemoArticle, DemoSection } from "@/lib/demo-data";
import { SectionCard } from "@/components/site/ArticleCard";
import { ArrowRightIcon } from "@/components/site/Icons";

export function SectionBlock({
  section,
  articles,
}: {
  section: DemoSection;
  articles: DemoArticle[];
}) {
  if (articles.length === 0) return null;
  return (
    <section className="mt-11 border-t border-rule pt-6">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <span className="eyebrow text-brand-dark">Раздел</span>
          <h2 className="mt-1 font-serif text-[28px] font-bold leading-none tracking-[-0.02em] text-ink">
            {section.name}
          </h2>
        </div>
        <Link
          href={`/section/${section.slug}`}
          className="inline-flex shrink-0 items-center gap-1.5 pb-0.5 text-[12px] font-semibold text-ink-soft transition hover:text-brand-dark"
        >
          Все материалы <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {articles.slice(0, 3).map((a) => (
          <SectionCard key={a.id} article={a} />
        ))}
      </div>
    </section>
  );
}
