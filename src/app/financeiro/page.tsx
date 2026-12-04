import type { Metadata } from "next";
import { CalendarDays } from "lucide-react";
import { ServiceList } from "@/components/catalog/service-card";
import { Container, PageHeader, Section } from "@/components/layout/page";
import { ActionBanner } from "@/components/ui/action-banner";
import { FINANCE_GROUPS } from "@/content/finance";
import { URLS } from "@/content/official";
import { listServicesByCategory } from "@/lib/repositories/services";
import { pickBySlug } from "@/lib/utils";

export const metadata: Metadata = { title: "Financeiro" };

export default async function FinancePage() {
  const services = await listServicesByCategory("financeiro");
  return (
    <>
      <PageHeader title="Financeiro" description={<p>Boletos, negociação, bolsas e financiamentos.</p>} />
      <Container width="5xl" className="space-y-10">
        <ActionBanner
          icon={CalendarDays}
          title="Boletos vencem no 5º dia útil de cada mês"
          description="Pagar depois do vencimento faz perder parte do desconto."
          href={URLS.financeiro}
          action="Ver meus boletos"
          newTabHint="abre o Portal do Aluno em nova aba"
        />
        {FINANCE_GROUPS.map((group) => (
          <Section key={group.id} id={group.id} title={group.title}>
            <ServiceList services={pickBySlug(services, group.slugs)} />
          </Section>
        ))}
      </Container>
    </>
  );
}
