"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { searchArticles } from "@/lib/demo-data";
import { appHref } from "@/lib/base";
import { FeedItem } from "@/components/site/ArticleCard";
import { SearchIcon } from "@/components/site/Icons";

const POPULAR = ["Краснодар", "транспорт", "погода", "ЖКХ", "театр", "урожай"];

export function SearchClient() {
  const params = useSearchParams();
  const urlQuery = params.get("q") ?? "";
  const [query, setQuery] = useState(urlQuery);

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  const results = useMemo(() => (query.trim() ? searchArticles(query.trim()) : []), [query]);
  const hasQuery = query.trim().length > 0;

  return (
    <>
      <form action={appHref("/search/")} method="get" className="mt-6 flex max-w-[760px]">
        <div className="relative flex-1">
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            name="q"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Что найти? Например, транспорт или погода"
            className="h-12 w-full rounded-l-[3px] border border-rule bg-white pl-11 pr-4 text-[14px] text-ink outline-none placeholder:text-muted/70 focus:border-brand"
            autoFocus
          />
        </div>
        <button type="submit" className="h-12 rounded-r-[3px] bg-brand px-5 text-[12px] font-bold text-white transition hover:bg-brand-dark">
          Найти
        </button>
      </form>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[11px] text-muted">Часто ищут:</span>
        {POPULAR.map((tag) => (
          <Link key={tag} href={`/search?q=${encodeURIComponent(tag)}`} className="rounded-[3px] border border-rule bg-white px-2.5 py-1 text-[11px] text-ink-soft transition hover:border-brand hover:text-brand-dark">
            {tag}
          </Link>
        ))}
      </div>

      <div className="mt-8 border-t-2 border-ink pt-4" aria-live="polite">
        {!hasQuery && (
          <div className="py-10">
            <p className="font-serif text-[24px] font-bold text-ink">Введите запрос</p>
            <p className="mt-2 max-w-[520px] text-[13px] leading-[1.6] text-muted">
              Поиск идёт по заголовкам, лидам и текстам материалов. В рабочей версии — с учётом морфологии, опечаток и синонимов.
            </p>
          </div>
        )}

        {hasQuery && results.length === 0 && (
          <div className="py-10">
            <p className="font-serif text-[24px] font-bold text-ink">Ничего не нашлось</p>
            <p className="mt-2 max-w-[520px] text-[13px] leading-[1.6] text-muted">
              По запросу «{query.trim()}» материалов нет. Попробуйте сформулировать короче или посмотрите популярные запросы выше.
            </p>
          </div>
        )}

        {hasQuery && results.length > 0 && (
          <>
            <p className="mb-2 text-[11px] uppercase tracking-[0.1em] text-muted">
              Найдено: <span className="font-bold text-ink">{results.length}</span>
            </p>
            {results.map((a) => (
              <FeedItem key={a.id} article={a} />
            ))}
          </>
        )}
      </div>
    </>
  );
}
