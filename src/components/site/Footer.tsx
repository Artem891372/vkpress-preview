import Link from "next/link";
import { SECTIONS } from "@/lib/demo-data";
import { OkIcon, TelegramIcon, VkIcon } from "@/components/site/Icons";

export function SiteFooter() {
  return (
    <footer className="mt-14 bg-ink text-white/70">
      <div className="container-page grid gap-9 py-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.35fr] lg:gap-12 lg:py-12">
        <div>
          <Link href="/" className="inline-flex items-baseline gap-1.5">
            <span className="font-serif text-[27px] font-bold tracking-[-0.02em] text-white">ВК</span>
            <span className="rounded-[2px] bg-brand px-1.5 py-0.5 text-[13px] font-extrabold tracking-[0.08em] text-white">ПРЕСС</span>
          </Link>
          <p className="mt-3 max-w-[290px] text-[13px] leading-[1.6] text-white/55">
            Информационное агентство о жизни Краснодара и Краснодарского края. События, люди, решения и контекст.
          </p>
          <div className="mt-5 flex items-center gap-2">
            <a href="https://t.me/vkpressru" target="_blank" rel="noreferrer" className="flex h-8 w-8 items-center justify-center rounded-[3px] bg-white/8 transition hover:bg-brand" aria-label="Telegram">
              <TelegramIcon className="h-4 w-4" />
            </a>
            <a href="https://vk.com/vkpressru" target="_blank" rel="noreferrer" className="flex h-8 w-8 items-center justify-center rounded-[3px] bg-white/8 transition hover:bg-brand" aria-label="ВКонтакте">
              <VkIcon className="h-4 w-4" />
            </a>
            <a href="https://ok.ru/vkpress" target="_blank" rel="noreferrer" className="flex h-8 w-8 items-center justify-center rounded-[3px] bg-white/8 transition hover:bg-brand" aria-label="Одноклассники">
              <OkIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="eyebrow text-white/40">Разделы</h3>
          <ul className="mt-3 grid grid-cols-2 gap-x-5 gap-y-2.5 text-[13px] sm:grid-cols-1">
            {SECTIONS.map((s) => (
              <li key={s.slug}>
                <Link href={`/section/${s.slug}`} className="transition hover:text-white">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow text-white/40">Издание</h3>
          <ul className="mt-3 space-y-2.5 text-[13px]">
            <li><Link href="/section/obschestvo" className="transition hover:text-white">О редакции</Link></li>
            <li><Link href="/section/obschestvo" className="transition hover:text-white">Реклама на сайте</Link></li>
            <li><Link href="/section/obschestvo" className="transition hover:text-white">Контакты</Link></li>
            <li><Link href="/section/obschestvo" className="transition hover:text-white">Политика конфиденциальности</Link></li>
            <li><Link href="/admin" className="transition hover:text-white">Вход для сотрудников</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="eyebrow text-white/40">Главное — в письме</h3>
          <p className="mt-3 text-[13px] leading-[1.55] text-white/55">
            Короткая сводка главных новостей края по утрам. Без шума и лишних слов.
          </p>
          <form className="mt-4 flex" action="#" method="post">
            <label htmlFor="footer-email" className="sr-only">E-mail</label>
            <input
              id="footer-email"
              type="email"
              placeholder="your@email.ru"
              className="h-10 min-w-0 flex-1 rounded-l-[3px] border border-white/12 bg-white/7 px-3 text-[13px] text-white outline-none placeholder:text-white/35 focus:border-brand"
            />
            <button type="button" className="h-10 rounded-r-[3px] bg-brand px-4 text-[12px] font-bold text-white transition hover:bg-brand-dark">
              Подписаться
            </button>
          </form>
          <p className="mt-2 text-[10px] leading-[1.4] text-white/30">
            Нажимая кнопку, вы соглашаетесь с политикой обработки данных.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-4 text-[11px] text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ИА «ВК Пресс». Все права защищены.</p>
          <p className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand" />
            Демонстрационный прототип нового сайта
          </p>
        </div>
      </div>
    </footer>
  );
}
