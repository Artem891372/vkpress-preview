import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { AdminNav } from "@/components/admin/AdminNav";
import { SearchIcon, BellIcon } from "@/components/admin/AdminIcons";

export const metadata: Metadata = {
  title: {
    default: "Редакция",
    template: "%s — Редакция «ВК Пресс»",
  },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f1f0ea] lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
      <aside className="flex flex-col bg-ink text-white lg:sticky lg:top-0 lg:h-screen">
        <div className="flex items-center justify-between gap-3 px-5 pb-3 pt-4 lg:pb-5">
          <Link href="/admin" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-[3px] bg-brand text-[12px] font-extrabold text-white">ВК</span>
            <span>
              <span className="block text-[13px] font-bold leading-none">ВК Пресс</span>
              <span className="mt-1 block text-[9px] uppercase tracking-[0.14em] text-white/40">Редакция</span>
            </span>
          </Link>
          <span className="rounded-[2px] border border-white/15 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-white/45 lg:hidden">
            Демо
          </span>
        </div>
        <AdminNav />
        <div className="mt-auto hidden border-t border-white/10 p-4 lg:block">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-[10px] font-bold text-brand-deep">АК</span>
            <div className="min-w-0">
              <p className="truncate text-[12px] font-semibold text-white">Анна Ковалёва</p>
              <p className="truncate text-[10px] text-white/40">Шеф-редактор</p>
            </div>
          </div>
          <p className="mt-3 text-[10px] leading-[1.45] text-white/30">
            Демонстрационный доступ. В рабочей версии — роли, журнал действий и двухфакторный вход.
          </p>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-rule bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">
          <div className="min-w-0">
            <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-muted">Рабочее пространство</p>
            <p className="truncate text-[12px] font-bold text-ink">Редакция «ВК Пресс»</p>
          </div>
          <label className="ml-auto hidden h-8 w-[230px] items-center gap-2 rounded-[3px] border border-rule bg-paper px-2.5 lg:flex">
            <SearchIcon className="h-3.5 w-3.5 text-muted" />
            <input type="search" placeholder="Найти материал…" className="w-full bg-transparent text-[11px] outline-none placeholder:text-muted/70" />
          </label>
          <span className="hidden rounded-[3px] border border-amber-300/60 bg-amber-50 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.08em] text-amber-800 sm:block">
            Демо-режим
          </span>
          <button type="button" className="relative flex h-8 w-8 items-center justify-center rounded-[3px] border border-rule text-ink-soft hover:border-rule-dark" aria-label="Уведомления">
            <BellIcon className="h-4 w-4" />
            <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-breaking" />
          </button>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-soft text-[10px] font-bold text-brand-deep">АК</span>
        </header>
        <main className="px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7">{children}</main>
      </div>
    </div>
  );
}
