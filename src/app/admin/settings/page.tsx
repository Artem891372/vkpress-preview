import type { Metadata } from "next";
import { PageHeading, Panel } from "@/components/admin/AdminUI";
import { TEAM } from "@/lib/admin-demo";
import { AlertIcon, CheckIcon, ExternalIcon } from "@/components/admin/AdminIcons";

export const metadata: Metadata = { title: "Настройки" };

const ROLES = [
  {
    name: "Администратор",
    note: "Полный доступ",
    permissions: [true, true, true, true, true, true],
  },
  {
    name: "Редактор",
    note: "Контент и публикация",
    permissions: [true, true, true, true, false, false],
  },
  {
    name: "Автор",
    note: "Свои материалы",
    permissions: [true, true, false, false, false, false],
  },
];

const PERMISSIONS = ["Создать материал", "Редактировать", "Публиковать", "Каналы и AI", "Пользователи", "Настройки сайта"];

export default function SettingsPage() {
  return (
    <>
      <PageHeading
        eyebrow="Администрирование"
        title="Настройки редакции"
        description="Внутренние пользователи, роли, безопасность и параметры сайта. Внешних авторов и публичной регистрации нет."
        actions={
          <button type="button" className="h-8 rounded-[3px] bg-brand px-3.5 text-[10px] font-bold text-white hover:bg-brand-dark">
            Сохранить изменения
          </button>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_330px]">
        <div className="space-y-4">
          <Panel title="Роли и доступ" subtitle="Три роли, никакой публичной регистрации">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[660px] text-left">
                <thead>
                  <tr className="border-b border-rule bg-paper/60 text-[9px] uppercase tracking-[0.08em] text-muted">
                    <th className="px-4 py-2 font-semibold">Роль</th>
                    {PERMISSIONS.map((p) => (
                      <th key={p} className="px-2 py-2 text-center font-semibold">{p}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {ROLES.map((r) => (
                    <tr key={r.name} className="hover:bg-paper/50">
                      <td className="px-4 py-3">
                        <p className="text-[10.5px] font-bold text-ink">{r.name}</p>
                        <p className="mt-0.5 text-[8.5px] text-muted">{r.note}</p>
                      </td>
                      {r.permissions.map((p, i) => (
                        <td key={i} className="px-2 py-3 text-center">
                          {p ? (
                            <CheckIcon className="mx-auto h-3.5 w-3.5 text-brand-dark" />
                          ) : (
                            <span className="text-[11px] text-rule-dark">—</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-start gap-2 border-t border-rule bg-paper/40 px-4 py-2.5">
              <AlertIcon className="mt-0.5 h-3 w-3 shrink-0 text-amber-600" />
              <p className="text-[9px] leading-[1.45] text-muted">
                Автор видит только свои черновики. Публикация и отправка в каналы — после проверки редактором. Действия пишутся в журнал.
              </p>
            </div>
          </Panel>

          <Panel title="Команда" subtitle="4 человека · внутренние сотрудники">
            <div className="divide-y divide-rule">
              {TEAM.map((m) => (
                <div key={m.name} className="flex items-center gap-3 px-4 py-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-paper-deep text-[10px] font-bold text-ink-soft">
                    {m.initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[10.5px] font-semibold text-ink">{m.name}</p>
                    <p className="mt-0.5 text-[8.5px] text-muted">{m.role} · {m.scope}</p>
                  </div>
                  <span className="hidden text-[8.5px] text-muted sm:block">{m.status}</span>
                  <button type="button" className="rounded-[3px] border border-rule px-2 py-1 text-[8.5px] font-semibold text-ink-soft hover:border-rule-dark">
                    Изменить
                  </button>
                </div>
              ))}
            </div>
            <div className="border-t border-rule px-4 py-2.5">
              <button type="button" className="text-[9px] font-bold text-brand-dark hover:underline">
                + Пригласить сотрудника
              </button>
            </div>
          </Panel>

          <Panel title="Основные настройки сайта" subtitle="Название, домен и параметры публикации">
            <div className="grid gap-3 p-4 sm:grid-cols-2">
              {[
                ["Название издания", "ВК Пресс"],
                ["Домен", "www.vkpress.ru"],
                ["Язык", "Русский"],
                ["Часовой пояс", "Москва, UTC+3"],
                ["Регион", "Краснодарский край"],
                ["Основная рубрика", "Новости"],
              ].map(([label, value]) => (
                <label key={label} className="block">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.08em] text-muted">{label}</span>
                  <input defaultValue={value} className="mt-1 h-8 w-full rounded-[3px] border border-rule bg-paper px-2.5 text-[10px] text-ink outline-none focus:border-brand" />
                </label>
              ))}
            </div>
            <div className="border-t border-rule px-4 py-3">
              <p className="text-[9px] font-semibold uppercase tracking-[0.08em] text-muted">Автоматически</p>
              <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
                {[
                  ["Публиковать в Telegram", true],
                  ["Обновлять RSS для Дзена", true],
                  ["Дублировать во ВКонтакте", true],
                  ["Отправлять в MAX", false],
                ].map(([l, on]) => (
                  <label key={String(l)} className="flex items-center gap-2 text-[9.5px] text-ink-soft">
                    <input type="checkbox" defaultChecked={Boolean(on)} className="h-3.5 w-3.5 accent-[#559622]" /> {l}
                  </label>
                ))}
              </div>
            </div>
          </Panel>
        </div>

        <aside className="space-y-4">
          <Panel title="Безопасность">
            <div className="divide-y divide-rule">
              {[
                ["Двухфакторный вход", "Для администраторов и редакторов", true],
                ["Журнал действий", "Кто что изменил и когда", true],
                ["Ограничение сессий", "12 часов, выход по кнопке", true],
                ["Внешние пользователи", "Отключены", false],
              ].map(([title, note, on]) => (
                <div key={String(title)} className="flex items-start justify-between gap-3 px-4 py-2.5">
                  <div>
                    <p className="text-[10px] font-semibold text-ink">{title}</p>
                    <p className="mt-0.5 text-[8.5px] text-muted">{note}</p>
                  </div>
                  <span className={`mt-0.5 h-3.5 w-6 shrink-0 rounded-full p-0.5 ${on ? "bg-brand" : "bg-rule-dark"}`}>
                    <span className={`block h-2.5 w-2.5 rounded-full bg-white ${on ? "translate-x-2.5" : ""}`} />
                  </span>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Резервные копии">
            <div className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold text-ink">Ежедневно, 03:00</p>
                  <p className="mt-0.5 text-[8.5px] text-muted">Последняя — сегодня, 03:00</p>
                </div>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-soft">
                  <CheckIcon className="h-3 w-3 text-brand-deep" />
                </span>
              </div>
              <button type="button" className="mt-3 inline-flex h-7 w-full items-center justify-center gap-1.5 rounded-[3px] border border-rule text-[9px] font-semibold text-ink-soft hover:border-rule-dark">
                Скачать копию <ExternalIcon className="h-2.5 w-2.5" />
              </button>
              <p className="mt-2 text-[8px] leading-[1.45] text-muted">В демо копия не создаётся. В рабочей версии — хранение 30 дней и восстановление по запросу.</p>
            </div>
          </Panel>

          <div className="rounded-[4px] border border-rule bg-white p-4">
            <p className="text-[10px] font-bold text-ink">Демо-режим</p>
            <p className="mt-1.5 text-[9.5px] leading-[1.5] text-muted">
              Это статический прототип интерфейса. Данные не сохраняются, письма не отправляются, публикации в каналы не уходят.
            </p>
            <p className="mt-2 text-[8px] text-muted">Версия превью · декабрь 2026</p>
          </div>
        </aside>
      </div>
    </>
  );
}
