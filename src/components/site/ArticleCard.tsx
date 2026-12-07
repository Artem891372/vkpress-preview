import Link from "next/link";
import type { DemoArticle } from "@/lib/demo-data";
import { sectionOf } from "@/lib/demo-data";
import { formatDateTime, readingTime } from "@/lib/content";
import { CoverImage } from "@/components/site/CoverImage";
import { ClockIcon, EyeIcon } from "@/components/site/Icons";

export function SectionLabel({
  article,
  light = false,
}: {
  article: DemoArticle;
  light?: boolean;
}) {
  const section = sectionOf(article);
  return (
    <span
      className={`eyebrow inline-flex items-center gap-2 ${
        article.breaking ? (light ? "text-white" : "text-breaking") : light ? "text-white/85" : "text-brand-dark"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${article.breaking ? "bg-breaking" : "bg-brand"}`} />
      {article.breaking ? "Срочно" : section.name}
    </span>
  );
}

export function MetaLine({ article, light = false }: { article: DemoArticle; light?: boolean }) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] ${
        light ? "text-white/70" : "text-muted"
      }`}
    >
      <span>{formatDateTime(article.publishedAt)}</span>
      <span className="inline-flex items-center gap-1.5">
        <ClockIcon className="h-3.5 w-3.5" />
        {readingTime(article.body)} мин
      </span>
      <span className="inline-flex items-center gap-1.5">
        <EyeIcon className="h-3.5 w-3.5" />
        {article.views.toLocaleString("ru-RU")}
      </span>
    </div>
  );
}

export function HeroCard({ article }: { article: DemoArticle }) {
  return (
    <Link href={`/news/${article.slug}`} className="group relative block overflow-hidden rounded-[3px] bg-ink">
      <div className="relative aspect-[5/4] sm:aspect-[16/9] lg:aspect-[16/10]">
        <CoverImage
          src={article.cover}
          alt={article.title}
          priority
          className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.025]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/5" />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 lg:p-9">
        <SectionLabel article={article} light />
        <h2 className="mt-3 max-w-4xl font-serif text-[28px] font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-[36px] lg:text-[43px]">
          {article.title}
        </h2>
        <p className="mt-3 hidden max-w-2xl text-[15px] leading-relaxed text-white/78 sm:block">
          {article.lead}
        </p>
        <div className="mt-4">
          <MetaLine article={article} light />
        </div>
      </div>
    </Link>
  );
}

export function SecondaryCard({ article }: { article: DemoArticle }) {
  return (
    <Link href={`/news/${article.slug}`} className="group block">
      <div className="overflow-hidden rounded-[3px] bg-paper-deep">
        <CoverImage
          src={article.cover}
          alt={article.title}
          className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-[1.025]"
        />
      </div>
      <div className="pt-3">
        <SectionLabel article={article} />
        <h3 className="mt-1.5 font-serif text-[20px] font-bold leading-[1.18] tracking-[-0.01em] text-ink group-hover:text-brand-dark sm:text-[22px]">
          {article.title}
        </h3>
        <p className="mt-1.5 clamp-2 text-[13.5px] leading-[1.5] text-muted">{article.lead}</p>
      </div>
    </Link>
  );
}

export function FeedItem({ article }: { article: DemoArticle }) {
  return (
    <article className="group grid grid-cols-[1fr_112px] gap-4 border-b border-rule py-5 first:pt-0 sm:grid-cols-[1fr_210px] sm:gap-6 sm:py-6">
      <div className="min-w-0">
        <SectionLabel article={article} />
        <h3 className="mt-1.5 font-serif text-[20px] font-bold leading-[1.18] tracking-[-0.012em] text-ink sm:text-[23px]">
          <Link href={`/news/${article.slug}`} className="group-hover:text-brand-dark">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 hidden clamp-2 text-[14px] leading-[1.55] text-muted sm:block">{article.lead}</p>
        <div className="mt-2.5">
          <MetaLine article={article} />
        </div>
      </div>
      <Link
        href={`/news/${article.slug}`}
        className="relative mt-0.5 block overflow-hidden rounded-[3px] bg-paper-deep"
        tabIndex={-1}
        aria-hidden
      >
        <CoverImage
          src={article.cover}
          alt=""
          className="aspect-[4/3] h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] sm:aspect-[16/10]"
        />
      </Link>
    </article>
  );
}

export function CompactCard({
  article,
  index,
}: {
  article: DemoArticle;
  index: number;
}) {
  return (
    <Link
      href={`/news/${article.slug}`}
      className="group flex gap-3 border-b border-rule py-3.5 last:border-b-0 last:pb-0 first:pt-0"
    >
      <span className="number-rank w-7 shrink-0 pt-0.5 font-serif text-[25px] font-bold leading-none text-brand/35">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-brand-dark">
          {sectionOf(article).name}
        </span>
        <h4 className="mt-0.5 font-serif text-[16px] font-bold leading-[1.24] text-ink group-hover:text-brand-dark">
          {article.title}
        </h4>
        <span className="mt-1 block text-[11px] text-muted">{article.views.toLocaleString("ru-RU")} просмотров</span>
      </div>
    </Link>
  );
}

export function SectionCard({ article }: { article: DemoArticle }) {
  return (
    <Link href={`/news/${article.slug}`} className="group block">
      <div className="overflow-hidden rounded-[3px] bg-paper-deep">
        <CoverImage
          src={article.cover}
          alt={article.title}
          className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.025]"
        />
      </div>
      <div className="pt-2.5">
        <h3 className="font-serif text-[18px] font-bold leading-[1.22] text-ink group-hover:text-brand-dark">
          {article.title}
        </h3>
        <p className="mt-1.5 clamp-2 text-[12.5px] leading-[1.5] text-muted">{article.lead}</p>
      </div>
    </Link>
  );
}

export function RelatedCard({ article }: { article: DemoArticle }) {
  return (
    <Link href={`/news/${article.slug}`} className="group block">
      <div className="overflow-hidden rounded-[3px] bg-paper-deep">
        <CoverImage
          src={article.cover}
          alt={article.title}
          className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-[1.025]"
        />
      </div>
      <span className="mt-2 block text-[10px] font-bold uppercase tracking-[0.1em] text-brand-dark">
        {sectionOf(article).name}
      </span>
      <h3 className="mt-1 font-serif text-[18px] font-bold leading-[1.2] text-ink group-hover:text-brand-dark">
        {article.title}
      </h3>
    </Link>
  );
}

export function AuthorAvatar({ name }: { name: string }) {
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-soft text-[11px] font-bold text-brand-deep">
      {initials}
    </span>
  );
}
