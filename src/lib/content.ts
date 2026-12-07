// Работа с текстом новости: лёгкая разметка → HTML / plain / Telegram HTML

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const safeUrl = (u: string) => /^(https?:\/\/|\/|mailto:)/i.test(u.trim());

/** Инлайн-разметка → HTML (текст экранируется до разметки, поэтому безопасно) */
export function inlineToHtml(text: string): string {
  let out = escapeHtml(text);
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label: string, url: string) =>
    safeUrl(url) ? `<a href="${url}" rel="noopener">${label}</a>` : label,
  );
  out = out.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  out = out.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<i>$2</i>");
  return out;
}

export function stripInline(text: string): string {
  return text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1");
}

export type Block =
  | { t: "p"; text: string }
  | { t: "h"; text: string }
  | { t: "quote"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "img"; src: string; alt: string };

export function parseBody(body: string): Block[] {
  const blocks: Block[] = [];
  const chunks = body.replace(/\r\n/g, "\n").split(/\n{2,}/);
  for (const raw of chunks) {
    const chunk = raw.trim();
    if (!chunk) continue;
    const img = chunk.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
    if (img) {
      blocks.push({ t: "img", alt: img[1], src: img[2] });
    } else if (chunk.startsWith("## ")) {
      blocks.push({ t: "h", text: chunk.slice(3).trim() });
    } else if (chunk.startsWith("> ")) {
      blocks.push({ t: "quote", text: chunk.replace(/^>\s?/gm, "").trim() });
    } else if (/^[-*] /.test(chunk)) {
      blocks.push({ t: "ul", items: chunk.split("\n").map((l) => l.replace(/^[-*]\s+/, "").trim()).filter(Boolean) });
    } else {
      blocks.push({ t: "p", text: chunk.replace(/\n/g, " ") });
    }
  }
  return blocks;
}

export function bodyToHtml(body: string, opts: { absolute?: (u: string) => string; figures?: boolean } = {}): string {
  const abs = opts.absolute ?? ((u: string) => u);
  return parseBody(body)
    .map((b) => {
      switch (b.t) {
        case "p":
          return `<p>${inlineToHtml(b.text)}</p>`;
        case "h":
          return `<h2>${inlineToHtml(b.text)}</h2>`;
        case "quote":
          return `<blockquote>${inlineToHtml(b.text)}</blockquote>`;
        case "ul":
          return `<ul>${b.items.map((i) => `<li>${inlineToHtml(i)}</li>`).join("")}</ul>`;
        case "img":
          return opts.figures
            ? `<figure><img src="${escapeHtml(abs(b.src))}" />${b.alt ? `<figcaption>${escapeHtml(b.alt)}</figcaption>` : ""}</figure>`
            : `<figure><img src="${escapeHtml(b.src)}" alt="${escapeHtml(b.alt)}" loading="lazy" />${b.alt ? `<figcaption>${escapeHtml(b.alt)}</figcaption>` : ""}</figure>`;
      }
    })
    .join("\n");
}

export function bodyToPlain(body: string): string {
  return parseBody(body)
    .map((b) => {
      switch (b.t) {
        case "p":
        case "h":
        case "quote":
          return stripInline(b.text);
        case "ul":
          return b.items.map((i) => `• ${stripInline(i)}`).join("\n");
        case "img":
          return "";
      }
    })
    .filter(Boolean)
    .join("\n\n");
}

export function readingTime(body: string): number {
  const words = bodyToPlain(body).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
}

const TR: Record<string, string> = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e", ж: "zh", з: "z", и: "i", й: "y", к: "k", л: "l",
  м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "h", ц: "ts", ч: "ch", ш: "sh",
  щ: "sch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
};

export function slugify(input: string): string {
  const s = input
    .toLowerCase()
    .split("")
    .map((ch) => (ch in TR ? TR[ch] : ch))
    .join("")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
  return s || "news";
}

export function hashtag(s: string): string {
  const t = s.replace(/[^\p{L}\p{N}_]+/gu, "_").replace(/^_+|_+$/g, "");
  return t ? `#${t}` : "";
}

export function truncate(s: string, max: number): string {
  if (s.length <= max) return s;
  return s.slice(0, Math.max(0, max - 1)).trimEnd() + "…";
}

const rtf = new Intl.RelativeTimeFormat("ru", { numeric: "auto" });

export function timeAgo(d: Date | string | null): string {
  if (!d) return "";
  const date = typeof d === "string" ? new Date(d) : d;
  const diff = (date.getTime() - Date.now()) / 1000;
  const abs = Math.abs(diff);
  if (abs < 60) return "только что";
  if (abs < 3600) return rtf.format(Math.round(diff / 60), "minute");
  if (abs < 86400) return rtf.format(Math.round(diff / 3600), "hour");
  if (abs < 86400 * 7) return rtf.format(Math.round(diff / 86400), "day");
  return formatDate(date);
}

export function formatDate(d: Date | string | null): string {
  if (!d) return "";
  const date = typeof d === "string" ? new Date(d) : d;
  return date.toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Moscow" });
}

export function formatTime(d: Date | string | null): string {
  if (!d) return "";
  const date = typeof d === "string" ? new Date(d) : d;
  return date.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Moscow" });
}

export function formatDateTime(d: Date | string | null): string {
  if (!d) return "—";
  return `${formatDate(d)}, ${formatTime(d)}`;
}

/** Значение для <input type="datetime-local"> в московском времени (UTC+3) */
export function toLocalInput(d: Date | null | undefined): string {
  if (!d) return "";
  return new Date(d.getTime() + 3 * 3600 * 1000).toISOString().slice(0, 16);
}

export function fromLocalInput(v: string): Date | null {
  if (!v) return null;
  const d = new Date(`${v}:00+03:00`);
  return Number.isNaN(d.getTime()) ? null : d;
}
