import type { Metadata } from "next";
import { BookMarked, ChevronDown, FileDown, Mail, Phone, Search } from "lucide-react";
import { ServiceList } from "@/components/catalog/service-card";
import { Container, PageHeader, Section } from "@/components/layout/page";
import { ActionBanner } from "@/components/ui/action-banner";
import { Card } from "@/components/ui/card";
import { LinkList, LinkRow } from "@/components/ui/link-list";
import { SmartLink } from "@/components/ui/smart-link";
import { LIBRARY_LINKS, LIBRARY_MANUALS, LIBRARY_TUTORIALS, LOAN_RULES } from "@/content/library";
import { CHANNELS, URLS } from "@/content/official";
import { listServicesByCategory } from "@/lib/repositories/services";

export const metadata: Metadata = { title: "Biblioteca" };

function InfoCard({ icon: CardIcon, title, children }: { icon: typeof Phone; title: string; children: React.ReactNode }) {
  return (
    <Card className="p-5">
      <h2 className="flex items-center gap-2 font-semibold text-navy-900">
        <CardIcon aria-hidden className="size-5 text-accent-700" /> {title}
      </h2>
      {children}
    </Card>
  );
}

export default async function LibraryPage() {
  const services = await listServicesByCategory("biblioteca");
  const { bibliotecaTelefone: phone, bibliotecaEmail: email } = CHANNELS;

  return (
    <>
      <PageHeader title="Biblioteca" description={<p>Livros, empréstimos e apoio ao seu TCC.</p>} />
      <Container width="5xl" className="space-y-10">
        <ActionBanner
          icon={Search}
          title="Procurando um livro?"
          description="Pesquise, reserve e renove no Pergamum com seu CPF e a senha do Portal do Aluno."
          href={URLS.pergamum}
          action="Abrir o Pergamum"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <InfoCard icon={BookMarked} title="Regras de empréstimo">
            <ul className="mt-2 space-y-1 text-sm text-ink">
              {LOAN_RULES.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </InfoCard>
          <InfoCard icon={Phone} title="Fale com a biblioteca">
            <p className="mt-2 text-sm">
              <SmartLink href={phone.href} className="font-semibold text-navy-900 hover:underline">
                {phone.value}
              </SmartLink>
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-sm">
              <Mail aria-hidden className="size-4 text-subtle" />
              <SmartLink href={email.href} className="text-accent-700 hover:underline">
                {email.value}
              </SmartLink>
            </p>
          </InfoCard>
        </div>

        <Section id="servicos-biblioteca" title="Serviços">
          <ServiceList services={services} />
        </Section>

        <div className="grid gap-6 sm:grid-cols-2">
          <Section id="tutoriais" title="Passo a passo (PDF)">
            <LinkList links={LIBRARY_TUTORIALS} icon={FileDown} newTabHint="PDF, abre em nova aba" />
          </Section>
          <Section id="mais" title="Mais da biblioteca">
            <Card className="divide-y divide-line">
              {LIBRARY_LINKS.map((link) => (
                <LinkRow key={link.url} link={link} />
              ))}
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm text-navy-900 hover:bg-navy-50/60 [&::-webkit-details-marker]:hidden">
                  Manuais, horário e políticas
                  <ChevronDown aria-hidden className="size-4 shrink-0 text-subtle transition group-open:rotate-180" />
                </summary>
                <ul className="border-t border-line bg-canvas/60 py-1">
                  {LIBRARY_MANUALS.map((manual) => (
                    <li key={manual.url}>
                      <SmartLink href={manual.url} className="block px-6 py-2 text-sm text-accent-700 hover:underline">
                        {manual.label}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </details>
            </Card>
          </Section>
        </div>
      </Container>
    </>
  );
}
