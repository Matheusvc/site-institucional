import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const TIME_ZONE = "America/Fortaleza";
const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

const fullDate = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", year: "numeric", timeZone: TIME_ZONE });
const dayMonth = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", timeZone: TIME_ZONE });

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function opensNewTab(href: string) {
  return /^https?:/.test(href);
}

export function isProtocolLink(href: string) {
  return /^(mailto|tel):/.test(href);
}

function toDate(iso: string) {
  return DATE_ONLY.test(iso) ? new Date(`${iso}T12:00:00-03:00`) : new Date(iso);
}

export function formatDate(iso: string) {
  return fullDate.format(toDate(iso)).replace(/\./g, "");
}

export function formatDayMonth(iso: string) {
  return dayMonth.format(toDate(iso)).replace(/\./g, "");
}

export function pickBySlug<T extends { slug: string }>(items: T[], slugs: string[]): T[] {
  return slugs.map((slug) => items.find((item) => item.slug === slug)).filter((item): item is T => item !== undefined);
}
