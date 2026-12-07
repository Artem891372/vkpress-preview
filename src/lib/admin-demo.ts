import { DEMO_ARTICLES, sectionOf } from "@/lib/demo-data";

export type AdminStatus = "published" | "review" | "scheduled" | "draft" | "archived";

export type AdminMaterial = {
  id: number;
  slug: string;
  title: string;
  section: string;
  author: string;
  status: AdminStatus;
  channels: string[];
  updatedAt: string;
  ai: boolean;
  views: number;
};

const STATUSES: AdminStatus[] = [
  "published",
  "review",
  "scheduled",
  "draft",
  "published",
  "review",
  "published",
  "archived",
];

export const ADMIN_MATERIALS: AdminMaterial[] = DEMO_ARTICLES.slice(0, 8).map((a, i) => ({
  id: a.id,
  slug: a.slug,
  title: a.title,
  section: sectionOf(a).name,
  author: a.author,
  status: STATUSES[i] ?? "published",
  channels: a.channels,
  updatedAt: a.publishedAt,
  ai: i % 3 === 0,
  views: a.views,
}));

export const ATTENTION_ITEMS = [
  {
    id: "a-1",
    type: "review",
    title: "Четыре материала ждут проверки",
    detail: "Самый старый — «Что изменится для жителей...» — в очереди 2 часа 14 минут.",
    action: "Открыть очередь",
    href: "/admin/materials",
    tone: "amber" as const,
  },
  {
    id: "a-2",
    type: "error",
    title: "Ошибка публикации в «Одноклассники»",
    detail: "Публикация «В Краснодаре продлили ограничения на воду» не ушла: истёк токен доступа.",
    action: "Переподключить",
    href: "/admin/channels",
    tone: "red" as const,
  },
  {
    id: "a-3",
    type: "ai",
    title: "AI предлагает 6 улучшений",
    detail: "Заголовки, описания и теги для материалов недели готовы к проверке редактором.",
    action: "Посмотреть",
    href: "/admin/ai",
    tone: "green" as const,
  },
];

export const ACTIVITY = [
  { time: "09:42", author: "Анна Ковалёва", action: "опубликовала", title: "В Краснодаре продлили ограничения на воду", channel: "Сайт" },
  { time: "09:38", author: "Система", action: "отправила в", title: "В Краснодаре продлили ограничения на воду", channel: "Telegram" },
  { time: "09:36", author: "Игорь Лебедев", action: "поставил на проверку", title: "Что изменится для жителей при новой схеме движения", channel: "Сайт" },
  { time: "09:15", author: "Система", action: "обновила", title: "RSS-фид для Дзена", channel: "Дзен" },
  { time: "08:55", author: "Мария Соколова", action: "создала черновик", title: "На Кубани собрали рекордный урожай риса", channel: "Сайт" },
];

export const WEEK_PUBLICATIONS = [
  { day: "Пн", value: 18 },
  { day: "Вт", value: 24 },
  { day: "Ср", value: 21 },
  { day: "Чт", value: 28 },
  { day: "Пт", value: 32 },
  { day: "Сб", value: 14 },
  { day: "Вс", value: 12 },
];

export const TEAM = [
  { name: "Анна Ковалёва", role: "Администратор", initials: "АК", status: "Онлайн", scope: "Полный доступ" },
  { name: "Игорь Лебедев", role: "Редактор", initials: "ИЛ", status: "Онлайн", scope: "Материалы, публикация" },
  { name: "Мария Соколова", role: "Автор", initials: "МС", status: "Был 2 часа назад", scope: "Создание и правка своих" },
  { name: "Дмитрий Орлов", role: "Автор", initials: "ДО", status: "Был вчера", scope: "Создание и правка своих" },
];

export const CHANNEL_LOG = [
  { time: "09:38", channel: "Telegram", title: "В Краснодаре продлили ограничения на воду", status: "Доставлено" },
  { time: "09:37", channel: "Дзен", title: "В Краснодаре продлили ограничения на воду", status: "Доставлено" },
  { time: "09:36", channel: "ВКонтакте", title: "В Краснодаре продлили ограничения на воду", status: "Доставлено" },
  { time: "08:50", channel: "Одноклассники", title: "В Краснодаре продлили ограничения на воду", status: "Ошибка токена" },
];
