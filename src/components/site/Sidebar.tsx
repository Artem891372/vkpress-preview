import Link from "next/link";
import type { DemoArticle } from "@/lib/demo-data";
import { sectionOf } from "@/lib/demo-data";
import { CompactCard } from "@/components/site/ArticleCard";
import { ArrowRightIcon, SparklesIcon } from "@/components/site/Icons";

export function SidebarHeading({ title, href }: { title: string; href?: string }) {
  return (
    <div className="mb-3 flex items-center justify-between border-b-2 border-ink pb-2">
      <h2 className="text-[13px] font-extrabold uppercase tracking-[0.08em] text-ink">{title}</h2>
      {href && (
        <Link href={href} className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-dark hover:text-brand">
          Все <ArrowRightIcon className="h-3 w-3" />
        </Link>
      )}
    </div>
  );
}

export function PopularList({ articles }: { articles: DemoArticle[] }) {
  return (
    <section>
      <SidebarHeading title="Читают сейчас" />
      <div>
        {articles.map((a, i) => (
          <CompactCard key={a.id} article={a} index={i} />
        ))}
      </div>
    </section>
  );
}

export function ForYouList({ articles }: { articles: DemoArticle[] }) {
  return (
    <section>
      <SidebarHeading title="Для вас" />
      <div className="space-y-3.5">
        {articles.map((a) => (
          <Link key={a.id} href={`/news/${a.slug}`} className="group block border-b border-rule pb-3.5 last:border-b-0 last:pb-0">
            <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-brand-dark">
              {sectionOf(a).name}
            </span>
            <h3 className="mt-1 font-serif text-[16px] font-bold leading-[1.26] text-ink group-hover:text-brand-dark">
              {a.title}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function SubscribeCard() {
  return (
    <section className="relative overflow-hidden bg-brand-soft p-5">
      <div className="absolute -right-5 -top-5 h-20 w-20 rounded-full border-[14px] border-brand/10" aria-hidden />
      <SparklesIcon className="h-5 w-5 text-brand-dark" />
      <h2 className="mt-3 font-serif text-[23px] font-bold leading-[1.12] tracking-[-0.015em] text-ink">
        Главное за день — без лишнего шума
      </h2>
      <p className="mt-2 text-[13px] leading-[1.55] text-ink-soft">
        Одно письмо вечером: что случилось в крае и почему это важно.
      </p>
      <form className="mt-4 space-y-2" action="#" method="post">
        <label htmlFor="sidebar-email" className="sr-only">E-mail</label>
        <input
          id="sidebar-email"
          type="email"
          placeholder="Ваш e-mail"
          className="h-10 w-full rounded-[3px] border border-brand/20 bg-white px-3 text-[13px] outline-none placeholder:text-muted/70 focus:border-brand"
        />
        <button type="button" className="h-10 w-full rounded-[3px] bg-brand text-[12px] font-bold text-white transition hover:bg-brand-dark">
          Подписаться на сводку
        </button>
      </form>
      <p className="mt-2 text-[10px] leading-[1.4] text-muted">
        Демо-форма. В рабочей версии — подтверждение подписки и отписка в один клик.
      </p>
    </section>
  );
}

export function EditorNote() {
  return (
    <section className="border border-rule bg-white p-5">
      <div className="flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-brand" />
        <span className="eyebrow text-muted">От редакции</span>
      </div>
      <p className="mt-3 font-serif text-[18px] italic leading-[1.42] text-ink-soft">
        «Мы не гонимся за каждой новостью. Наша задача — объяснить, что происходит в крае и как это касается вас».
      </p>
      <p className="mt-3 text-[11px] font-semibold text-ink">Редакция «ВК Пресс»</p>
    </section>
  );
}
