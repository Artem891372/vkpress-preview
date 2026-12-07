import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { absoluteUrl } from "@/lib/base";
import { SearchClient } from "./SearchClient";

export const metadata: Metadata = {
  title: "Поиск по сайту",
  description: "Поиск новостей Краснодара и Краснодарского края по архиву «ВК Пресс».",
  alternates: { canonical: absoluteUrl("/search/") },
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <div className="container-page">
      <nav aria-label="Хлебные крошки" className="flex items-center gap-2 border-b border-rule py-3 text-[11px] text-muted">
        <Link href="/" className="transition hover:text-brand-dark">Главная</Link>
        <span className="text-rule-dark">/</span>
        <span className="text-ink-soft">Поиск</span>
      </nav>

      <header className="border-b border-rule py-7">
        <span className="eyebrow text-brand-dark">Архив</span>
        <h1 className="mt-1.5 font-serif text-[36px] font-bold leading-none tracking-[-0.03em] text-ink sm:text-[44px]">
          Поиск по сайту
        </h1>
        <p className="mt-2 max-w-[600px] text-[13px] leading-[1.6] text-muted">
          Найдите материал по теме, событию, человеку или населённому пункту.
        </p>
      </header>

      <Suspense fallback={<p className="py-10 text-[13px] text-muted">Загружаем поиск…</p>}>
        <SearchClient />
      </Suspense>
    </div>
  );
}
