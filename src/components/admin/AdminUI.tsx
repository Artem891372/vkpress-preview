import type { ReactNode } from "react";
import type { AdminStatus } from "@/lib/admin-demo";

export function PageHeading({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-brand-dark">{eyebrow}</p>}
        <h1 className="mt-1 text-[25px] font-extrabold tracking-[-0.03em] text-ink sm:text-[30px]">{title}</h1>
        {description && <p className="mt-1 max-w-[700px] text-[12px] leading-[1.55] text-muted">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

const STATUS_MAP: Record<AdminStatus, { label: string; className: string; dot: string }> = {
  published: { label: "Опубликован", className: "border-emerald-200 bg-emerald-50 text-emerald-800", dot: "bg-emerald-500" },
  review: { label: "На проверке", className: "border-amber-200 bg-amber-50 text-amber-800", dot: "bg-amber-500" },
  scheduled: { label: "Запланирован", className: "border-sky-200 bg-sky-50 text-sky-800", dot: "bg-sky-500" },
  draft: { label: "Черновик", className: "border-stone-200 bg-stone-50 text-stone-600", dot: "bg-stone-400" },
  archived: { label: "В архиве", className: "border-stone-200 bg-stone-100 text-stone-500", dot: "bg-stone-400" },
};

export function StatusBadge({ status }: { status: AdminStatus }) {
  const s = STATUS_MAP[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-[3px] border px-2 py-1 text-[10px] font-semibold ${s.className}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}

const CHANNELS: Record<string, string> = {
  telegram: "Telegram",
  dzen: "Дзен",
  vk: "ВК",
  ok: "ОК",
  max: "MAX",
};

export function ChannelChip({ channel }: { channel: string }) {
  return (
    <span className="rounded-[2px] border border-rule bg-paper px-1.5 py-0.5 text-[9px] font-semibold text-ink-soft">
      {CHANNELS[channel] ?? channel}
    </span>
  );
}

export function StatCard({
  label,
  value,
  delta,
  tone = "default",
}: {
  label: string;
  value: string;
  delta: string;
  tone?: "default" | "danger" | "brand";
}) {
  return (
    <div className={`rounded-[4px] border bg-white p-4 ${tone === "danger" ? "border-breaking/25" : "border-rule"}`}>
      <div className="flex items-start justify-between gap-2">
        <p className="text-[10px] font-semibold uppercase leading-[1.35] tracking-[0.08em] text-muted">{label}</p>
        <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${tone === "danger" ? "bg-breaking" : tone === "brand" ? "bg-brand" : "bg-rule-dark"}`} />
      </div>
      <p className={`mt-3 text-[28px] font-extrabold leading-none tracking-[-0.04em] ${tone === "danger" ? "text-breaking" : "text-ink"}`}>
        {value}
      </p>
      <p className={`mt-1.5 text-[10px] ${tone === "danger" ? "text-breaking/80" : "text-muted"}`}>{delta}</p>
    </div>
  );
}

export function Panel({
  title,
  subtitle,
  action,
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-[4px] border border-rule bg-white ${className}`}>
      <header className="flex items-start justify-between gap-3 border-b border-rule px-4 py-3">
        <div>
          <h2 className="text-[13px] font-bold text-ink">{title}</h2>
          {subtitle && <p className="mt-0.5 text-[10px] text-muted">{subtitle}</p>}
        </div>
        {action}
      </header>
      {children}
    </section>
  );
}
