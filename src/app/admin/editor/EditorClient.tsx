"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { DEMO_ARTICLES, AI_TASKS } from "@/lib/demo-data";
import { bodyToHtml } from "@/lib/content";
import { CoverImage } from "@/components/site/CoverImage";
import {
  ArrowUpRightIcon,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  ClockIcon,
  ExternalIcon,
  MoreIcon,
  SparklesIcon,
} from "@/components/admin/AdminIcons";

const ARTICLE = DEMO_ARTICLES[0];

const CHANNELS = [
  { key: "telegram", label: "Telegram", note: "@vkpressru · 3 480 подписчиков", format: "Заголовок + лид + фото" },
  { key: "dzen", label: "Дзен", note: "RSS-фид · обновление 8 минут назад", format: "Полный текст + обложка" },
  { key: "vk", label: "ВКонтакте", note: "vk.com/vkpressru · 12 100", format: "Короткий текст + ссылка" },
  { key: "ok", label: "Одноклассники", note: "Требуется переподключение", format: "Текст + фото + ссылка" },
  { key: "max", label: "MAX", note: "Не подключён", format: "Заголовок + ссылка" },
];

const TOOLBAR = ["B", "I", "H2", "“", "•", "—", "🔗", "IMG"];

export function EditorClient() {
  const [title, setTitle] = useState(ARTICLE.title);
  const [lead, setLead] = useState(ARTICLE.lead);
  const [channels, setChannels] = useState<Record<string, boolean>>({
    telegram: true,
    dzen: true,
    vk: true,
    ok: false,
    max: false,
  });
  const [aiResult, setAiResult] = useState<{ title: string; output: string } | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [seoTitle, setSeoTitle] = useState("Ограничения на воду в Краснодаре продлили до 8 декабря");
  const [seoDescription, setSeoDescription] = useState("В четырёх микрорайонах Краснодара сохраняются ограничения водоснабжения. Коммунальщики обещают вернуть нормативный напор к утру 8 декабря.");

  const bodyHtml = useMemo(
    () => bodyToHtml(ARTICLE.body.split("\n\n").slice(0, 5).join("\n\n")),
    []
  );

  function runAi(taskKey: string) {
    const task = AI_TASKS.find((t) => t.key === taskKey);
    if (!task) return;
    setAiResult({ title: task.title, output: task.output });
  }

  const enabledChannels = CHANNELS.filter((c) => channels[c.key]).length;

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-[10px] text-muted">
        <div className="flex items-center gap-2">
          <Link href="/admin/materials" className="font-semibold text-ink-soft hover:text-brand-dark">Материалы</Link>
          <span>/</span>
          <span>Редактор</span>
          <span className="rounded-[2px] bg-amber-50 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-amber-800">Черновик</span>
        </div>
        <span className="inline-flex items-center gap-1.5"><ClockIcon className="h-3 w-3" /> Автосохранение 2 минуты назад</span>
      </div>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-brand-dark">Материал</p>
          <h1 className="mt-1 text-[25px] font-extrabold tracking-[-0.03em] text-ink sm:text-[29px]">Редактор материала</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link href={`/news/${ARTICLE.slug}`} target="_blank" className="inline-flex h-8 items-center gap-1.5 rounded-[3px] border border-rule bg-white px-3 text-[11px] font-semibold text-ink-soft hover:border-rule-dark">
            Предпросмотр <ExternalIcon className="h-3.5 w-3.5" />
          </Link>
          <button type="button" onClick={() => setToast("Демо: черновик сохранён. В рабочей версии — версии, автосохранение и журнал правок.")} className="h-8 rounded-[3px] border border-rule bg-white px-3 text-[11px] font-semibold text-ink-soft hover:border-rule-dark">
            Сохранить
          </button>
          <button type="button" onClick={() => setToast(`Демо: материал поставлен в очередь. При публикации уйдёт в ${enabledChannels} канала.`)} className="inline-flex h-8 items-center gap-1.5 rounded-[3px] bg-brand px-3 text-[11px] font-bold text-white hover:bg-brand-dark">
            <CheckIcon className="h-3.5 w-3.5" /> Опубликовать
          </button>
          <button type="button" className="flex h-8 w-8 items-center justify-center rounded-[3px] border border-rule bg-white text-ink-soft hover:border-rule-dark" aria-label="Ещё">
            <MoreIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-4">
          <section className="overflow-hidden rounded-[4px] border border-rule bg-white">
            <div className="relative aspect-[21/8] bg-paper-deep">
              <CoverImage src={ARTICLE.cover} alt="" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-end justify-between gap-2">
                <div className="flex gap-2">
                  <button type="button" className="rounded-[2px] bg-white/95 px-2.5 py-1.5 text-[10px] font-semibold text-ink hover:bg-white">Заменить обложку</button>
                  <button type="button" className="rounded-[2px] bg-black/40 px-2.5 py-1.5 text-[10px] font-semibold text-white backdrop-blur hover:bg-black/55">Медиатека</button>
                </div>
                <span className="rounded-[2px] bg-black/45 px-2 py-1 text-[9px] text-white/80">1200 × 675 · WebP · 148 КБ</span>
              </div>
            </div>

            <div className="p-4 sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" className="inline-flex items-center gap-1.5 rounded-[3px] border border-rule bg-paper px-2.5 py-1.5 text-[10px] font-semibold text-ink-soft">
                  Общество <ChevronDownIcon className="h-3 w-3" />
                </button>
                <span className="rounded-[3px] border border-breaking/20 bg-breaking-soft px-2 py-1 text-[9px] font-bold uppercase tracking-[0.08em] text-breaking">Срочно</span>
                <span className="text-[10px] text-muted">·</span>
                <span className="text-[10px] text-muted">5 минут чтения</span>
              </div>

              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                aria-label="Заголовок"
                className="mt-4 w-full border-0 bg-transparent p-0 font-serif text-[28px] font-bold leading-[1.1] tracking-[-0.025em] text-ink outline-none placeholder:text-muted/40 sm:text-[36px]"
                placeholder="Заголовок материала"
              />
              <textarea
                value={lead}
                onChange={(e) => setLead(e.target.value)}
                aria-label="Лид"
                rows={2}
                className="mt-3 w-full resize-none border-0 bg-transparent p-0 font-serif text-[16px] leading-[1.5] text-ink-soft outline-none placeholder:text-muted/40 sm:text-[18px]"
                placeholder="Короткий лид — 1–2 предложения"
              />
              <div className="mt-2 text-right text-[9px] text-muted">{lead.length} / 240</div>

              <div className="mt-3 flex flex-wrap items-center gap-1 border-y border-rule py-1.5">
                {TOOLBAR.map((t) => (
                  <button key={t} type="button" className="flex h-7 min-w-7 items-center justify-center rounded-[2px] px-1.5 text-[11px] font-semibold text-ink-soft hover:bg-paper hover:text-ink" title={t}>
                    {t}
                  </button>
                ))}
                <span className="ml-auto text-[9px] text-muted">Markdown / визуальный редактор</span>
              </div>

              <div
                className="article-body mt-4 max-h-[430px] overflow-y-auto pr-2 outline-none"
                contentEditable
                suppressContentEditableWarning
                dangerouslySetInnerHTML={{ __html: bodyHtml }}
              />

              <div className="mt-5 border-l-2 border-brand bg-brand-soft p-3">
                <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-brand-deep">Читайте также</p>
                <p className="mt-1 font-serif text-[16px] font-bold leading-[1.25] text-ink">Что изменится для жителей при новой схеме движения в центре Краснодара</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-rule pt-3">
                <span className="text-[10px] text-muted">Обложка: {ARTICLE.coverCredit}</span>
                <button type="button" className="text-[10px] font-semibold text-brand-dark hover:underline">Изменить подпись</button>
              </div>
            </div>
          </section>

          <section className="rounded-[4px] border border-rule bg-white">
            <header className="flex items-center justify-between border-b border-rule px-4 py-3">
              <div>
                <h2 className="text-[13px] font-bold text-ink">SEO и поиск в AI</h2>
                <p className="mt-0.5 text-[10px] text-muted">Как материал выглядит в Google, Яндексе и ответах нейросетей</p>
              </div>
              <button type="button" onClick={() => { setSeoTitle(AI_TASKS[0].output); setToast("Демо: AI-заголовок применён. Проверьте смысл и длину перед публикацией."); }} className="inline-flex items-center gap-1 rounded-[3px] border border-brand/25 bg-brand-soft px-2.5 py-1.5 text-[9px] font-bold text-brand-deep hover:bg-brand/15">
                <SparklesIcon className="h-3 w-3" /> Сгенерировать
              </button>
            </header>
            <div className="grid gap-4 p-4 sm:grid-cols-2">
              <label className="block">
                <span className="flex items-center justify-between text-[10px] font-semibold text-ink-soft">
                  SEO-заголовок <span className={`${seoTitle.length > 60 ? "text-breaking" : "text-muted"}`}>{seoTitle.length} / 60</span>
                </span>
                <input value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} className="mt-1.5 h-9 w-full rounded-[3px] border border-rule bg-paper px-2.5 text-[11px] outline-none focus:border-brand" />
              </label>
              <label className="block">
                <span className="flex items-center justify-between text-[10px] font-semibold text-ink-soft">
                  URL <span className="text-muted">/news/...</span>
                </span>
                <input defaultValue={ARTICLE.slug} className="mt-1.5 h-9 w-full rounded-[3px] border border-rule bg-paper px-2.5 text-[11px] outline-none focus:border-brand" />
              </label>
              <label className="block sm:col-span-2">
                <span className="flex items-center justify-between text-[10px] font-semibold text-ink-soft">
                  Meta description <span className={`${seoDescription.length > 155 ? "text-breaking" : "text-muted"}`}>{seoDescription.length} / 155</span>
                </span>
                <textarea value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} rows={2} className="mt-1.5 w-full resize-none rounded-[3px] border border-rule bg-paper px-2.5 py-2 text-[11px] leading-[1.5] outline-none focus:border-brand" />
              </label>
            </div>
            <div className="grid gap-2 border-t border-rule px-4 py-3 text-[10px] sm:grid-cols-3">
              {[
                ["Canonical", "Настроен автоматически"],
                ["Разметка", "NewsArticle · BreadcrumbList"],
                ["Индексация", "Разрешена"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center gap-1.5">
                  <CheckIcon className="h-3 w-3 shrink-0 text-brand" />
                  <span className="text-muted">{k}:</span> <span className="font-semibold text-ink-soft">{v}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-4">
          <section className="rounded-[4px] border border-rule bg-white">
            <header className="border-b border-rule px-4 py-3">
              <h2 className="text-[12px] font-bold text-ink">Публикация</h2>
            </header>
            <div className="space-y-3 p-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted">Статус</span>
                <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-amber-200 bg-amber-50 px-2 py-1 text-[10px] font-semibold text-amber-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" /> Черновик
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted">Автор</span>
                <span className="text-[10px] font-semibold text-ink">Анна Ковалёва</span>
              </div>
              <label className="block">
                <span className="text-[10px] font-semibold text-ink-soft">Раздел</span>
                <div className="mt-1 flex h-8 items-center justify-between rounded-[3px] border border-rule bg-paper px-2.5 text-[10px] text-ink">
                  Общество <ChevronDownIcon className="h-3 w-3 text-muted" />
                </div>
              </label>
              <label className="block">
                <span className="text-[10px] font-semibold text-ink-soft">Дата и время</span>
                <div className="mt-1 flex h-8 items-center gap-2 rounded-[3px] border border-rule bg-paper px-2.5 text-[10px] text-ink">
                  <CalendarIcon className="h-3 w-3 text-muted" /> 7 декабря, 10:00
                </div>
              </label>
              <div className="flex items-center justify-between border-t border-rule pt-3">
                <span className="text-[10px] text-muted">Главная</span>
                <Toggle on />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted">Срочно</span>
                <Toggle on />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted">Рекомендации</span>
                <Toggle />
              </div>
            </div>
          </section>

          <section className="rounded-[4px] border border-rule bg-white">
            <header className="flex items-center justify-between border-b border-rule px-4 py-3">
              <div>
                <h2 className="text-[12px] font-bold text-ink">Каналы</h2>
                <p className="mt-0.5 text-[9px] text-muted">Автопубликация при выходе</p>
              </div>
              <Link href="/admin/channels" className="text-[9px] font-semibold text-brand-dark hover:underline">Настроить</Link>
            </header>
            <div className="divide-y divide-rule">
              {CHANNELS.map((c) => (
                <div key={c.key} className="flex items-start gap-2 px-4 py-2.5">
                  <button
                    type="button"
                    onClick={() => setChannels((prev) => ({ ...prev, [c.key]: !prev[c.key] }))}
                    className={`mt-0.5 flex h-4 w-7 shrink-0 items-center rounded-full p-0.5 transition ${channels[c.key] ? "bg-brand" : "bg-rule-dark"}`}
                    aria-label={`Переключить ${c.label}`}
                    aria-pressed={channels[c.key]}
                  >
                    <span className={`h-3 w-3 rounded-full bg-white shadow-sm transition ${channels[c.key] ? "translate-x-3" : "translate-x-0"}`} />
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10.5px] font-semibold text-ink">{c.label}</p>
                    <p className={`mt-0.5 truncate text-[9px] ${c.key === "ok" ? "text-breaking" : "text-muted"}`}>{c.note}</p>
                    <p className="mt-0.5 text-[8.5px] text-muted/80">{c.format}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-rule bg-paper/60 px-4 py-2.5 text-[9px] text-muted">
              Выбрано каналов: <span className="font-bold text-ink">{enabledChannels}</span>. Отправка — после публикации на сайте.
            </div>
          </section>

          <section className="rounded-[4px] border border-brand/25 bg-brand-soft">
            <header className="flex items-center gap-2 border-b border-brand/15 px-4 py-3">
              <SparklesIcon className="h-4 w-4 text-brand-dark" />
              <div>
                <h2 className="text-[12px] font-bold text-ink">AI-помощник</h2>
                <p className="text-[9px] text-ink-soft">Черновик подсказки, не публикация</p>
              </div>
            </header>
            <div className="p-4">
              <div className="grid grid-cols-2 gap-2">
                {AI_TASKS.map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => runAi(t.key)}
                    className="rounded-[3px] border border-brand/20 bg-white/70 px-2 py-2 text-left text-[9.5px] font-semibold leading-[1.3] text-brand-deep transition hover:border-brand hover:bg-white"
                  >
                    {t.title}
                  </button>
                ))}
              </div>

              {aiResult ? (
                <div className="mt-3 rounded-[3px] border border-brand/20 bg-white p-3">
                  <p className="text-[9px] font-bold uppercase tracking-[0.08em] text-brand-dark">{aiResult.title}</p>
                  <p className="mt-1.5 whitespace-pre-line text-[11px] leading-[1.5] text-ink-soft">{aiResult.output}</p>
                  <div className="mt-2.5 flex gap-2">
                    <button type="button" onClick={() => setToast("Демо: подсказка применена к полям материала.")} className="rounded-[2px] bg-brand px-2 py-1 text-[9px] font-bold text-white hover:bg-brand-dark">Применить</button>
                    <button type="button" onClick={() => setAiResult(null)} className="rounded-[2px] border border-rule px-2 py-1 text-[9px] font-semibold text-ink-soft hover:border-rule-dark">Скрыть</button>
                  </div>
                </div>
              ) : (
                <p className="mt-3 text-[9.5px] leading-[1.5] text-ink-soft">
                  Выберите задачу — модель предложит вариант. Редактор проверяет факты и применяет вручную.
                </p>
              )}
              <Link href="/admin/ai" className="mt-3 inline-flex items-center gap-1 text-[9px] font-bold text-brand-deep hover:underline">
                Настройки AI <ArrowUpRightIcon className="h-3 w-3" />
              </Link>
            </div>
          </section>
        </aside>
      </div>

      {toast && (
        <div className="fixed bottom-4 right-4 z-50 flex max-w-[380px] items-start gap-3 rounded-[4px] border border-brand/25 bg-ink px-4 py-3 text-white shadow-xl">
          <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
          <p className="text-[11px] leading-[1.5]">{toast}</p>
          <button type="button" onClick={() => setToast(null)} className="ml-1 shrink-0 text-white/45 hover:text-white" aria-label="Закрыть">×</button>
        </div>
      )}
    </>
  );
}

function Toggle({ on = false }: { on?: boolean }) {
  return (
    <span className={`flex h-4 w-7 items-center rounded-full p-0.5 ${on ? "bg-brand" : "bg-rule-dark"}`}>
      <span className={`h-3 w-3 rounded-full bg-white shadow-sm ${on ? "translate-x-3" : "translate-x-0"}`} />
    </span>
  );
}
