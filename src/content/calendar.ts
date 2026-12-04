import type { CalendarEvent } from "@/lib/domain/types";
import { SOURCES, URLS } from "./official";

export const CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: "ferias-solicitacao",
    title: "Prazo para solicitar disciplinas de férias",
    start: "2027-01-02",
    kind: "prazo",
    description: "Solicitação pelo Portal do Aluno.",
    source: SOURCES.feriasJan2027,
  },
  {
    id: "ferias-aulas",
    title: "Aulas das disciplinas de férias",
    start: "2027-01-04",
    end: "2027-01-30",
    kind: "aulas",
    description: "Via AVA, com práticas e provas presenciais (Medicina 100% presencial).",
    source: SOURCES.feriasJan2027,
  },
];

export const CALENDAR_DOCUMENTS = [
  { label: "Calendário Acadêmico 2027", url: URLS.calendario2027, published: "2026-11-11" },
  { label: "Calendário Acadêmico 2026", url: URLS.calendario2026, published: "2026-01" },
];

export const CALENDAR_TOPICS = [
  { label: "Rematrícula", slug: "rematricula" },
  { label: "Trancamento de matrícula", slug: "trancamento-de-matricula" },
  { label: "Reabertura de matrícula", slug: "reabertura-e-reingresso" },
  { label: "Solicitação de dependência e adaptação", slug: "dependencia-e-adaptacao" },
  { label: "Depósito de atividades complementares", slug: "atividades-complementares" },
  { label: "Revisão, retificação e registro de notas", slug: "revisao-de-prova" },
];
