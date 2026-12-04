import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, FileText, HelpCircle, LayoutGrid, SearchX, Sparkles, Users } from "lucide-react";
import { SearchBox } from "@/components/search/search-box";
import { Badge, ValidationBadge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState, Skeleton } from "@/components/ui/feedback";
import { SmartLink } from "@/components/ui/smart-link";
import { CATEGORY_BY_ID } from "@/content/categories";
import { PROBLEMS } from "@/content/problems";
import { studentNotes } from "@/lib/domain/service";
import type { Service } from "@/lib/domain/types";
import { getService } from "@/lib/repositories/services";
import type { SearchHit } from "@/lib/search/engine";
import { searchServer } from "@/lib/search/server";
import { normalize } from "@/lib/search/text";

export const metadata: Metadata = { title: "Buscar" };

function correctedQuery(query: string, hits: SearchHit[]) {
  const corrected = hits[0]?.corrected ?? {};
  if (!Object.keys(corrected).length) return null;
  return query
    .split(/\s+/)
    .map((word) => corrected[normalize(word)] ?? word)
    .join(" ");
}

function ProblemShortcuts() {
  return (
    <div className="mt-10">
      <h2 className="text-lg font-semibold text-navy-900">Não sabe o nome do serviço? Comece por um problema:</h2>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {PROBLEMS.map((problem) => (
          <li key={problem.id}>
            <Link
              href={`/atendimento?problema=${problem.id}`}
              className="block rounded-xl bg-white px-4 py-3 text-sm font-medium text-navy-900 ring-1 ring-line hover:ring-accent-500"
            >
              {problem.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function NoResults({ query }: { query: string }) {
  return (
    <div className="mt-10">
      <EmptyState
        icon={<SearchX aria-hidden className="size-6" />}
        title={`Não encontramos nada para “${query}”`}
        description="Tente outras palavras (ex.: “boleto”, “histórico”, “trancar”) ou descreva o problema na Central de Atendimento."
        action={
          <Link href="/atendimento" className="inline-flex h-11 items-center gap-2 rounded-xl bg-navy-900 px-4 text-sm font-semibold text-white">
            Ir para a Central de Atendimento
          </Link>
        }
      />
    </div>
  );
}

function ResultHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mb-3 text-sm font-semibold tracking-wide text-subtle uppercase">
      {children}
    </h2>
  );
}

function BulletList({ title, items, icon: ItemIcon }: { title: string; items: string[]; icon?: typeof FileText }) {
  return (
    <>
      <h3 className="text-xs font-semibold tracking-wider text-subtle uppercase">{title}</h3>
      <ul className={ItemIcon ? "mt-2 space-y-1 text-sm" : "mt-2 list-disc space-y-1 pl-5 text-sm"}>
        {items.map((item) => (
          <li key={item} className={ItemIcon ? "flex gap-2" : undefined}>
            {ItemIcon && <ItemIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-700" />}
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

function BestAnswer({ service }: { service: Service }) {
  const category = CATEGORY_BY_ID[service.category];
  const link = service.links[0];
  const tips = studentNotes(service);
  const requirements = service.requirements.length ? service.requirements : ["Nenhum requisito específico informado."];

  return (
    <Card className="overflow-hidden ring-2 ring-accent-200">
      <div className="flex items-center gap-2 bg-accent-50 px-5 py-2.5 text-sm font-semibold text-accent-700">
        <Sparkles aria-hidden className="size-4" /> Melhor resposta
      </div>
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="navy">{category.title}</Badge>
          <ValidationBadge status={service.status} />
        </div>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy-900">{service.title}</h2>
        <p className="mt-2 text-[16px] leading-relaxed text-ink">{service.summary}</p>
        <p className="mt-2 text-sm text-muted">
          <strong className="text-navy-900">Para que serve:</strong> {service.purpose}
        </p>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div>
            <BulletList title="Requisitos" items={requirements} />
            <div className="mt-4">
              <BulletList title="Documentos necessários" items={service.documents} icon={FileText} />
            </div>
          </div>
          <div>
            <h3 className="text-xs font-semibold tracking-wider text-subtle uppercase">Passo a passo</h3>
            <ol className="mt-2 space-y-2 text-sm">
              {service.steps.map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-full bg-navy-900 text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-sm text-muted">
            <Users aria-hidden className="size-4 text-accent-700" />
            <span>
              <strong className="text-navy-900">Setor responsável:</strong> {service.responsible.sector}
            </span>
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href={`/servicos/${service.slug}`} className="inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold text-navy-900 ring-1 ring-line hover:bg-navy-50">
              Informações completas <ArrowRight aria-hidden className="size-4" />
            </Link>
            {link && (
              <SmartLink
                href={link.url}
                showIcon
                newTabHint="link oficial, abre em nova aba"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-navy-900 px-4 text-sm font-semibold text-white hover:bg-navy-800"
              >
                {link.label}
              </SmartLink>
            )}
          </div>
        </div>
        {tips.length > 0 && (
          <p className="mt-4 rounded-lg bg-canvas px-3 py-2 text-sm text-muted">
            <strong className="text-navy-900">Bom saber:</strong> {tips.join(" ")}
          </p>
        )}
      </div>
    </Card>
  );
}

function ServiceResult({ hit }: { hit: SearchHit }) {
  const category = hit.doc.category ? CATEGORY_BY_ID[hit.doc.category] : undefined;
  return (
    <li>
      <Link href={hit.doc.href} className="group flex items-start justify-between gap-4 rounded-xl bg-white p-4 ring-1 ring-line hover:ring-accent-500">
        <span>
          {category && <span className="text-xs font-semibold text-accent-700">{category.title}</span>}
          <span className="block font-semibold text-navy-900 group-hover:underline">{hit.doc.title}</span>
          <span className="mt-1 line-clamp-2 block text-sm text-muted">{hit.doc.description}</span>
        </span>
        <ArrowRight aria-hidden className="mt-1 size-4 shrink-0 text-subtle group-hover:text-accent-700" />
      </Link>
    </li>
  );
}

function OtherResult({ hit }: { hit: SearchHit }) {
  const ResultIcon = hit.doc.type === "pergunta" ? HelpCircle : LayoutGrid;
  return (
    <li>
      <Link href={hit.doc.href} className="flex h-full gap-3 rounded-xl bg-white p-4 ring-1 ring-line hover:ring-accent-500">
        <ResultIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-700" />
        <span>
          <span className="block text-sm font-semibold text-navy-900">{hit.doc.title}</span>
          <span className="mt-0.5 line-clamp-2 block text-sm text-muted">{hit.doc.description}</span>
          {hit.doc.parentTitle && <span className="mt-1 block text-xs text-subtle">em {hit.doc.parentTitle}</span>}
        </span>
      </Link>
    </li>
  );
}

async function ResultList({ query, hits }: { query: string; hits: SearchHit[] }) {
  const services = hits.filter((hit) => hit.doc.type === "servico");
  const others = hits.filter((hit) => hit.doc.type !== "servico");
  const best = services[0] ? await getService(services[0].doc.href.replace("/servicos/", "")) : undefined;
  const corrected = correctedQuery(query, hits);

  return (
    <div className="mt-8 space-y-8">
      <p className="text-sm text-muted" role="status">
        {hits.length} {hits.length === 1 ? "resultado" : "resultados"} para <strong className="text-ink">“{query}”</strong>
        {corrected && (
          <>
            {" "}
            · considerando <em>{corrected}</em>
          </>
        )}
      </p>

      {best && <BestAnswer service={best} />}

      {services.length > 1 && (
        <section aria-labelledby="outros-servicos">
          <ResultHeading id="outros-servicos">Outros serviços relacionados</ResultHeading>
          <ul className="space-y-3">
            {services.slice(1).map((hit) => (
              <ServiceResult key={hit.doc.id} hit={hit} />
            ))}
          </ul>
        </section>
      )}

      {others.length > 0 && (
        <section aria-labelledby="outras">
          <ResultHeading id="outras">Perguntas frequentes e seções</ResultHeading>
          <ul className="grid gap-3 sm:grid-cols-2">
            {others.map((hit) => (
              <OtherResult key={hit.doc.id} hit={hit} />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

async function Results({ searchParams }: { searchParams: PageProps<"/buscar">["searchParams"] }) {
  const raw = (await searchParams).q;
  const { query, hits } = await searchServer(typeof raw === "string" ? raw : "");

  return (
    <>
      <div className="mt-6">
        <SearchBox size="hero" defaultValue={query} key={query} />
      </div>
      {!query ? <ProblemShortcuts /> : hits.length ? <ResultList query={query} hits={hits} /> : <NoResults query={query} />}
    </>
  );
}

function ResultsSkeleton() {
  return (
    <div className="mt-6 space-y-4" aria-busy="true" aria-label="Carregando resultados">
      <Skeleton className="h-[4.5rem] w-full rounded-2xl" />
      <Skeleton className="h-64 w-full rounded-2xl" />
      <Skeleton className="h-20 w-full rounded-xl" />
    </div>
  );
}

export default function SearchPage({ searchParams }: PageProps<"/buscar">) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-navy-900">O que você precisa encontrar?</h1>
      <p className="mt-2 text-muted">Pergunte do seu jeito — por exemplo, “perdi a prova” ou “paguei o boleto duas vezes”.</p>
      <Suspense fallback={<ResultsSkeleton />}>
        <Results searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
