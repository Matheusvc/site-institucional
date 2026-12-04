import { Badge, type BadgeTone } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn, formatDate } from "@/lib/utils";
import type { NewsCategory, NewsItem } from "@/lib/domain/types";

export const NEWS_CATEGORY: Record<NewsCategory, { label: string; tone: BadgeTone }> = {
  institucional: { label: "Institucional", tone: "navy" },
  academico: { label: "Acadêmico", tone: "accent" },
  financeiro: { label: "Financeiro", tone: "success" },
  aviso: { label: "Aviso", tone: "neutral" },
  eventos: { label: "Eventos", tone: "accent" },
  prazos: { label: "Prazos", tone: "warning" },
  "pos-graduacao": { label: "Pós-graduação", tone: "navy" },
};

const NEWS_HINT = "abre a notícia no portal oficial em nova aba";

export function NewsCard({ item, className }: { item: NewsItem; className?: string }) {
  const meta = NEWS_CATEGORY[item.category];
  return (
    <Card className={cn("group relative flex flex-col p-5 transition hover:ring-accent-200", className)}>
      <div className="flex items-center gap-2 text-xs text-subtle">
        <Badge tone={meta.tone}>{meta.label}</Badge>
        <time dateTime={item.date}>{formatDate(item.date)}</time>
      </div>
      <h3 className="mt-3 text-[15px] leading-snug font-semibold text-navy-900">
        <a href={item.url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 group-hover:underline">
          {item.title}
          <span className="sr-only"> ({NEWS_HINT})</span>
        </a>
      </h3>
      {item.excerpt && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{item.excerpt}</p>}
    </Card>
  );
}

export function NewsHeadline({ item }: { item: NewsItem }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col gap-0.5 p-4 hover:bg-navy-50/50 sm:flex-row sm:items-baseline sm:gap-4"
    >
      <time dateTime={item.date} className="w-24 shrink-0 text-xs text-subtle">
        {formatDate(item.date)}
      </time>
      <span className="text-sm font-medium text-navy-900">{item.title}</span>
      <span className="sr-only"> ({NEWS_HINT})</span>
    </a>
  );
}
