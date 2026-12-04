import type { Metadata } from "next";
import Link from "next/link";
import { FileDown } from "lucide-react";
import { Container, PageHeader, Section } from "@/components/layout/page";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SmartLink } from "@/components/ui/smart-link";
import { CALENDAR_DOCUMENTS, CALENDAR_EVENTS, CALENDAR_TOPICS } from "@/content/calendar";
import type { CalendarEvent } from "@/lib/domain/types";
import { cn, formatDayMonth } from "@/lib/utils";

export const metadata: Metadata = { title: "Calendário Acadêmico" };

const KIND = {
  prazo: { label: "Prazo", tone: "warning" },
  aulas: { label: "Aulas", tone: "accent" },
  evento: { label: "Evento", tone: "navy" },
  financeiro: { label: "Financeiro", tone: "success" },
} as const;

function CalendarPdf({ label, url, current }: { label: string; url: string; current: boolean }) {
  return (
    <SmartLink
      href={url}
      className={cn(
        "group flex items-center gap-4 rounded-2xl p-6",
        current ? "bg-navy-900 text-white hover:bg-navy-800" : "bg-white ring-1 ring-line hover:ring-accent-500",
      )}
    >
      <FileDown aria-hidden className={cn("size-8", current ? "text-accent-200" : "text-navy-700")} />
      <span>
        <span className="block text-lg font-bold">{label}</span>
        <span className={cn("text-sm", current ? "text-navy-100" : "text-muted")}>PDF oficial{current && " · vigente a partir de 2027"}</span>
      </span>
    </SmartLink>
  );
}

function EventRow({ event }: { event: CalendarEvent }) {
  const kind = KIND[event.kind];
  return (
    <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
      <div className="w-40 shrink-0">
        <p className="text-lg font-bold text-navy-900">
          {formatDayMonth(event.start)}
          {event.end && ` – ${formatDayMonth(event.end)}`}
        </p>
        <p className="text-xs text-subtle">{event.start.slice(0, 4)}</p>
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <Badge tone={kind.tone}>{kind.label}</Badge>
          <p className="font-semibold text-navy-900">{event.title}</p>
        </div>
        {event.description && <p className="mt-1 text-sm text-muted">{event.description}</p>}
        <SmartLink href={event.source.url} className="mt-1 inline-block text-xs text-subtle underline">
          Fonte: {event.source.label}
        </SmartLink>
      </div>
    </div>
  );
}

export default function CalendarPage() {
  return (
    <>
      <PageHeader title="Calendário Acadêmico" description={<p>Próximos prazos e o calendário completo em PDF.</p>} />
      <Container width="5xl" className="space-y-10">
        <div className="grid gap-4 sm:grid-cols-2">
          {CALENDAR_DOCUMENTS.map((document, i) => (
            <CalendarPdf key={document.url} label={document.label} url={document.url} current={i === 0} />
          ))}
        </div>

        <Section id="proximos" title="Próximos prazos">
          <Card className="divide-y divide-line">
            {CALENDAR_EVENTS.map((event) => (
              <EventRow key={event.id} event={event} />
            ))}
          </Card>
          <p className="mt-3 text-sm text-muted">As demais datas do semestre estão no PDF do calendário.</p>
        </Section>

        <Section id="o-que-procurar" title="Prazos que estão no calendário">
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {CALENDAR_TOPICS.map((topic) => (
              <li key={topic.slug}>
                <Link
                  href={`/servicos/${topic.slug}`}
                  className="block rounded-xl bg-white px-4 py-3 text-sm font-medium text-navy-900 ring-1 ring-line hover:ring-accent-500"
                >
                  {topic.label}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      </Container>
    </>
  );
}
