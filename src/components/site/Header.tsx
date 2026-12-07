import Link from "next/link";
import { BASE_PATH, asset } from "@/lib/base";
import { SECTIONS } from "@/lib/demo-data";
import {
  CalendarIcon,
  OkIcon,
  SearchIcon,
  TelegramIcon,
  VkIcon,
} from "@/components/site/Icons";

function todayLabel() {
  return new Intl.DateTimeFormat("ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Moscow",
  }).format(new Date());
}

export function SiteHeader() {
  return (
    <header>
      <div className="bg-ink text-white/70">
        <div className="container-page flex h-9 items-center justify-between gap-4 text-[11px]">
          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-2 capitalize sm:inline-flex">
              <CalendarIcon className="h-3.5 w-3.5 text-white/45" />
              {todayLabel()}
            </span>
            <span className="hidden text-white/25 sm:inline">/</span>
            <span className="inline-flex items-center gap-1.5 font-medium text-white/85">
              <span className="live-dot h-1.5 w-1.5 rounded-full bg-brand" />
              LIVE
            </span>
            <span className="text-white/45">Краснодар</span>
          </div>
          <div className="flex items-center gap-3 sm:gap-5">
            <a href="https://t.me/vkpressru" target="_blank" rel="noreferrer" className="transition hover:text-white" aria-label="Telegram">
              <TelegramIcon className="h-3.5 w-3.5" />
            </a>
            <a href="https://vk.com/vkpressru" target="_blank" rel="noreferrer" className="transition hover:text-white" aria-label="ВКонтакте">
              <VkIcon className="h-4 w-4" />
            </a>
            <a href="https://ok.ru/vkpress" target="_blank" rel="noreferrer" className="transition hover:text-white" aria-label="Одноклассники">
              <OkIcon className="h-4 w-4" />
            </a>
            <Link href="/admin" className="ml-1 border-l border-white/15 pl-4 font-medium text-white/85 transition hover:text-white">
              Редакция
            </Link>
          </div>
        </div>
      </div>

      <div className="border-b border-rule bg-paper">
        <div className="container-page flex h-[68px] items-center justify-between gap-5 sm:h-[82px]">
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="ВК Пресс — на главную">
            <img src={asset("/logo.png")} alt="ВК Пресс" width={122} height={42} className="h-9 w-auto sm:h-[42px]" />
            <span className="hidden max-w-[190px] border-l border-rule pl-3 text-[11px] leading-[1.35] text-muted xl:block">
              Новости Краснодара
              <br />и Краснодарского края
            </span>
          </Link>

          <div className="flex items-center gap-2.5">
            <form action={`${BASE_PATH}/search/`} method="get" className="relative hidden w-[270px] sm:block lg:w-[330px]" role="search">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                name="q"
                placeholder="Поиск по новостям"
                aria-label="Поиск по новостям"
                className="h-10 w-full rounded-[3px] border border-rule bg-white pl-9 pr-3 text-[13px] text-ink outline-none transition placeholder:text-muted/75 focus:border-brand focus:ring-2 focus:ring-brand/10"
              />
            </form>

            <a
              href="https://t.me/vkpressru"
              target="_blank"
              rel="noreferrer"
              className="hidden h-10 items-center gap-2 rounded-[3px] bg-brand px-4 text-[12px] font-bold text-white transition hover:bg-brand-dark sm:inline-flex"
            >
              <TelegramIcon className="h-4 w-4" />
              Подписаться
            </a>

            <Link
              href="/search/"
              className="flex h-10 w-10 items-center justify-center rounded-[3px] border border-rule text-ink sm:hidden"
              aria-label="Поиск"
            >
              <SearchIcon className="h-4.5 w-4.5" />
            </Link>
          </div>
        </div>
      </div>

      <nav aria-label="Разделы" className="sticky top-0 z-40 border-b border-rule bg-paper/95 backdrop-blur">
        <div className="nav-scroller container-page flex h-[46px] items-center gap-0.5 overflow-x-auto">
          <Link
            href="/"
            className="shrink-0 border-b-2 border-brand px-3 py-3 text-[12px] font-bold uppercase tracking-[0.055em] text-brand-dark"
          >
            Главное
          </Link>
          {SECTIONS.map((section) => (
            <Link
              key={section.slug}
              href={`/section/${section.slug}`}
              className="shrink-0 border-b-2 border-transparent px-3 py-3 text-[12px] font-semibold uppercase tracking-[0.055em] text-ink-soft transition hover:border-brand/40 hover:text-brand-dark"
            >
              {section.shortName}
            </Link>
          ))}
          <Link
            href="/section/zhizn"
            className="ml-auto hidden shrink-0 items-center gap-1.5 border-b-2 border-transparent px-3 py-3 text-[12px] font-semibold uppercase tracking-[0.055em] text-ink-soft transition hover:text-brand-dark lg:inline-flex"
          >
            Афиша
          </Link>
        </div>
      </nav>
    </header>
  );
}
