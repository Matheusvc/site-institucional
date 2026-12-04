import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Globe,
  HelpCircle,
  Info,
  Lightbulb,
  ListOrdered,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { ServiceList } from "@/components/catalog/service-card";
import { PageHeader } from "@/components/layout/page";
import { Accordion } from "@/components/ui/accordion";
import { ValidationBadge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Callout, Skeleton } from "@/components/ui/feedback";
import { SmartLink } from "@/components/ui/smart-link";
import { CATEGORY_BY_ID } from "@/content/categories";
import { SERVICES } from "@/content/services";
import { studentNotes } from "@/lib/domain/service";
import type { Channel } from "@/lib/domain/types";
import { getService, listServices } from "@/lib/repositories/services";
import { pickBySlug } from "@/lib/utils";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/servicos/[slug]">): Promise<Metadata> {
  const service = await getService((await params).slug);
  return service ? { title: service.title, description: service.summary } : { title: "Serviço não encontrado" };
}

const CHANNEL_ICON: Record<Channel["kind"], LucideIcon> = {
  telefone: Phone,
  email: Mail,
  whatsapp: MessageCircle,
  presencial: MapPin,
  agendamento: CalendarClock,
  portal: Globe,
  site: Globe,
};

function ServiceSkeleton() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6" aria-busy="true" aria-label="Carregando serviço">
      <Skeleton className="h-8 w-2/3" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-40 w-full" />
    </div>
  );
}

export default function ServicePage({ params }: PageProps<"/servicos/[slug]">) {
  return (
    <Suspense fallback={<ServiceSkeleton />}>
      <ServiceDetails params={params} />
    </Suspense>
  );
}

