import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SystemCard } from "@/components/catalog/system-card";
import { ServiceList } from "@/components/catalog/service-card";
import { Container, Section, SectionLink } from "@/components/layout/page";
import { NewsHeadline } from "@/components/news/news-card";
import { SearchBox } from "@/components/search/search-box";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/feedback";
import { Icon } from "@/components/ui/icon";
import { SmartLink } from "@/components/ui/smart-link";
import { CALENDAR_DOCUMENTS, CALENDAR_EVENTS } from "@/content/calendar";
import { DAILY_SYSTEMS, MOST_WANTED_SERVICES, SEARCH_EXAMPLES, STUDENT_NEWS_CATEGORIES } from "@/content/home";
import { PROBLEMS } from "@/content/problems";
import { SYSTEMS } from "@/content/systems";
import { getSession } from "@/lib/auth/session";
import { listNews } from "@/lib/repositories/news";
import { listServices } from "@/lib/repositories/services";
import { formatDayMonth, pickBySlug } from "@/lib/utils";

const dailySystems = DAILY_SYSTEMS.map((id) => SYSTEMS.find((system) => system.id === id)).filter((system) => system !== undefined);
const currentCalendar = CALENDAR_DOCUMENTS[0];

async function Greeting() {
  const session = await getSession();
  return <>Olá{session.mode === "authenticated" ? `, ${session.user.firstName}` : ""}!</>;
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero-texture relative overflow-hidden bg-navy-900 text-white">
      <div className="mx-auto max-w-4xl px-4 pt-10 pb-16 sm:px-6 lg:px-8 lg:py-14">
        <h1 id="hero-title" className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl lg:text-5xl">
          <Suspense fallback="Olá!">
            <Greeting />
          </Suspense>{" "}
          <span className="text-navy-100">O que você precisa encontrar hoje?</span>
        </h1>
        <div className="mt-6">
          <SearchBox size="hero" />
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2" aria-label="Exemplos de busca">
          {SEARCH_EXAMPLES.map((example) => (
            <Link
              key={example}
              href={`/buscar?q=${encodeURIComponent(example)}`}
              className="rounded-full bg-white/10 px-3 py-1.5 text-sm text-white ring-1 ring-white/20 transition hover:bg-white/20"
            >
              {example}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function UpcomingDeadlines() {
  return (
    <Section id="prazos" title="Próximos prazos">
      <Card className="divide-y divide-line">
        {CALENDAR_EVENTS.map((event) => {
          const [day, ...month] = formatDayMonth(event.start).split(" ");
          return (
            <div key={event.id} className="flex items-center gap-3 p-3.5">
              <div className="w-12 shrink-0 rounded-lg bg-navy-900 py-1.5 text-center text-white">
                <span className="block text-base leading-none font-bold">{day}</span>
                <span className="mt-0.5 block text-[10px] uppercase">{month.join(" ")}</span>
              </div>
              <p className="text-sm font-medium text-navy-900">{event.title}</p>
            </div>
          );
        })}
        <div className="flex flex-wrap gap-x-4 gap-y-1 p-3.5 text-sm">
          <Link href="/calendario" className="font-semibold text-accent-700 hover:underline">
            Ver calendário
          </Link>
          {currentCalendar && (
            <SmartLink href={currentCalendar.url} className="text-accent-700 hover:underline">
              PDF {currentCalendar.label.replace(/\D+/g, "")}
            </SmartLink>
          )}
        </div>
      </Card>
    </Section>
  );
}

function CommonProblems() {
  return (
    <Section id="problemas" title="Tem um problema?" action={<SectionLink href="/atendimento">Atendimento <ArrowRight aria-hidden className="size-4" /></SectionLink>}>
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {PROBLEMS.map((problem) => (
          <li key={problem.id}>
            <Link
              href={`/atendimento?problema=${problem.id}`}
              className="flex h-full items-center gap-3 rounded-xl bg-white px-4 py-3 ring-1 ring-line transition hover:bg-navy-50 hover:ring-navy-200"
            >
              <Icon name={problem.icon} className="size-5 shrink-0 text-navy-600" />
              <span className="text-sm font-medium text-navy-900">{problem.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

async function StudentNews() {
  const { items } = await listNews();
  const relevant = items.filter((item) => STUDENT_NEWS_CATEGORIES.includes(item.category)).slice(0, 3);
  if (!relevant.length) return null;
  return (
    <Section id="avisos" title="Avisos para alunos" action={<SectionLink href="/noticias">Ver todos</SectionLink>}>
      <Card className="divide-y divide-line">
        {relevant.map((item) => (
          <NewsHeadline key={item.id} item={item} />
        ))}
      </Card>
    </Section>
  );
}

function NewsSkeleton() {
  return (
    <Card className="space-y-3 p-5">
      <Skeleton className="h-4 w-40" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-4/5" />
    </Card>
  );
}

export default async function HomePage() {
  const services = await listServices();
  const mostWanted = pickBySlug(services, MOST_WANTED_SERVICES);

  return (
    <>
      <Hero />
      <nav aria-label="Acesso rápido" className="mx-auto -mt-8 max-w-6xl px-4 sm:px-6 lg:hidden">
        <Card className="grid gap-2 p-3 sm:grid-cols-2">
          {dailySystems.map((system) => (
            <SystemCard key={system.id} system={system} compact />
          ))}
        </Card>
      </nav>
      <Container className="space-y-12 py-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_20rem]">
          <Section
            id="mais-procurados"
            title="Mais procurados"
            action={<SectionLink href="/servicos">Todos os serviços <ArrowRight aria-hidden className="size-4" /></SectionLink>}
          >
            <ServiceList services={mostWanted} compact />
          </Section>
          <UpcomingDeadlines />
        </div>
        <CommonProblems />
        <Suspense fallback={<NewsSkeleton />}>
          <StudentNews />
        </Suspense>
      </Container>
    </>
  );
}
