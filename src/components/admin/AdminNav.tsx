"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BASE_PATH } from "@/lib/base";

const ITEMS = [
  { href: "/admin", label: "Обзор" },
  { href: "/admin/materials", label: "Материалы" },
  { href: "/admin/editor", label: "Новый материал" },
  { href: "/admin/channels", label: "Каналы" },
  { href: "/admin/ai", label: "AI-редактор" },
  { href: "/admin/settings", label: "Настройки" },
];

export function AdminNav() {
  const raw = usePathname();
  const pathname = BASE_PATH && raw.startsWith(BASE_PATH) ? raw.slice(BASE_PATH.length) : raw;

  return (
    <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible lg:px-3 lg:pb-0">
      {ITEMS.map((item) => {
        const active =
          item.href === "/admin"
            ? pathname === "/admin" || pathname === "/admin/"
            : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`shrink-0 border-b-2 px-3 py-2.5 text-[12px] font-semibold transition lg:border-b-0 lg:border-l-2 lg:px-3 lg:py-2 ${
              active
                ? "border-brand bg-white/10 text-white"
                : "border-transparent text-white/55 hover:bg-white/5 hover:text-white/90"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
