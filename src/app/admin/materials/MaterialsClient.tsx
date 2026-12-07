"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ADMIN_MATERIALS, type AdminStatus } from "@/lib/admin-demo";
import { formatDateTime } from "@/lib/content";
import { StatusBadge, ChannelChip } from "@/components/admin/AdminUI";
import { FilterIcon, MoreIcon, SearchIcon } from "@/components/admin/AdminIcons";

const TABS: { key: "all" | AdminStatus; label: string }[] = [
  { key: "all", label: "Все" },
  { key: "published", label: "Опубликованы" },
  { key: "review", label: "На проверке" },
  { key: "scheduled", label: "Запланированы" },
  { key: "draft", label: "Черновики" },
];

export function MaterialsClient() {
  const [tab, setTab] = useState<"all" | AdminStatus>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return ADMIN_MATERIALS.filter((m) => {
      const matchesTab = tab === "all" || m.status === tab;
      const q = query.trim().toLowerCase();
      const matchesQuery = !q || `${m.title} ${m.author} ${m.section}`.toLowerCase().includes(q);
      return matchesTab && matchesQuery;
    });
  }, [tab, query]);

  return (
    <>
      <div className="flex flex-col gap-2 border-b border-rule pb-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-1 overflow-x-auto">
          {TABS.map((t) => {
            const count = t.key === "all" ? ADMIN_MATERIALS.length : ADMIN_MATERIALS.filter((m) => m.status === t.key).length;
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={`shrink-0 rounded-[3px] px-3 py-1.5 text-[11px] font-semibold transition ${
                  active ? "bg-ink text-white" : "text-ink-soft hover:bg-white hover:text-ink"
                }`}
              >
                {t.label} <span className={`ml-1 ${active ? "text-white/45" : "text-muted/70"}`}>{count}</span>
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-2">
          <label className="flex h-8 w-full items-center gap-2 rounded-[3px] border border-rule bg-white px-2.5 sm:w-[240px]">
            <SearchIcon className="h-3.5 w-3.5 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Найти материал…"
              className="w-full bg-transparent text-[11px] outline-none placeholder:text-muted/70"
            />
          </label>
          <button type="button" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] border border-rule bg-white text-ink-soft hover:border-rule-dark" aria-label="Фильтры">
            <FilterIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-[4px] border border-rule bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead>
              <tr className="border-b border-rule bg-paper/70 text-[9px] uppercase tracking-[0.08em] text-muted">
                <th className="w-8 px-3 py-2.5">
                  <input type="checkbox" aria-label="Выбрать все" className="h-3 w-3 accent-[#559622]" />
                </th>
                <th className="px-2 py-2.5 font-semibold">Материал</th>
                <th className="px-3 py-2.5 font-semibold">Раздел</th>
                <th className="px-3 py-2.5 font-semibold">Автор</th>
                <th className="px-3 py-2.5 font-semibold">Статус</th>
                <th className="px-3 py-2.5 font-semibold">Каналы</th>
                <th className="px-3 py-2.5 font-semibold">Просмотры</th>
                <th className="px-3 py-2.5 font-semibold">Обновлён</th>
                <th className="w-8 px-3 py-2.5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {filtered.map((m) => (
                <tr key={m.id} className="group hover:bg-paper/60">
                  <td className="px-3 py-3">
                    <input type="checkbox" aria-label={`Выбрать «${m.title}»`} className="h-3 w-3 accent-[#559622]" />
                  </td>
                  <td className="max-w-[340px] px-2 py-3">
                    <Link href="/admin/editor" className="block truncate text-[11.5px] font-semibold text-ink group-hover:text-brand-dark">
                      {m.title}
                    </Link>
                    <div className="mt-0.5 flex items-center gap-1.5">
                      {m.ai && <span className="rounded-[2px] bg-brand-soft px-1 py-0.5 text-[8px] font-bold uppercase tracking-[0.06em] text-brand-deep">AI</span>}
                      <span className="text-[9px] text-muted">ID {m.id}</span>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-[10px] text-ink-soft">{m.section}</td>
                  <td className="px-3 py-3 text-[10px] text-ink-soft">{m.author}</td>
                  <td className="px-3 py-3"><StatusBadge status={m.status} /></td>
                  <td className="px-3 py-3">
                    <div className="flex flex-wrap gap-1">
                      {m.channels.map((c) => <ChannelChip key={c} channel={c} />)}
                    </div>
                  </td>
                  <td className="px-3 py-3 text-[10px] tabular-nums text-ink-soft">{m.views.toLocaleString("ru-RU")}</td>
                  <td className="whitespace-nowrap px-3 py-3 text-[10px] text-muted">{formatDateTime(m.updatedAt)}</td>
                  <td className="px-3 py-3">
                    <button type="button" className="text-muted hover:text-ink" aria-label="Действия">
                      <MoreIcon className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="px-6 py-12 text-center">
            <p className="text-[14px] font-bold text-ink">Ничего не найдено</p>
            <p className="mt-1 text-[11px] text-muted">Измените запрос или выберите другой статус.</p>
          </div>
        )}

        <div className="flex flex-col gap-2 border-t border-rule px-4 py-2.5 text-[10px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>Показано {filtered.length} из {ADMIN_MATERIALS.length} материалов</span>
          <div className="flex items-center gap-1">
            <button type="button" className="rounded-[2px] border border-rule px-2 py-1 text-muted hover:border-rule-dark">←</button>
            <span className="rounded-[2px] bg-ink px-2 py-1 font-bold text-white">1</span>
            <button type="button" className="rounded-[2px] border border-rule px-2 py-1 text-muted hover:border-rule-dark">→</button>
          </div>
        </div>
      </div>
    </>
  );
}
