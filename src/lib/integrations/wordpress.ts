import "server-only";
import { z } from "zod";
import { URLS } from "@/content/official";
import type { NewsCategory, NewsItem } from "@/lib/domain/types";

const postSchema = z.object({
  id: z.number(),
  date: z.string(),
  link: z.url({ protocol: /^https$/, hostname: /(^|\.)ceuma\.br$/ }),
  title: z.object({ rendered: z.string() }),
  excerpt: z.object({ rendered: z.string() }),
});

const ENTITIES: Record<string, string> = { "&amp;": "&", "&quot;": '"', "&#039;": "'", "&#8211;": "–", "&#8212;": "—", "&#8220;": "“", "&#8221;": "”", "&nbsp;": " ", "&hellip;": "…", "&#8230;": "…" };

function htmlToText(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&[#\w]+;/g, (e) => ENTITIES[e] ?? (/^&#\d+;$/.test(e) ? String.fromCharCode(Number(e.slice(2, -1))) : " "))
    .replace(/\s+/g, " ")
    .trim();
}

export function classify(title: string): NewsCategory {
  const t = title.toLowerCase();
  if (/calend[aá]rio|prazo|inscri[cç]|matr[ií]cula|f[eé]rias/.test(t)) return "prazos";
  if (/mestrado|doutorado|p[oó]s-gradua|ps \/|resultado/.test(t)) return "pos-graduacao";
  if (/bolsa|fies|prouni|financ|mensalidade|desconto/.test(t)) return "financeiro";
  if (/edital|aditamento|programa/.test(t)) return "academico";
  if (/semana|congresso|evento|palestra|jornada|simp[oó]sio/.test(t)) return "eventos";
  if (/nota de pesar|comunicado|aviso|aten[cç][aã]o/.test(t)) return "aviso";
  return "institucional";
}

export async function fetchWordpressNews(limit = 12): Promise<NewsItem[]> {
  const url = `${URLS.wpApi}/posts?per_page=${limit}&_fields=id,date,link,title,excerpt`;
  const res = await fetch(url, { headers: { accept: "application/json" }, signal: AbortSignal.timeout(6000) });
  if (!res.ok) throw new Error(`WordPress respondeu ${res.status}`);
  const json: unknown = await res.json();
  const posts = z
    .array(z.unknown())
    .parse(json)
    .flatMap((raw) => {
      const r = postSchema.safeParse(raw);
      return r.success ? [r.data] : [];
    });
  if (!posts.length) throw new Error("WordPress não retornou posts válidos");
  return posts.map((p) => {
    const title = htmlToText(p.title.rendered);
    return {
      id: String(p.id),
      title,
      excerpt: htmlToText(p.excerpt.rendered).slice(0, 240),
      date: p.date,
      url: p.link,
      category: classify(title),
    };
  });
}
