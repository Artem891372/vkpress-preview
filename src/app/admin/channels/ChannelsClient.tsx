"use client";

import { useState } from "react";
import Link from "next/link";
import { CHANNEL_STATES } from "@/lib/demo-data";
import { CHANNEL_LOG } from "@/lib/admin-demo";
import { Panel } from "@/components/admin/AdminUI";
import { ArrowUpRightIcon, CheckIcon, SendIcon } from "@/components/admin/AdminIcons";

const BADGE: Record<string, string> = {
  telegram: "bg-[#229ED9] text-white",
  dzen: "bg-ink text-white",
  vk: "bg-[#0077FF] text-white",
  ok: "bg-[#EE8208] text-white",
  max: "bg-brand text-white",
};

const LETTER: Record<string, string> = {
  telegram: "TG",
  dzen: "Д",
  vk: "VK",
  ok: "OK",
  max: "M",
};

export function ChannelsClient() {
  const [auto, setAuto] = useState<Record<string, boolean>>(
    Object.fromEntries(CHANNEL_STATES.map((c) => [c.key, c.status === "ok"]))
  );
  const [toast, setToast] = useState<string | null>(null);

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: "Доставлено сегодня", value: "28", note: "Telegram · Дзен · ВК", tone: "text-ink" },
          { label: "Ошибки доставки", value: "1", note: "Одноклассники · токен", tone: "text-breaking" },
          { label: "Среднее время", value: "4,2 с", note: "от публикации до канала", tone: "text-ink" },
        ].map((s) => (
          <div key={s.label} className="rounded-[4px] border border-rule bg-white px-4 py-3">
            <p className="text-[9px] font-semibold uppercase tracking-[0.09em] text-muted">{s.label}</p>
            <p className={`mt-2 text-[25px] font-extrabold leading-none tracking-[-0.04em] ${s.tone}`}>{s.value}</p>
            <p className="mt-1 text-[9px] text-muted">{s.note}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {CHANNEL_STATES.map((c) => (
          <div key={c.key} className={`rounded-[4px] border bg-white ${c.status === "warning" ? "border-breaking/25" : "border-rule"}`}>
            <div className="flex items-start gap-3 px-4 pt-4">
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] text-[12px] font-extrabold ${BADGE[c.key] ?? "bg-ink text-white"}`}>
                {LETTER[c.key] ?? c.name[0]}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-[13px] font-bold text-ink">{c.name}</h2>
                  <span className={`inline-flex items-center gap-1 rounded-[2px] px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.05em] ${
                    c.status === "ok"
                      ? "bg-emerald-50 text-emerald-700"
                      : c.status === "warning"
                        ? "bg-breaking-soft text-breaking"
                        : "bg-stone-100 text-stone-500"
                  }`}>
                    <span className={`h-1 w-1 rounded-full ${c.status === "ok" ? "bg-emerald-500" : c.status === "warning" ? "bg-breaking" : "bg-stone-400"}`} />
                    {c.label}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-[10px] text-muted">{c.handle}</p>
                <p className="mt-1 text-[10px] leading-[1.4] text-ink-soft">{c.detail}</p>
              </div>
              <button
                type="button"
                onClick={() => setAuto((prev) => ({ ...prev, [c.key]: !prev[c.key] }))}
                className={`mt-0.5 flex h-4 w-7 shrink-0 items-center rounded-full p-0.5 transition ${auto[c.key] ? "bg-brand" : "bg-rule-dark"}`}
                aria-label={`Автопубликация в ${c.name}`}
                aria-pressed={auto[c.key]}
                disabled={c.status === "off"}
              >
                <span className={`h-3 w-3 rounded-full bg-white shadow-sm transition ${auto[c.key] ? "translate-x-3" : "translate-x-0"}`} />
              </button>
            </div>

            <div className="mx-4 mt-3 flex items-center gap-2 rounded-[3px] bg-paper px-2.5 py-2">
              <span className="text-[8px] font-bold uppercase tracking-[0.08em] text-muted">Формат</span>
              <span className="text-[9.5px] text-ink-soft">{c.format}</span>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-rule px-4 py-2.5">
              <span className="text-[9px] text-muted">
                {c.status === "off" ? "Требуется токен" : auto[c.key] ? "Автопубликация включена" : "Автопубликация выключена"}
              </span>
              <div className="flex items-center gap-2">
                {c.status !== "off" && (
                  <button type="button" onClick={() => setToast(`Демо: тестовая публикация отправлена в ${c.name}.`)} className="inline-flex items-center gap-1 text-[9px] font-semibold text-ink-soft hover:text-ink">
                    <SendIcon className="h-3 w-3" /> Тест
                  </button>
                )}
                <Link href="/admin/settings" className="inline-flex items-center gap-1 text-[9px] font-bold text-brand-dark hover:underline">
                  {c.status === "warning" ? "Переподключить" : c.status === "off" ? "Подключить" : "Настроить"} <ArrowUpRightIcon className="h-2.5 w-2.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <Panel title="Как проходит публикация" subtitle="Очередь не теряет материалы при сбоях канала">
          <div className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center">
            {[
              { n: "01", t: "Материал", d: "редактор нажимает «Опубликовать»" },
              { n: "02", t: "Очередь", d: "задача сохраняется в БД" },
              { n: "03", t: "Формат", d: "текст под каждый канал" },
              { n: "04", t: "Отправка", d: "повтор при ошибке" },
              { n: "05", t: "Лог", d: "ссылка и статус" },
            ].map((s, i) => (
              <div key={s.n} className="flex flex-1 items-center gap-2">
                <div className="min-w-0 flex-1 rounded-[3px] border border-rule bg-paper/70 px-2.5 py-2">
                  <span className="text-[8px] font-bold text-brand-dark">{s.n}</span>
                  <p className="mt-0.5 text-[10px] font-bold text-ink">{s.t}</p>
                  <p className="mt-0.5 text-[8px] leading-[1.35] text-muted">{s.d}</p>
                </div>
                {i < 4 && <span className="hidden shrink-0 text-[10px] text-rule-dark sm:block">→</span>}
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Настройки по умолчанию" subtitle="Для новых материалов">
          <div className="divide-y divide-rule">
            {[
              ["Публиковать на сайте", true],
              ["Отправлять в Telegram", true],
              ["Обновлять RSS для Дзена", true],
              ["Дублировать во ВКонтакте", true],
              ["Одноклассники", false],
              ["MAX", false],
            ].map(([label, on]) => (
              <div key={String(label)} className="flex items-center justify-between px-4 py-2">
                <span className="text-[10px] text-ink-soft">{label}</span>
                <span className={`h-3.5 w-6 rounded-full p-0.5 ${on ? "bg-brand" : "bg-rule-dark"}`}>
                  <span className={`block h-2.5 w-2.5 rounded-full bg-white ${on ? "translate-x-2.5" : ""}`} />
                </span>
              </div>
            ))}
          </div>
          <div className="border-t border-rule px-4 py-2.5 text-[9px] leading-[1.45] text-muted">
            Настройки можно переопределить для каждого материала в редакторе.
          </div>
        </Panel>
      </div>

      <div className="mt-4">
        <Panel title="Журнал доставки" subtitle="Последние отправки" action={<span className="text-[9px] text-muted">Демо-данные</span>}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b border-rule bg-paper/60 text-[9px] uppercase tracking-[0.08em] text-muted">
                  <th className="px-4 py-2 font-semibold">Время</th>
                  <th className="px-3 py-2 font-semibold">Канал</th>
                  <th className="px-3 py-2 font-semibold">Материал</th>
                  <th className="px-4 py-2 font-semibold">Статус</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {CHANNEL_LOG.map((l, i) => (
                  <tr key={i} className="hover:bg-paper/60">
                    <td className="whitespace-nowrap px-4 py-2.5 text-[9px] tabular-nums text-muted">{l.time}</td>
                    <td className="px-3 py-2.5 text-[10px] font-semibold text-ink">{l.channel}</td>
                    <td className="max-w-[380px] truncate px-3 py-2.5 text-[10px] text-ink-soft">{l.title}</td>
                    <td className="px-4 py-2.5">
                      <span className={`inline-flex items-center gap-1 text-[9px] font-semibold ${l.status === "Доставлено" ? "text-emerald-700" : "text-breaking"}`}>
                        {l.status === "Доставлено" ? <CheckIcon className="h-3 w-3" /> : "!"} {l.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>

      {toast && (
        <div className="fixed bottom-4 right-4 z-50 flex max-w-[360px] items-start gap-3 rounded-[4px] border border-brand/25 bg-ink px-4 py-3 text-white shadow-xl">
          <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
          <p className="text-[11px] leading-[1.5]">{toast}</p>
          <button type="button" onClick={() => setToast(null)} className="ml-1 shrink-0 text-white/45 hover:text-white" aria-label="Закрыть">×</button>
        </div>
      )}
    </>
  );
}
