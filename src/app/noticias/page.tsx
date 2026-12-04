import type { Metadata } from "next";
import { Suspense } from "react";
import { Container, PageHeader } from "@/components/layout/page";
import { NEWS_CATEGORY, NewsCard } from "@/components/news/news-card";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/feedback";
import { FilterGrid } from "@/components/ui/filter-grid";
import { SmartLink } from "@/components/ui/smart-link";
import { URLS } from "@/content/official";
import { listNews } from "@/lib/repositories/news";

export const metadata: Metadata = { title: "Notícias e Comunicados" };

const NEWS_FILTERS = Object.entries(NEWS_CATEGORY).map(([id, meta]) => ({ id, label: meta.label }));

async function NewsList() {
  const { items, live } = await listNews();
  return (
    <>
      {!live && <p className="text-sm text-muted">Não conseguimos atualizar agora — estas podem não ser as notícias mais recentes.</p>}
      <FilterGrid
        label="Filtrar por categoria"
        filters={NEWS_FILTERS}
        items={items.map((item) => ({ key: item.id, group: item.category, node: <NewsCard item={item} className="h-full" /> }))}
      />
      <p className="text-sm text-muted">
        <SmartLink href={URLS.noticias} className="font-semibold text-accent-700 underline">
          Ver notícias antigas no site da Ceuma
        </SmartLink>
      </p>
    </>
  );
}

function NewsGridSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }, (_, i) => (
        <Card key={i} className="space-y-3 p-5">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </Card>
      ))}
    </div>
  );
}

export default function NewsPage() {
  return (
    <>
      <PageHeader title="Notícias e comunicados" description={<p>Avisos, prazos e novidades da Ceuma.</p>} />
      <Container className="space-y-6">
        <Suspense fallback={<NewsGridSkeleton />}>
          <NewsList />
        </Suspense>
      </Container>
    </>
  );
}