async function ServiceDetails({ params }: { params: PageProps<"/servicos/[slug]">["params"] }) {
  const service = await getService((await params).slug);
  if (!service) notFound();

  const category = CATEGORY_BY_ID[service.category];
  const related = pickBySlug(await listServices(), service.related ?? []);
  const primaryLink = service.links[0];
  const notes = studentNotes(service);
  const source = service.sources[0];

  return (
    <>
      <PageHeader
        title={service.title}
        breadcrumbs={[
          { label: "Início", href: "/" },
          { label: category.title, href: `/servicos/categoria/${category.id}` },
          { label: service.title },
        ]}
        description={
          <div className="space-y-3">
            <p>{service.purpose}</p>
            <ValidationBadge status={service.status} />
          </div>
        }
        actions={
          primaryLink && (
            <SmartLink
              href={primaryLink.url}
              showIcon
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-navy-900 px-5 text-sm font-semibold text-white hover:bg-navy-800"
            >
              {primaryLink.label}
            </SmartLink>
          )
        }
      />

      <article className="mx-auto max-w-3xl space-y-9 px-4 py-8 sm:px-6 lg:py-10">
        {service.status === "pendente" && (
          <Callout tone="warning" title="Regras ainda não publicadas pela Ceuma">
            Antes de ir, confirme o procedimento com a{" "}
            <Link href="/atendimento" className="font-semibold underline">
              Central de Atendimento
            </Link>
            .
          </Callout>
        )}

        <Block id="o-que-e" icon={Info} title="O que é?">
          <p className="text-[16px] leading-relaxed text-ink">{service.summary}</p>
        </Block>

        <Block id="quando" icon={Lightbulb} title="Quando preciso utilizar?">
          <ul className="space-y-2">
            {service.whenToUse.map((item) => (
              <li key={item} className="flex gap-3 text-[15px] text-ink">
                <CheckCircle2 aria-hidden className="mt-0.5 size-5 shrink-0 text-success-600" />
                {item}
              </li>
            ))}
          </ul>
        </Block>

        <Block id="requisitos" icon={ClipboardCheck} title="O que preciso para solicitar?">
          <Card className="divide-y divide-line">
            {service.requirements.length > 0 && (
              <ul className="space-y-2 p-5 text-[15px]">
                {service.requirements.map((r) => (
                  <li key={r} className="flex gap-2.5">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-navy-500" />
                    {r}
                  </li>
                ))}
              </ul>
            )}
            <ul className="space-y-2 p-5 text-[15px]">
              {service.documents.map((d) => (
                <li key={d} className="flex gap-2.5">
                  <FileText aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-700" />
                  {d}
                </li>
              ))}
            </ul>
          </Card>
        </Block>

        <Block id="como-faco" icon={ListOrdered} title="Como faço?">
          <ol className="space-y-3">
            {service.steps.map((step, i) => (
              <li key={step} className="flex gap-3">
                <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full bg-navy-900 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <p className="pt-0.5 text-[15px] leading-relaxed text-ink">{step}</p>
              </li>
            ))}
          </ol>
        </Block>

        <Block id="onde" icon={Globe} title="Onde acesso?">
          {service.links.length ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {service.links.map((link) => (
                <SmartLink
                  key={link.url + link.label}
                  href={link.url}
                  className="group flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-3.5 ring-1 ring-line hover:ring-accent-500"
                >
                  <span className="text-[15px] font-semibold text-navy-900">{link.label}</span>
                  <ArrowUpRight aria-hidden className="size-4 shrink-0 text-subtle group-hover:text-accent-700" />
                </SmartLink>
              ))}
            </div>
          ) : (
            <p className="text-[15px] text-ink">É presencial: procure o setor indicado abaixo.</p>
          )}
        </Block>

        <Block id="quem-ajuda" icon={HelpCircle} title="Quem pode me ajudar?">
          <Card className="p-5">
            <p className="font-semibold text-navy-900">{service.responsible.sector}</p>
            <ul className="mt-2 grid gap-1 sm:grid-cols-2">
              {service.responsible.channels.map((channel) => (
                <li key={channel.label + channel.value}>
                  <ChannelItem channel={channel} />
                </li>
              ))}
            </ul>
          </Card>
        </Block>

        {notes.length > 0 && (
          <Callout tone="info" title="Bom saber">
            <ul className="list-disc space-y-1 pl-5">
              {notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </Callout>
        )}

        <Block id="faq" icon={HelpCircle} title="Perguntas frequentes">
          {service.faq.length ? (
            <Accordion items={service.faq.map((f) => ({ question: f.question, answer: <p>{f.answer}</p> }))} />
          ) : (
            <p className="text-[15px] text-muted">
              Tem outra dúvida?{" "}
              <Link href="/atendimento#faq" className="font-semibold text-accent-700 hover:underline">
                Veja as perguntas frequentes gerais
              </Link>
              .
            </p>
          )}
        </Block>

        {related.length > 0 && (
          <section aria-labelledby="relacionados" className="border-t border-line pt-6">
            <h2 id="relacionados" className="text-base font-bold text-navy-900">
              Veja também
            </h2>
            <div className="mt-3">
              <ServiceList services={related} compact />
            </div>
          </section>
        )}

        {source && (
          <p className="text-xs text-subtle">
            Fonte:{" "}
            <SmartLink href={source.url} className="underline hover:text-navy-900">
              {source.label}
            </SmartLink>
          </p>
        )}
      </article>
    </>
  );
}

function ChannelItem({ channel }: { channel: Channel }) {
  const ChannelIcon = CHANNEL_ICON[channel.kind];
  const content = (
    <>
      <ChannelIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-700" />
      <span>
        <span className="block text-sm font-medium text-navy-900">{channel.label}</span>
        <span className="block text-sm text-muted">{channel.value}</span>
        {channel.status === "pendente" && channel.note && <span className="mt-0.5 block text-xs text-warning-700">{channel.note}</span>}
      </span>
    </>
  );
  if (!channel.href) return <div className="flex gap-3 p-2">{content}</div>;
  return (
    <SmartLink href={channel.href} className="flex gap-3 rounded-lg p-2 hover:bg-navy-50">
      {content}
    </SmartLink>
  );
}

function Block({ id, title, icon: BlockIcon, children }: { id: string; title: string; icon: LucideIcon; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24">
      <h2 id={`${id}-h`} className="mb-3 flex items-center gap-2 text-lg font-bold tracking-tight text-navy-900">
        <BlockIcon aria-hidden className="size-5 text-accent-600" />
        {title}
      </h2>
      {children}
    </section>
  );
}
