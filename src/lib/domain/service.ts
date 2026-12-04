import type { Service } from "./types";

export function studentNotes(service: Service): string[] {
  return (service.notes ?? []).filter((note) => !note.startsWith("Base:"));
}
