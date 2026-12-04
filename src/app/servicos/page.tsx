import type { Metadata } from "next";
import { ServiceList } from "@/components/catalog/service-card";
import { Container, PageHeader } from "@/components/layout/page";
import { Icon } from "@/components/ui/icon";
import { CATEGORIES } from "@/content/categories";
import { listServices } from "@/lib/repositories/services";

export const metadata: Metadata = {
  title: "Serviços",
  description: "Tudo o que o aluno pode resolver na Ceuma, por assunto.",
};

export default async function ServicesPage() {
  const services = await listServices();
  return (
    <>
      <PageHeader title="Serviços" description={<p>Tudo o que você pode resolver, por assunto.</p>}>
        <nav aria-label="Assuntos" className="mt-5 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="flex shrink-0 items-center gap-2 rounded-full bg-navy-50 px-3 py-1.5 text-sm font-medium text-navy-800 hover:bg-navy-100"
            >
              <Icon name={category.icon} className="size-4" /> {category.title}
            </a>
          ))}
        </nav>
      </PageHeader>
      <Container className="space-y-10">
        {CATEGORIES.map((category) => (
          <section key={category.id} id={category.id} aria-labelledby={`${category.id}-h`} className="scroll-mt-24">
            <h2 id={`${category.id}-h`} className="mb-3 flex items-center gap-2.5 text-lg font-bold text-navy-900">
              <Icon name={category.icon} className="size-5 text-accent-700" />
              {category.title}
            </h2>
            <ServiceList services={services.filter((service) => service.category === category.id)} compact columns={3} />
          </section>
        ))}
      </Container>
    </>
  );
}
