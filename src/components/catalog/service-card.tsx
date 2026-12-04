import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { CATEGORY_BY_ID } from "@/content/categories";
import { cn } from "@/lib/utils";
import type { Service } from "@/lib/domain/types";

function ServiceCard({ service, compact }: { service: Service; compact?: boolean }) {
  const category = CATEGORY_BY_ID[service.category];
  return (
    <Link
      href={`/servicos/${service.slug}`}
      className="group flex h-full items-center gap-3 rounded-xl bg-white px-4 py-3.5 ring-1 ring-line transition hover:bg-navy-50/50 hover:ring-accent-500"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-navy-50 text-navy-800 group-hover:bg-navy-900 group-hover:text-white">
        <Icon name={category.icon} className="size-[18px]" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-[15px] font-semibold text-navy-900">{service.title}</span>
          {service.status === "pendente" && <Badge tone="warning">A confirmar</Badge>}
        </span>
        {!compact && <span className="mt-0.5 line-clamp-1 block text-sm text-muted">{service.summary}</span>}
      </span>
      <ArrowRight aria-hidden className="size-4 shrink-0 text-subtle transition group-hover:translate-x-0.5 group-hover:text-accent-700" />
    </Link>
  );
}

export function ServiceList({ services, compact, columns = 2 }: { services: Service[]; compact?: boolean; columns?: 2 | 3 }) {
  return (
    <div className={cn("grid gap-2.5 sm:grid-cols-2", columns === 3 && "lg:grid-cols-3")}>
      {services.map((service) => (
        <ServiceCard key={service.slug} service={service} compact={compact} />
      ))}
    </div>
  );
}
