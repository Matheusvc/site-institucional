import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight, Award, BookOpenCheck, FileText, Info, type LucideIcon } from "lucide-react";
import { Container, PageHeader, Section } from "@/components/layout/page";
import { PersonalArea } from "@/components/personal/personal-area";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/feedback";
import { getAcademicProvider, type Enrollment, type Pending, type Subject } from "@/lib/integrations/academic";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Minha Vida Acadêmica" };

const GRADUATION_STEPS = [
  { title: "Atividades complementares", description: "Cumprir a carga horária exigida pelo curso.", href: "/servicos/atividades-complementares" },
  { title: "Ficha catalográfica e repositório", description: "Para TCC: gere a ficha e envie ao repositório.", href: "/servicos/ficha-catalografica" },
  { title: "Nada consta da biblioteca", description: "Sem livros ou débitos pendentes.", href: "/servicos/nada-consta-biblioteca" },
  { title: "Diploma digital", description: "Enviado por e-mail em até 120 dias; certidão vale 90 dias.", href: "/servicos/diploma-e-certidao" },
];

const SEVERITY_COLOR: Record<Pending["severity"], string> = {
  critico: "bg-danger-600",
  atencao: "bg-warning-500",
  info: "bg-accent-500",
};

function periodColor(period: number, current: number) {
  if (period < current) return "bg-navy-900 text-white";
  if (period === current) return "bg-accent-500 text-white";
  return "bg-navy-50 text-subtle";
}

function CourseSummary({ enrollment }: { enrollment: Enrollment }) {
  const progress = Math.round((enrollment.completedHours / enrollment.requiredHours) * 100);
  return (
    <Card className="p-6 lg:col-span-2">
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="success">Situação: {enrollment.status === "matriculado" ? "Matriculado" : enrollment.status}</Badge>
        <Badge tone="navy">Semestre {enrollment.semester}</Badge>
      </div>
      <h2 className="mt-3 text-2xl font-bold text-navy-900">{enrollment.course}</h2>
      <p className="text-sm text-muted">
        {enrollment.campus} · {enrollment.modality}
      </p>
      <div className="mt-6">
        <div className="flex items-end justify-between text-sm">
          <span className="font-semibold text-navy-900">
            {enrollment.currentPeriod}º de {enrollment.totalPeriods} períodos
          </span>
          <span className="text-muted">
            {enrollment.completedHours} h de {enrollment.requiredHours} h ({progress}%)
          </span>
        </div>
        <div
          className="mt-2 h-3 overflow-hidden rounded-full bg-navy-50"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progresso de carga horária do curso"
        >
          <div className="h-full rounded-full bg-gradient-to-r from-navy-700 to-accent-500" style={{ width: `${progress}%` }} />
        </div>
        <ol className="mt-3 flex justify-between" aria-hidden>
          {Array.from({ length: enrollment.totalPeriods }, (_, i) => (
            <li key={i} className={cn("grid size-6 place-items-center rounded-full text-[11px] font-bold", periodColor(i + 1, enrollment.currentPeriod))}>
              {i + 1}
            </li>
          ))}
        </ol>
      </div>
    </Card>
  );
}

