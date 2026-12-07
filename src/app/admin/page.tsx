import Link from "next/link";
import {
  ADMIN_STATS,
  CHANNEL_STATES,
} from "@/lib/demo-data";
import {
  ADMIN_MATERIALS,
  ATTENTION_ITEMS,
  ACTIVITY,
  WEEK_PUBLICATIONS,
} from "@/lib/admin-demo";
import { formatDateTime } from "@/lib/content";
import { PageHeading, StatCard, Panel, StatusBadge, ChannelChip } from "@/components/admin/AdminUI";
import {
  ArrowUpRightIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  ExternalIcon,
  PlusIcon,
  SparklesIcon,
} from "@/components/admin/AdminIcons";

const toneMap = {
  amber: {
    box: "border-amber-200 bg-amber-50/70",
    icon: "bg-amber-100 text-amber-800",
    action: "text-amber-900",
  },
  red: {
    box: "border-breaking/20 bg-breaking-soft",
    icon: "bg-breaking/10 text-breaking",
    action: "text-breaking",
  },
  green: {
    box: "border-brand/20 bg-brand-soft",
    icon: "bg-brand/10 text-brand-deep",
    action: "text-brand-deep",
  },
};

export default function AdminDashboardPage() {
  const max = Math.max(...WEEK_PUBLICATIONS.map((d) => d.value));
  const total = WEEK_PUBLICATIONS.reduce((sum, d) => sum + d.value, 0);
  const latest = ADMIN_MATERIALS.slice(0, 5);

  return (
    <>
      <PageHeading
        eyebrow="Понедельник, 7 декабря"
        title="Обзор редакции"
        description="Что происходит на сайте и в каналах прямо сейчас. Демонстрационные данные для оценки интерфейса."
        actions={
          <>
            <Link href="/" className="inline-flex h-8 items-center gap-1.5 rounded-[3px] border border-rule bg-white px-3 text-[11px] font-semibold text-ink-soft transition hover:border-rule-dark">
              Открыть сайт <ExternalIcon className="h-3.5 w-3.5" />
            </Link>
            <Link href="/admin/editor" className="inline-flex h-8 items-center gap-1.5 rounded-[3px] bg-brand px-3 text-[11px] font-bold text-white transition hover:bg-brand-dark">
              <PlusIcon className="h-3.5 w-3.5" /> Новый материал
            </Link>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {ADMIN_STATS.map((s, i) => (
          <StatCard key={s.label} {...s} tone={i === 3 ? "danger" : i === 0 ? "brand" : "default"} />
        ))}
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(290px,0.9fr)]">
        <div className="space-y-4">
          <Panel
            title="Требуют внимания"
            subtitle="3 задачи на сегодня"
            action={<span className="rounded-full bg-breaking/10 px-2 py-0.5 text-[9px] font-bold text-breaking">3</span>}
          >
            <div className="divide-y divide-rule">
              {ATTENTION_ITEMS.map((item) => {
                const t = toneMap[item.tone];
                return (
                  <div key={item.id} className={`flex items-start gap-3 border-l-2 px-4 py-3 ${t.box}`}>
                    <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-[3px] ${t.icon}`}>
                      {item.type === "error" ? <span className="text-[12px] font-extrabold">!</span> : item.type === "ai" ? <SparklesIcon className="h-3.5 w-3.5" /> : <ClockIcon className="h-3.5 w-3.5" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12px] font-bold text-ink">{item.title}</p>
                      <p className="mt-0.5 text-[10.5px] leading-[1.45] text-ink-soft/80">{item.detail}</p>
                    </div>
                    <Link href={item.href} className={`inline-flex shrink-0 items-center gap-1 text-[10px] font-bold ${t.action} hover:underline`}>
                      {item.action} <ArrowUpRightIcon className="h-3 w-3" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </Panel>

          <div className="grid gap-4 md:grid-cols-[1.05fr_0.95fr]">
            <Panel title="Публикации за неделю" subtitle={`${total} материалов · 7 дней`}>
              <div className="px-4 pb-4 pt-3">
                <div className="flex h-[112px] items-end gap-2">
                  {WEEK_PUBLICATIONS.map((d) => (
                    <div key={d.day} className="group flex flex-1 flex-col items-center justify-end gap-1.5">
                      <span className="text-[9px] font-bold text-muted opacity-0 transition group-hover:opacity-100">{d.value}</span>
                      <div
                        className="w-full rounded-t-[2px] bg-brand/25 transition group-hover:bg-brand"
                        style={{ height: `${Math.max(14, (d.value / max) * 88)}px` }}
                        title={`${d.day}: ${d.value}`}
                      />
                      <span className="text-[9px] font-semibold text-muted">{d.day}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-rule pt-2.5 text-[9px] text-muted">
                  <span>Среднее: 21 материал в день</span>
                  <span className="font-semibold text-brand-dark">+12% к прошлой неделе</span>
                </div>
              </div>
            </Panel>

            <Panel
              title="Каналы"
              subtitle="Статус доставки"
              action={<Link href="/admin/channels" className="text-[10px] font-semibold text-brand-dark hover:underline">Настроить</Link>}
            >
              <div className="divide-y divide-rule">
                {CHANNEL_STATES.slice(0, 4).map((c) => (
                  <div key={c.key} className="flex items-center gap-2.5 px-4 py-2.5">
                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${c.status === "ok" ? "bg-emerald-500" : c.status === "warning" ? "bg-amber-500" : "bg-rule-dark"}`} />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold text-ink">{c.name}</p>
                      <p className="truncate text-[9px] text-muted">{c.detail}</p>
                    </div>
                    <span className={`text-[9px] font-semibold ${c.status === "ok" ? "text-emerald-700" : c.status === "warning" ? "text-amber-700" : "text-muted"}`}>
                      {c.label}
                    </span>
                  </div>
                ))}
              </div>
            </Panel>
          </div>

          <Panel
            title="Последние материалы"
            subtitle="Обновления в редакции"
            action={<Link href="/admin/materials" className="text-[10px] font-semibold text-brand-dark hover:underline">Все материалы</Link>}
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-left">
                <thead>
                  <tr className="border-b border-rule bg-paper/60 text-[9px] uppercase tracking-[0.08em] text-muted">
                    <th className="px-4 py-2 font-semibold">Материал</th>
                    <th className="px-3 py-2 font-semibold">Статус</th>
                    <th className="px-3 py-2 font-semibold">Каналы</th>
                    <th className="px-3 py-2 font-semibold">Обновлён</th>
                    <th className="px-4 py-2" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {latest.map((m) => (
                    <tr key={m.id} className="group hover:bg-paper/60">
                      <td className="max-w-[340px] px-4 py-2.5">
                        <Link href="/admin/editor" className="block truncate text-[11px] font-semibold text-ink group-hover:text-brand-dark">
                          {m.title}
                        </Link>
                        <p className="mt-0.5 text-[9px] text-muted">{m.section} · {m.author}</p>
                      </td>
                      <td className="px-3 py-2.5"><StatusBadge status={m.status} /></td>
                      <td className="px-3 py-2.5">
                        <div className="flex flex-wrap gap-1">
                          {m.channels.slice(0, 3).map((c) => <ChannelChip key={c} channel={c} />)}
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-3 py-2.5 text-[10px] text-muted">{formatDateTime(m.updatedAt)}</td>
                      <td className="px-4 py-2.5">
                        <Link href="/admin/editor" className="text-[10px] font-semibold text-brand-dark opacity-0 transition group-hover:opacity-100">Открыть</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>

        <div className="space-y-4">
          <Panel title="Быстрые действия">
            <div className="grid grid-cols-2 gap-2 p-3">
              {[
                { label: "Новый материал", href: "/admin/editor", icon: <PlusIcon className="h-4 w-4" /> },
                { label: "Запланировать", href: "/admin/materials", icon: <CalendarIcon className="h-4 w-4" /> },
                { label: "Проверить AI", href: "/admin/ai", icon: <SparklesIcon className="h-4 w-4" /> },
                { label: "Каналы", href: "/admin/channels", icon: <CheckIcon className="h-4 w-4" /> },
              ].map((a) => (
                <Link key={a.label} href={a.href} className="flex flex-col gap-2 rounded-[3px] border border-rule bg-paper/50 p-3 text-[10px] font-semibold text-ink-soft transition hover:border-brand hover:text-brand-dark">
                  <span className="text-brand-dark">{a.icon}</span>
                  {a.label}
                </Link>
              ))}
            </div>
          </Panel>

          <Panel title="Активность" subtitle="Последние действия">
            <div className="divide-y divide-rule">
              {ACTIVITY.map((a, i) => (
                <div key={i} className="flex gap-2.5 px-4 py-2.5">
                  <span className="w-8 shrink-0 pt-0.5 text-[9px] tabular-nums text-muted">{a.time}</span>
                  <div className="min-w-0">
                    <p className="text-[10px] leading-[1.45] text-ink-soft">
                      <span className="font-semibold text-ink">{a.author}</span> {a.action}{" "}
                      <span className="font-medium text-ink">{a.title}</span>
                    </p>
                    <p className="mt-0.5 text-[8px] uppercase tracking-[0.08em] text-muted">{a.channel}</p>
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <div className="rounded-[4px] border border-brand/20 bg-brand-soft p-4">
            <div className="flex items-center gap-2">
              <SparklesIcon className="h-4 w-4 text-brand-dark" />
              <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-brand-deep">AI-редактор</span>
            </div>
            <p className="mt-2 text-[13px] font-bold leading-[1.35] text-ink">6 подсказок к материалам недели</p>
            <p className="mt-1 text-[10.5px] leading-[1.5] text-ink-soft">
              Модель предлагает заголовки, описания и теги. Публикация — только после подтверждения редактора.
            </p>
            <Link href="/admin/ai" className="mt-3 inline-flex items-center gap-1 text-[10px] font-bold text-brand-deep hover:underline">
              Открыть AI-редактор <ArrowUpRightIcon className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
