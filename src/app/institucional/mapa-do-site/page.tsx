import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHeader } from "@/components/layout/page";
import { Card } from "@/components/ui/card";
import { CATEGORIES } from "@/content/categories";
import { MAIN_NAV } from "@/content/navigation";
import { SERVICES } from "@/content/services";

export const metadata: Metadata = { title: "Mapa do site" };

function CategoryLinks() {
  return (
    <ul className="mt-3 space-y-1 text-sm">
      {CATEGORIES.map((category) => (
        <li key={category.id}>
          <Link href={`/servicos/categoria/${category.id}`} className="text-accent-700 hover:underline">
            {category.title} ({SERVICES.filter((service) => service.category === category.id).length})
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function SitemapPage() {
  return (
    <>
      <PageHeader
        title="Mapa do site"
        description={<p>Todas as seções do MEU CEUMA em um só lugar.</p>}
        breadcrumbs={[{ label: "Início", href: "/" }, { label: "Institucional", href: "/institucional" }, { label: "Mapa do site" }]}
      />
      <Container className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {MAIN_NAV.map((item) => (
          <Card key={item.href} className="p-5">
            <Link href={item.href} className="font-semibold text-navy-900 hover:underline">
              {item.label}
            </Link>
            <p className="mt-1 text-sm text-muted">{item.description}</p>
            {item.href === "/servicos" && <CategoryLinks />}
          </Card>
        ))}
      </Container>
    </>
  );
}
