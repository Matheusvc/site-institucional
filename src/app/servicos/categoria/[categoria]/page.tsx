import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ServiceList } from "@/components/catalog/service-card";
import { Container, PageHeader } from "@/components/layout/page";
import { Skeleton } from "@/components/ui/feedback";
import { CATEGORIES, CATEGORY_BY_ID } from "@/content/categories";
import { PROBLEMS } from "@/content/problems";
import type { CategoryId } from "@/lib/domain/types";
import { listServicesByCategory } from "@/lib/repositories/services";

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ categoria: category.id }));
}

export async function generateMetadata({ params }: PageProps<"/servicos/categoria/[categoria]">): Promise<Metadata> {
  const category = CATEGORY_BY_ID[(await params).categoria as CategoryId];
  return { title: category?.title ?? "Categoria" };
}

export default function CategoryPage({ params }: PageProps<"/servicos/categoria/[categoria]">) {
  return (
    <Suspense fallback={<Skeleton className="mx-auto my-10 h-64 max-w-5xl" />}>
      <CategoryDetails params={params} />
    </Suspense>
  );
}

async function CategoryDetails({ params }: { params: PageProps<"/servicos/categoria/[categoria]">["params"] }) {
  const category = CATEGORY_BY_ID[(await params).categoria as CategoryId];
  if (!category) notFound();

  const services = await listServicesByCategory(category.id);
  const problem = PROBLEMS.find((p) => p.serviceSlugs.some((slug) => services.some((service) => service.slug === slug)));

  return (
    <>
      <PageHeader
        title={category.title}
        description={<p>{category.description}</p>}
        breadcrumbs={[{ label: "Início", href: "/" }, { label: "Serviços", href: "/servicos" }, { label: category.title }]}
      />
      <Container width="5xl" className="space-y-6">
        <ServiceList services={services} />
        {problem && (
          <p className="text-sm text-muted">
            Deu algum problema?{" "}
            <Link href={`/atendimento?problema=${problem.id}`} className="font-semibold text-accent-700 hover:underline">
              {problem.title}
            </Link>
          </p>
        )}
      </Container>
    </>
  );
}