function PendingList({ pendings }: { pendings: Pending[] }) {
  return (
    <Card className="p-6">
      <h2 className="flex items-center gap-2 font-semibold text-navy-900">
        <AlertTriangle aria-hidden className="size-4 text-warning-700" /> Pendências
      </h2>
      <ul className="mt-4 space-y-3">
        {pendings.map((pending) => (
          <li key={pending.id}>
            <Link href={`/servicos/${pending.serviceSlug}`} className="group block rounded-xl p-3 ring-1 ring-line hover:ring-accent-500">
              <span className="flex items-center gap-2">
                <span aria-hidden className={cn("size-2 rounded-full", SEVERITY_COLOR[pending.severity])} />
                <span className="text-sm font-semibold text-navy-900">{pending.title}</span>
              </span>
              <span className="mt-1 block text-xs text-muted">{pending.description}</span>
              <span className="sr-only">Nível: {pending.severity}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function SubjectRow({ subject }: { subject: Subject }) {
  const atRisk = subject.status === "risco";
  return (
    <tr>
      <th scope="row" className="px-5 py-4 font-normal">
        <span className="block font-semibold text-navy-900">{subject.name}</span>
        <span className="text-xs text-subtle">
          {subject.code} · {subject.modality}
        </span>
      </th>
      {subject.grades.map((grade) => (
        <td key={grade.label} className="px-3 py-4 text-center tabular-nums">
          {grade.value === null ? <span className="text-subtle">—</span> : grade.value.toFixed(1).replace(".", ",")}
        </td>
      ))}
      <td className="px-5 py-4">
        <div className="flex items-center gap-2">
          <div className="h-2 w-20 overflow-hidden rounded-full bg-navy-50" aria-hidden>
            <div className={cn("h-full", atRisk ? "bg-warning-500" : "bg-success-600")} style={{ width: `${subject.attendance}%` }} />
          </div>
          <span className="tabular-nums">{subject.attendance}%</span>
        </div>
        {subject.maxAbsences > 0 && (
          <span className="text-xs text-subtle">
            {subject.absences}/{subject.maxAbsences} faltas
          </span>
        )}
      </td>
      <td className="px-5 py-4">
        <Badge tone={atRisk ? "warning" : "accent"}>{atRisk ? "Atenção" : "Cursando"}</Badge>
      </td>
    </tr>
  );
}

function SubjectsTable({ subjects }: { subjects: Subject[] }) {
  const gradeLabels = subjects[0]?.grades.map((grade) => grade.label) ?? [];
  return (
    <Section id="disciplinas" title="Disciplinas matriculadas" description="Notas e frequência do semestre atual.">
      <Card className="overflow-x-auto">
        <table className="w-full min-w-[42rem] text-left text-sm">
          <caption className="sr-only">Disciplinas, notas e frequência</caption>
          <thead className="border-b border-line bg-canvas text-xs tracking-wide text-subtle uppercase">
            <tr>
              <th scope="col" className="px-5 py-3 font-semibold">Disciplina</th>
              {gradeLabels.map((label) => (
                <th key={label} scope="col" className="px-3 py-3 text-center font-semibold">
                  {label}
                </th>
              ))}
              <th scope="col" className="px-5 py-3 font-semibold">Frequência</th>
              <th scope="col" className="px-5 py-3 font-semibold">Situação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {subjects.map((subject) => (
              <SubjectRow key={subject.code} subject={subject} />
            ))}
          </tbody>
        </table>
      </Card>
      <p className="mt-3 flex items-center gap-2 text-xs text-muted">
        <Info aria-hidden className="size-3.5" /> Nota diferente da prova? Veja{" "}
        <Link href="/servicos/retificacao-e-registro-de-nota" className="font-semibold text-accent-700 hover:underline">
          Retificação e registro de nota
        </Link>
        .
      </p>
    </Section>
  );
}

function QuickCard({ icon: CardIcon, title, text, href }: { icon: LucideIcon; title: string; text: string; href: string }) {
  return (
    <Link href={href} className="group rounded-[var(--radius-card)] bg-white p-5 shadow-[var(--shadow-card)] ring-1 ring-line/70 hover:ring-accent-200">
      <CardIcon aria-hidden className="size-5 text-accent-700" />
      <span className="mt-3 block font-semibold text-navy-900">{title}</span>
      <span className="mt-1 block text-sm text-muted">{text}</span>
      <span className="mt-3 flex items-center gap-1 text-sm font-semibold text-accent-700">
        Abrir <ArrowRight aria-hidden className="size-4" />
      </span>
    </Link>
  );
}

function GraduationPath() {
  return (
    <Section id="conclusao" title="Rumo à conclusão do curso" description="O que costuma ser exigido para se formar. Confirme as regras do seu curso com a coordenação.">
      <Card className="grid divide-y divide-line md:grid-cols-4 md:divide-x md:divide-y-0">
        {GRADUATION_STEPS.map((step, i) => (
          <Link key={step.title} href={step.href} className="group p-5 hover:bg-navy-50/60">
            <span className="flex items-center gap-2 text-xs font-semibold text-accent-700">
              <Award aria-hidden className="size-4" /> Etapa {i + 1}
            </span>
            <span className="mt-2 block font-semibold text-navy-900 group-hover:underline">{step.title}</span>
            <span className="mt-1 block text-sm text-muted">{step.description}</span>
          </Link>
        ))}
      </Card>
    </Section>
  );
}

async function AcademicDashboard() {
  const provider = getAcademicProvider();
  const [enrollment, subjects, pendings] = await Promise.all([provider.getEnrollment("me"), provider.getSubjects("me"), provider.getPendings("me")]);
  const { done, required } = enrollment.complementaryHours;

  return (
    <>
      <div className="grid gap-4 lg:grid-cols-3">
        <CourseSummary enrollment={enrollment} />
        <PendingList pendings={pendings} />
      </div>
      <SubjectsTable subjects={subjects} />
      <div className="grid gap-6 md:grid-cols-3">
        <QuickCard icon={FileText} title="Histórico acadêmico" text="Disciplinas cursadas, notas e carga horária." href="/servicos/historico-escolar" />
        <QuickCard icon={BookOpenCheck} title="Atividades complementares" text={`${done} h de ${required} h registradas.`} href="/servicos/atividades-complementares" />
        <QuickCard icon={FileText} title="Documentos" text="Declarações, comprovante de vínculo e programas de disciplina." href="/documentos" />
      </div>
      <GraduationPath />
    </>
  );
}

function AreaSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Carregando sua área">
      <Skeleton className="h-16 w-full" />
      <div className="grid gap-4 lg:grid-cols-3">
        <Skeleton className="h-56 lg:col-span-2" />
        <Skeleton className="h-56" />
      </div>
      <Skeleton className="h-72 w-full" />
    </div>
  );
}

export default function AcademicLifePage() {
  return (
    <>
      <PageHeader title="Minha Vida Acadêmica" description={<p>Seu curso, notas, faltas e pendências.</p>} />
      <Container>
        <Suspense fallback={<AreaSkeleton />}>
          <PersonalArea>{() => <AcademicDashboard />}</PersonalArea>
        </Suspense>
      </Container>
    </>
  );
}
