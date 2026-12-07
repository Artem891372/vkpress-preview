import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-paper px-4">
      <div className="w-full max-w-[460px] text-center">
        <Link href="/" className="inline-flex items-baseline gap-2">
          <span className="text-[22px] font-extrabold tracking-[-0.05em] text-ink">ВК</span>
          <span className="text-[22px] font-extrabold tracking-[-0.05em] text-brand-dark">ПРЕСС</span>
        </Link>
        <p className="mt-8 text-[72px] font-extrabold leading-none tracking-[-0.08em] text-rule-dark">404</p>
        <h1 className="mt-2 font-editorial text-[26px] font-bold text-ink">Страница не найдена</h1>
        <p className="mt-2 text-[13px] leading-[1.6] text-muted">
          Возможно, материал переехал или ссылка устарела. Свежие новости — на главной.
        </p>
        <Link href="/" className="mt-5 inline-flex h-9 items-center justify-center rounded-[3px] bg-brand px-5 text-[11px] font-bold text-white hover:bg-brand-dark">
          На главную
        </Link>
        <p className="mt-8 text-[9px] uppercase tracking-[0.12em] text-muted">Демонстрационный прототип · ВК Пресс</p>
      </div>
    </main>
  );
}
