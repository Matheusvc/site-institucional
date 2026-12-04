import { formatDate } from "@/lib/utils";
import { CALENDAR_EVENTS } from "./calendar";

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  href: string;
  tone: "prazo" | "comunicado";
  date: string;
}

export const NOTIFICATIONS: NotificationItem[] = [
  ...CALENDAR_EVENTS.map((event) => ({
    id: event.id,
    title: event.title,
    description: event.description ?? "",
    href: "/calendario",
    tone: "prazo" as const,
    date: event.end ? `${formatDate(event.start)} a ${formatDate(event.end)}` : `Até ${formatDate(event.start)}`,
  })),
  {
    id: "cal-2027",
    title: "Calendário Acadêmico 2027 publicado",
    description: "Consulte prazos de matrícula, provas e trancamento.",
    href: "/calendario",
    tone: "comunicado",
    date: formatDate("2026-11-11"),
  },
];
