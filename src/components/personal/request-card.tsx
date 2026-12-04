import Link from "next/link";
import { CheckCircle2, Circle, Clock, FileClock, XCircle, type LucideIcon } from "lucide-react";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn, formatDate } from "@/lib/utils";
import type { RequestEvent, RequestStatus, StudentRequest } from "@/lib/integrations/academic";

const STATUS: Record<RequestStatus, { label: string; tone: BadgeTone; step: 1 | 2 | 3 }> = {
  aberto: { label: "Aberto", tone: "neutral", step: 1 },
  "em-analise": { label: "Em análise", tone: "accent", step: 2 },
  "pendente-aluno": { label: "Aguardando você", tone: "warning", step: 2 },
  deferido: { label: "Deferido", tone: "success", step: 3 },
  indeferido: { label: "Indeferido", tone: "danger", step: 3 },
};

const STEPS = ["Aberto", "Em análise", "Concluído"];

function stepColor(status: RequestStatus, state: "done" | "current" | "todo") {
  if (state === "done") return status === "indeferido" ? "bg-danger-600" : "bg-success-600";
  if (state === "current") return status === "pendente-aluno" ? "bg-warning-500" : "bg-accent-500";
  return "bg-line";
}

function RequestProgress({ status }: { status: RequestStatus }) {
  const { label, step } = STATUS[status];
  return (
    <ol className="flex items-center gap-2" aria-label={`Progresso: ${label}`}>
      {STEPS.map((name, i) => {
        const position = i + 1;
        const state = position < step || step === 3 ? "done" : position === step ? "current" : "todo";
        return (
          <li key={name} className="flex flex-1 items-center gap-2">
            <span className={cn("h-1.5 flex-1 rounded-full", stepColor(status, state))} />
            <span className="sr-only">
              {name}: {state === "done" ? "concluído" : state === "current" ? "etapa atual" : "pendente"}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function eventIcon(event: RequestEvent, latest: boolean): LucideIcon {
  const status = event.status.toLowerCase();
  if (status.includes("indeferido")) return XCircle;
  if (status.includes("deferido")) return CheckCircle2;
  if (status.includes("pendente")) return FileClock;
  return latest ? Clock : Circle;
}

function Timeline({ events }: { events: RequestEvent[] }) {
  return (
    <ol className="relative mt-4 space-y-5 border-l-2 border-line pl-6">
      {[...events].reverse().map((event, i) => {
        const EventIcon = eventIcon(event, i === 0);
        return (
          <li key={event.date + event.status} className="relative">
            <span className="absolute top-0.5 -left-[calc(1.5rem+9px)] grid size-4 place-items-center rounded-full bg-white">
              <EventIcon aria-hidden className={cn("size-4", i === 0 ? "text-accent-600" : "text-subtle")} />
            </span>
            <p className="text-sm font-semibold text-navy-900">
              {event.status} <span className="font-normal text-subtle">· {formatDate(event.date)}</span>
            </p>
            <p className="text-sm text-muted">{event.description}</p>
            <p className="text-xs text-subtle">{event.sector}</p>
          </li>
        );
      })}
    </ol>
  );
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs text-subtle">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export function RequestCard({ request }: { request: StudentRequest }) {
  const meta = STATUS[request.status];
  return (
    <Card className="p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-mono text-xs text-subtle">Protocolo {request.protocol}</p>
          <h3 className="mt-1 text-lg font-semibold text-navy-900">{request.title}</h3>
          <dl className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 text-sm sm:grid-cols-3">
            <Detail label="Aberto em">{formatDate(request.openedAt)}</Detail>
            <Detail label="Setor responsável">{request.sector}</Detail>
            <Detail label="Última atualização">{formatDate(request.updatedAt)}</Detail>
          </dl>
        </div>
        <Badge tone={meta.tone} className="self-start text-sm">
          {meta.label}
        </Badge>
      </div>
      <div className="mt-4">
        <RequestProgress status={request.status} />
      </div>
      <details className="group mt-4">
        <summary className="cursor-pointer list-none text-sm font-semibold text-accent-700 hover:underline [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">Ver histórico de movimentações ({request.history.length})</span>
          <span className="hidden group-open:inline">Ocultar histórico</span>
        </summary>
        <Timeline events={request.history} />
      </details>
      <p className="mt-4 border-t border-line pt-3 text-sm">
        <Link href={`/servicos/${request.serviceSlug}`} className="text-muted hover:text-navy-900 hover:underline">
          Como funciona este serviço →
        </Link>
      </p>
    </Card>
  );
}
