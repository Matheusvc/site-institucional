"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, HelpCircle, ListChecks, Users } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { SmartLink } from "@/components/ui/smart-link";
import type { Problem, Service } from "@/lib/domain/types";
import { cn } from "@/lib/utils";

export function ProblemFinder({ problems, services }: { problems: Problem[]; services: Pick<Service, "slug" | "title" | "summary">[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const selectedId = params.get("problema");
  const selected = problems.find((p) => p.id === selectedId);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selected) panelRef.current?.focus({ preventScroll: false });
  }, [selected]);

  return (
    <div className="grid gap-6 lg:grid-cols-[20rem_1fr]">
      <fieldset>
        <legend className="mb-3 text-sm font-semibold text-navy-900">O que está acontecendo?</legend>
        <div className="space-y-2">
          {problems.map((p) => {
            const active = p.id === selectedId;
            return (
              <label
                key={p.id}
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-xl px-4 py-3 ring-1 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent-500",
                  active ? "bg-navy-900 text-white ring-navy-900" : "bg-white ring-line hover:ring-navy-200",
                )}
              >
                <input
                  type="radio"
                  name="problema"
                  value={p.id}
                  checked={active}
                  onChange={() => router.replace(`${pathname}?problema=${p.id}`, { scroll: false })}
                  className="sr-only"
                />
                <Icon name={p.icon} className={cn("mt-0.5 size-5 shrink-0", active ? "text-accent-200" : "text-navy-500")} />
                <span>
                  <span className="block text-sm font-semibold">{p.title}</span>
                  <span className={cn("block text-xs", active ? "text-navy-100" : "text-muted")}>{p.description}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div ref={panelRef} tabIndex={-1} aria-live="polite" className="focus:outline-none">
        {selected ? (
          <div className="rounded-2xl bg-white p-6 shadow-[var(--shadow-card)] ring-1 ring-line">
            <h3 className="text-xl font-bold text-navy-900">{selected.title}</h3>
            <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {selected.causes.length > 0 && (
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-navy-900">
                    <HelpCircle aria-hidden className="size-4 text-accent-700" /> Possíveis causas
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-muted">
                    {selected.causes.map((c) => (
                      <li key={c} className="flex gap-2">
                        <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-navy-400" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div>
                <h4 className="flex items-center gap-2 text-sm font-semibold text-navy-900">
                  <ListChecks aria-hidden className="size-4 text-accent-700" /> O que fazer
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm text-ink">
                  {selected.guidance.map((g) => (
                    <li key={g} className="flex gap-2">
                      <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0 text-success-600" />
                      {g}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <h4 className="mt-6 text-sm font-semibold text-navy-900">Procedimentos</h4>
            <ul className="mt-2 grid gap-2">
              {selected.serviceSlugs.map((slug) => {
                const s = services.find((x) => x.slug === slug);
                if (!s) return null;
                return (
                  <li key={slug}>
                    <Link href={`/servicos/${slug}`} className="group flex h-full items-start justify-between gap-3 rounded-xl bg-canvas px-4 py-3 hover:bg-navy-50">
                      <span>
                        <span className="block text-sm font-semibold text-navy-900">{s.title}</span>
                        <span className="line-clamp-2 text-xs text-muted">{s.summary}</span>
                      </span>
                      <ArrowRight aria-hidden className="mt-0.5 size-4 shrink-0 text-subtle group-hover:text-accent-700" />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 rounded-xl border border-line p-4">
              <h4 className="flex items-center gap-2 text-sm font-semibold text-navy-900">
                <Users aria-hidden className="size-4 text-accent-700" /> Setor responsável: {selected.responsible.sector}
              </h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {selected.responsible.channels.map((c) =>
                  c.href ? (
                    <li key={c.label}>
                      <SmartLink
                        href={c.href}
                        className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-3 py-2 text-sm font-semibold text-white hover:bg-navy-800"
                      >
                        {c.label}: {c.value}
                      </SmartLink>
                    </li>
                  ) : (
                    <li key={c.label} className="rounded-lg bg-canvas px-3 py-2 text-sm text-muted">
                      {c.label}: {c.value}
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>
        ) : (
          <div className="grid h-full place-items-center rounded-2xl border border-dashed border-line bg-white p-10 text-center">
            <div>
              <HelpCircle aria-hidden className="mx-auto size-8 text-navy-300" />
              <p className="mt-3 font-semibold text-navy-900">Escolha uma situação ao lado</p>
              <p className="mt-1 text-sm text-muted">Mostraremos causas, orientações, procedimentos e quem pode ajudar.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
