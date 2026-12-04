import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, Inbox } from "lucide-react";
import { ServiceList } from "@/components/catalog/service-card";
import { Container, PageHeader, Section } from "@/components/layout/page";
import { PersonalArea } from "@/components/personal/personal-area";
import { RequestCard } from "@/components/personal/request-card";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/feedback";
import { SmartLink } from "@/components/ui/smart-link";
import { URLS } from "@/content/official";
import { getAcademicProvider } from "@/lib/integrations/academic";
import { listServices } from "@/lib/repositories/services";

export const metadata: Metadata = { title: "Documentos e Requerimentos" };

async function MyRequests() {
  const requests = await getAcademicProvider().getRequests("me");
  if (!requests.length) {
    return (
      <Card className="flex flex-col items-center p-10 text-center">
        <Inbox aria-hidden className="size-8 text-subtle" />
        <p className="mt-3 font-semibold text-navy-900">Você não tem solicitações abertas</p>
        <Link href="/servicos" className="mt-2 text-sm font-semibold text-accent-700 hover:underline">
          Ver serviços disponíveis
        </Link>
      </Card>
    );
  }
  return (
    <div className="space-y-5">
      <div className="space-y-4">
        {requests.map((request) => (
          <RequestCard key={request.protocol} request={request} />
        ))}
      </div>
      <SmartLink href={URLS.portalAluno} className="inline-flex items-center gap-2 text-sm font-semibold text-accent-700 hover:underline">
        Abrir novo requerimento no Portal do Aluno <ArrowRight aria-hidden className="size-4" />
      </SmartLink>
    </div>
  );
}

export default async function DocumentsPage() {
  const services = await listServices();
  const documents = services.filter((service) => service.category === "documentacao");
  const requests = services.filter((service) => service.category === "requerimentos" || service.category === "provas");

  return (
    <>
      <PageHeader title="Documentos e requerimentos" description={<p>Peça um documento ou acompanhe seus pedidos.</p>} />
      <Container width="5xl" className="space-y-10">
        <Section id="documentos" title="Documentos" description="A 1ª via de cada documento no semestre é gratuita; a partir da 2ª, é paga.">
          <ServiceList services={documents} />
        </Section>
        <Section id="requerimentos" title="Requerimentos (notas, faltas, provas)">
          <ServiceList services={requests} compact />
        </Section>
        <Section id="solicitacoes" title="Minhas solicitações">
          <Suspense fallback={<Skeleton className="h-64 w-full rounded-2xl" />}>
            <PersonalArea>{() => <MyRequests />}</PersonalArea>
          </Suspense>
        </Section>
      </Container>
    </>
  );
}
