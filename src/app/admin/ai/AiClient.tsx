"use client";

import { useState } from "react";
import Link from "next/link";
import { AI_TASKS } from "@/lib/demo-data";
import { ADMIN_MATERIALS } from "@/lib/admin-demo";
import { Panel } from "@/components/admin/AdminUI";
import {
  ArrowUpRightIcon,
  CheckIcon,
  ChevronDownIcon,
  ClockIcon,
  SparklesIcon,
} from "@/components/admin/AdminIcons";

const PROMPTS = [
  {
    key: "seo",
    title: "SEO-заголовок",
    target: "Сайт",
    prompt:
      "Ты — редактор регионального новостного сайта. На основе текста материала предложи SEO-заголовок до 60 символов и description до 155 символов. Сохрани факты, не добавляй оценок и эмодзи. Верни JSON: { title, description }.",
  },
  {
    key: "telegram",
    title: "Адаптация под Telegram",
    target: "Telegram",
    prompt:
      "Сократи материал до 450 символов. Первая строка — короткий факт с эмодзи-маркером. Вторая — контекст. В конце — ссылка с UTM. Не искажай цифры и имена. Верни только текст поста.",
  },
  {
    key: "summary",
    title: "Выжимка из материала",
    target: "Сайт / лента",
    prompt:
      "Собери 3 главных факта из текста. Каждый факт — одно короткое предложение. Не добавляй то, чего нет в исходнике. Верни массив строк.",
  },
  {
    key: "tags",
    title: "Теги и сущности",
    target: "Сайт",
    prompt:
      "Определи рубрику, географические сущности, организации и 3–5 тегов. Верни JSON: { section, places, organizations, tags }. Не придумывай сущности, которых нет в тексте.",
  },
];

const QUEUE = [
  { article: ADMIN_MATERIALS[0].title, task: "Адаптация под Telegram", status: "Готово", time: "09:38", model: "demo" },
  { article: ADMIN_MATERIALS[0].title, task: "SEO-заголовок", status: "Готово", time: "09:37", model: "demo" },
  { article: ADMIN_MATERIALS[1].title, task: "Теги и сущности", status: "Ждёт проверки", time: "09:36", model: "demo" },
  { article: ADMIN_MATERIALS[2].title, task: "Выжимка", status: "Готово", time: "09:15", model: "demo" },
  { article: ADMIN_MATERIALS[3].title, task: "Адаптация под Дзен", status: "Ошибка", time: "08:55", model: "demo" },
];

