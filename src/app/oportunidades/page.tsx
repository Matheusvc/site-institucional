import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Container, PageHeader } from "@/components/layout/page";
import { Badge, ValidationBadge } from "@/components/ui/badge";
import { FilterGrid } from "@/components/ui/filter-grid";
import { SmartLink } from "@/components/ui/smart-link";
import { OPPORTUNITIES, OPPORTUNITY_KINDS } from "@/content/opportunities";
import type { Opportunity } from "@/lib/domain/types";
import { formatDate, opensNewTab } from "@/lib/utils";

export const metadata: Metadata = { title: "Oportunidades" };

const KIND_LABEL = Object.fromEntries(OPPORTUNITY_KINDS.map((kind) => [kind.id, kind.label]));

function OpportunityCard({ opportunity }: { opportunity: Opportunity }) {
  return (
    <SmartLink
      href={opportunity.url}
      className="group flex h-full flex-col rounded-[var(--radius-card)] bg-white p-5 shadow-[var(--shadow-card)] ring-1 ring-line/70 hover:ring-accent-200"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="accent">{KIND_LABEL[opportunity.kind]}</Badge>
        <ValidationBadge status={opportunity.status} />
      </div>
      <h3 className="mt-3 font-semibold text-navy-900 group-hover:underline">{opportunity.title}</h3>
      <p className="mt-1 text-sm text-muted">{opportunity.description}</p>
      <p className="mt-auto flex items-center justify-between pt-4 text-xs text-subtle">
        <span>
          {opportunity.source}
          {opportunity.date && ` · ${formatDate(opportunity.date)}`}
        </span>
        {opensNewTab(opportunity.url) && <ArrowUpRight aria-hidden className="size-4 text-subtle group-hover:text-accent-700" />}
      </p>
    </SmartLink>
  );
}

export default function OpportunitiesPage() {
  return (
    <>
      <PageHeader title="Oportunidades" description={<p>Estágio, pesquisa, extensão, intercâmbio e cursos.</p>} />
      <Container>
        <FilterGrid
          label="Filtrar oportunidades por tipo"
          filters={OPPORTUNITY_KINDS}
          items={OPPORTUNITIES.map((opportunity) => ({
            key: opportunity.id,
            group: opportunity.kind,
            node: <OpportunityCard opportunity={opportunity} />,
          }))}
        />
      </Container>
    </>
  );
}
