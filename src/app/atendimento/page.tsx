import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { CalendarClock, Mail, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { Container, PageHeader, Section } from "@/components/layout/page";
import { FaqSearch, type FaqEntry } from "@/components/support/faq-search";
import { ProblemFinder } from "@/components/support/problem-finder";
import { Skeleton } from "@/components/ui/feedback";
import { SmartLink } from "@/components/ui/smart-link";
import { CATEGORIES } from "@/content/categories";
import { CHANNELS, URLS } from "@/content/official";
import { PROBLEMS } from "@/content/problems";
import type { Service } from "@/lib/domain/types";
import { listServices } from "@/lib/repositories/services";

export const metadata: Metadata = { title: "Central de Atendimento" };

const CONTACT_OPTIONS: { icon: LucideIcon; title: string; value: string; href: string; note?: string }[] = [
  { icon: CalendarClock, title: "Atendimento presencial", value: "Agende dia e horário", href: URLS.agendamento },
  { icon: MessageCircle, title: "WhatsApp", value: CHANNELS.whatsapp.value, href: URLS.whatsapp, note: CHANNELS.whatsapp.note },
  { icon: Phone, title: "Telefone", value: CHANNELS.callcenter.value, href: CHANNELS.callcenter.href },
  { icon: Mail, title: "E-mail", value: CHANNELS.emailAtendimento.value, href: CHANNELS.emailAtendimento.href },
];

function toFaqEntries(services: Service[]): FaqEntry[] {
  return services.flatMap((service) =>
    service.faq.map((item) => ({
      question: item.question,
      answer: item.answer,
      serviceTitle: service.title,
      serviceHref: `/servicos/${service.slug}`,
      category: service.category,
    })),
  );
}

export default async function SupportPage() {
  const services = await listServices();
  const faq = toFaqEntries(services);
  const faqCategories = CATEGORIES.filter((category) => faq.some((entry) => entry.category === category.id)).map(({ id, title }) => ({ id, title }));

  return (
    <>
      <PageHeader
        title="Central de Atendimento"
        description={<p>Diga o que aconteceu e veja como resolver.</p>}
        breadcrumbs={[{ label: "Início", href: "/" }, { label: "Atendimento" }]}
      />
      <Container className="space-y-12">
        <Section id="diagnostico" title="O que aconteceu?">
          <Suspense fallback={<Skeleton className="h-96 w-full rounded-2xl" />}>
            <ProblemFinder problems={PROBLEMS} services={services.map(({ slug, title, summary }) => ({ slug, title, summary }))} />
          </Suspense>
        </Section>

        <Section id="canais" title="Falar com a Ceuma">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {CONTACT_OPTIONS.map((option) => (
              <SmartLink key={option.title} href={option.href} className="group flex min-w-0 gap-3 rounded-xl bg-white p-4 ring-1 ring-line hover:ring-accent-500">
                <option.icon aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-700" />
                <span className="min-w-0">
                  <span className="block font-semibold text-navy-900">{option.title}</span>
                  <span className="block text-sm break-words text-muted">{option.value}</span>
                  {option.note && <span className="mt-1 block text-xs text-warning-700">{option.note}</span>}
                </span>
              </SmartLink>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted">
            Não resolveram? Registre na{" "}
            <Link href="/servicos/ouvidoria" className="font-semibold text-accent-700 hover:underline">
              Ouvidoria
            </Link>
            .
          </p>
        </Section>

        <Section id="faq" title="Perguntas frequentes">
          <FaqSearch entries={faq} categories={faqCategories} />
          <p className="mt-4 text-xs text-subtle">
            <SmartLink href={URLS.faq} className="underline">
              Ver o FAQ completo no site da Ceuma
            </SmartLink>
          </p>
        </Section>
      </Container>
    </>
  );
}