export function AiClient() {
  const [selected, setSelected] = useState(PROMPTS[0]);
  const [guard, setGuard] = useState(true);
  const [autoApply, setAutoApply] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  return (
    <>
      <div className="mb-4 flex flex-col gap-3 rounded-[4px] border border-brand/25 bg-brand-soft px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] bg-brand text-white">
            <SparklesIcon className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[12px] font-bold text-ink">Подключение не требуется</p>
            <p className="mt-0.5 max-w-[700px] text-[10.5px] leading-[1.5] text-ink-soft">
              Сейчас работает демо-провайдер: интерфейс, задачи и журнал готовы. В рабочей версии сюда подключается OpenAI, YandexGPT, GigaChat или локальная модель — без переделки редакции.
            </p>
          </div>
        </div>
        <button type="button" onClick={() => setToast("Демо: проверка подключения не выполняется. В рабочей версии — реальный запрос к выбранному провайдеру.")} className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[3px] border border-brand/30 bg-white px-3 text-[10px] font-bold text-brand-deep hover:border-brand">
          Проверить подключение
        </button>
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_330px]">
        <div className="space-y-4">
          <Panel title="Задачи для модели" subtitle="Что AI делает с материалами" action={<span className="rounded-full bg-brand-soft px-2 py-0.5 text-[9px] font-bold text-brand-deep">4 активны</span>}>
            <div className="divide-y divide-rule">
              {AI_TASKS.map((t) => (
                <div key={t.key} className="flex items-start gap-3 px-4 py-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[3px] bg-brand-soft text-brand-deep">
                    <SparklesIcon className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11.5px] font-bold text-ink">{t.title}</p>
                    <p className="mt-0.5 text-[10px] leading-[1.45] text-muted">{t.description}</p>
                  </div>
                  <button type="button" onClick={() => setToast(`Демо: задача «${t.title}» запущена для материала «${ADMIN_MATERIALS[0].title}».`)} className="shrink-0 rounded-[3px] border border-rule bg-white px-2.5 py-1.5 text-[9px] font-semibold text-ink-soft hover:border-brand hover:text-brand-dark">
                    Запустить
                  </button>
                  <span className="mt-1 flex h-4 w-7 shrink-0 items-center rounded-full bg-brand p-0.5" aria-label="Задача включена">
                    <span className="h-3 w-3 translate-x-3 rounded-full bg-white" />
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-rule bg-paper/60 px-4 py-2.5 text-[9px] text-muted">
              Все задачи выполняются в режиме черновика. Применить результат может только редактор.
            </div>
          </Panel>

          <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <Panel title="Шаблоны промптов" subtitle="Редактируются без разработчика">
              <div className="divide-y divide-rule">
                {PROMPTS.map((p) => (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => setSelected(p)}
                    className={`flex w-full items-center gap-3 px-4 py-2.5 text-left transition ${selected.key === p.key ? "bg-brand-soft/60" : "hover:bg-paper/70"}`}
                  >
                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${selected.key === p.key ? "bg-brand" : "bg-rule-dark"}`} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[10.5px] font-semibold text-ink">{p.title}</span>
                      <span className="mt-0.5 block text-[8.5px] text-muted">Цель: {p.target}</span>
                    </span>
                    <ChevronDownIcon className="h-3 w-3 shrink-0 -rotate-90 text-muted" />
                  </button>
                ))}
              </div>
            </Panel>

            <Panel title="Промпт" subtitle={selected.title} action={<button type="button" onClick={() => setToast("Демо: промпт сохранён. В рабочей версии — версии и история изменений.")} className="text-[9px] font-bold text-brand-dark hover:underline">Сохранить</button>}>
              <div className="p-4">
                <pre className="max-h-[180px] overflow-auto whitespace-pre-wrap rounded-[3px] border border-rule bg-paper p-3 font-sans text-[10px] leading-[1.55] text-ink-soft">
                  {selected.prompt}
                </pre>
                <div className="mt-2 flex items-center justify-between text-[8.5px] text-muted">
                  <span>Токенов: ~{Math.round(selected.prompt.length / 3)}</span>
                  <span>Формат: текст / JSON</span>
                </div>
              </div>
            </Panel>
          </div>

          <Panel title="Очередь и результаты" subtitle="Последние запуски демо-провайдера" action={<span className="text-[9px] text-muted">5 записей</span>}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left">
                <thead>
                  <tr className="border-b border-rule bg-paper/60 text-[9px] uppercase tracking-[0.08em] text-muted">
                    <th className="px-4 py-2 font-semibold">Материал</th>
                    <th className="px-3 py-2 font-semibold">Задача</th>
                    <th className="px-3 py-2 font-semibold">Статус</th>
                    <th className="px-3 py-2 font-semibold">Время</th>
                    <th className="px-3 py-2 font-semibold">Модель</th>
                    <th className="px-4 py-2" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {QUEUE.map((q, i) => (
                    <tr key={i} className="group hover:bg-paper/60">
                      <td className="max-w-[280px] truncate px-4 py-2.5 text-[10px] font-semibold text-ink">{q.article}</td>
                      <td className="px-3 py-2.5 text-[10px] text-ink-soft">{q.task}</td>
                      <td className="px-3 py-2.5">
                        <span className={`inline-flex items-center gap-1 text-[9px] font-semibold ${
                          q.status === "Готово" ? "text-emerald-700" : q.status === "Ошибка" ? "text-breaking" : "text-amber-700"
                        }`}>
                          <span className={`h-1 w-1 rounded-full ${q.status === "Готово" ? "bg-emerald-500" : q.status === "Ошибка" ? "bg-breaking" : "bg-amber-500"}`} />
                          {q.status}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-[9px] tabular-nums text-muted">{q.time}</td>
                      <td className="px-3 py-2.5 text-[9px] text-muted">{q.model}</td>
                      <td className="px-4 py-2.5">
                        <button type="button" onClick={() => setToast("Демо: открыт результат задачи. В рабочей версии — сравнение с исходником и применение в редактор.")} className="inline-flex items-center gap-1 text-[9px] font-semibold text-brand-dark opacity-0 transition group-hover:opacity-100">
                          Открыть <ArrowUpRightIcon className="h-2.5 w-2.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>

        <aside className="space-y-4">
          <Panel title="Провайдер" subtitle="Можно сменить без переделки">
            <div className="space-y-3 p-4">
              <label className="block">
                <span className="text-[9px] font-semibold uppercase tracking-[0.08em] text-muted">Провайдер</span>
                <div className="mt-1 flex h-8 items-center justify-between rounded-[3px] border border-rule bg-paper px-2.5 text-[10px] text-ink">
                  Демо-провайдер <ChevronDownIcon className="h-3 w-3 text-muted" />
                </div>
              </label>
              <label className="block">
                <span className="text-[9px] font-semibold uppercase tracking-[0.08em] text-muted">Модель</span>
                <div className="mt-1 flex h-8 items-center justify-between rounded-[3px] border border-rule bg-paper px-2.5 text-[10px] text-ink">
                  demo-editorial-1 <ChevronDownIcon className="h-3 w-3 text-muted" />
                </div>
              </label>
              <label className="block">
                <span className="flex items-center justify-between text-[9px] font-semibold uppercase tracking-[0.08em] text-muted">
                  Температура <span className="text-ink-soft">0.3</span>
                </span>
                <input type="range" min="0" max="100" defaultValue="30" className="mt-2 w-full accent-[#559622]" />
                <span className="mt-1 flex justify-between text-[8px] text-muted"><span>точнее</span><span>креативнее</span></span>
              </label>
              <label className="block">
                <span className="text-[9px] font-semibold uppercase tracking-[0.08em] text-muted">API-ключ</span>
                <input type="password" placeholder="не требуется в демо" className="mt-1 h-8 w-full rounded-[3px] border border-rule bg-paper px-2.5 text-[10px] outline-none placeholder:text-muted/60 focus:border-brand" />
              </label>
              <button type="button" onClick={() => setToast("Демо: настройки сохранены локально. В рабочей версии ключ хранится в секретах, а не в браузере.")} className="h-8 w-full rounded-[3px] bg-brand text-[10px] font-bold text-white hover:bg-brand-dark">
                Сохранить настройки
              </button>
              <p className="text-[8px] leading-[1.45] text-muted">В рабочей версии ключи хранятся в серверных секретах. Браузер их не получает.</p>
            </div>
          </Panel>

          <Panel title="Правила безопасности">
            <div className="divide-y divide-rule">
              <label className="flex cursor-pointer items-start justify-between gap-3 px-4 py-2.5">
                <span>
                  <span className="block text-[10px] font-semibold text-ink">Проверка фактов</span>
                  <span className="mt-0.5 block text-[8.5px] leading-[1.4] text-muted">Предупреждать о цифрах и именах, которых нет в исходнике</span>
                </span>
                <input type="checkbox" checked={guard} onChange={(e) => setGuard(e.target.checked)} className="mt-0.5 h-3.5 w-3.5 accent-[#559622]" />
              </label>
              <label className="flex cursor-pointer items-start justify-between gap-3 px-4 py-2.5">
                <span>
                  <span className="block text-[10px] font-semibold text-ink">Автоприменение</span>
                  <span className="mt-0.5 block text-[8.5px] leading-[1.4] text-muted">Подставлять результат без подтверждения редактора</span>
                </span>
                <input type="checkbox" checked={autoApply} onChange={(e) => setAutoApply(e.target.checked)} className="mt-0.5 h-3.5 w-3.5 accent-[#559622]" />
              </label>
              <div className="flex items-start gap-2 bg-brand-soft/60 px-4 py-2.5">
                <CheckIcon className="mt-0.5 h-3 w-3 shrink-0 text-brand-deep" />
                <p className="text-[8.5px] leading-[1.45] text-brand-deep">
                  {autoApply ? "Автоприменение включено — только для задач без публикации." : "Публикация всегда требует действия человека."}
                </p>
              </div>
            </div>
          </Panel>

          <Panel title="Расход в демо" subtitle="Реальные запросы не выполняются">
            <div className="grid grid-cols-2 gap-3 p-4">
              <div>
                <p className="text-[20px] font-extrabold leading-none text-ink">0 ₽</p>
                <p className="mt-1 text-[8px] text-muted">стоимость запросов</p>
              </div>
              <div>
                <p className="text-[20px] font-extrabold leading-none text-ink">0</p>
                <p className="mt-1 text-[8px] text-muted">токенов потрачено</p>
              </div>
            </div>
            <div className="border-t border-rule px-4 py-2.5 text-[8.5px] leading-[1.45] text-muted">
              В рабочей версии — лимиты на редакцию, стоимость по моделям и журнал запросов.
            </div>
          </Panel>

          <div className="rounded-[4px] border border-rule bg-white p-4">
            <div className="flex items-center gap-2">
              <ClockIcon className="h-3.5 w-3.5 text-brand-dark" />
              <p className="text-[10px] font-bold text-ink">Что дальше</p>
            </div>
            <p className="mt-1.5 text-[9.5px] leading-[1.5] text-muted">
              На этапе запуска подключаем одного провайдера и три задачи: SEO, Telegram, теги. Остальное — после обкатки.
            </p>
            <Link href="/admin/settings" className="mt-2 inline-flex items-center gap-1 text-[9px] font-bold text-brand-dark hover:underline">
              Роли и доступ <ArrowUpRightIcon className="h-2.5 w-2.5" />
            </Link>
          </div>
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
