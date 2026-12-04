import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Container, PageHeader, Section } from "@/components/layout/page";
import { LinkList, LinkRow } from "@/components/ui/link-list";
import { INSTITUTIONAL_GROUPS, INSTITUTIONAL_MORE_LINKS } from "@/content/institutional";

export const metadata: Metadata = { title: "Institucional" };

export default function InstitutionalPage() {
  return (
    <>
      <PageHeader
        title="Universidade Ceuma"
        description={<p>Informações oficiais da universidade.</p>}
        breadcrumbs={[{ label: "Início", href: "/" }, { label: "Institucional" }]}
      />
      <Container className="space-y-8">
        <div className="grid gap-6 md:grid-cols-3">
          {INSTITUTIONAL_GROUPS.map((group) => (
            <Section key={group.title} title={group.title}>
              <LinkList links={group.links} />
            </Section>
          ))}
        </div>
        <details className="group rounded-[var(--radius-card)] bg-white ring-1 ring-line">
          <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
            Outros links da Ceuma
            <ChevronDown aria-hidden className="size-4 text-subtle transition group-open:rotate-180" />
          </summary>
          <div className="grid divide-y divide-line border-t border-line sm:grid-cols-2 sm:divide-y-0">
            {INSTITUTIONAL_MORE_LINKS.map((link) => (
              <div key={link.url} className="border-line sm:border-b">
                <LinkRow link={link} />
              </div>
            ))}
          </div>
        </details>
        <p className="text-sm text-muted">
          Procurando uma página?{" "}
          <Link href="/institucional/mapa-do-site" className="font-semibold text-accent-700 hover:underline">
            Veja o mapa do site
          </Link>
          .
        </p>
      </Container>
    </>
  );
}
