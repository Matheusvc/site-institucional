import "server-only";
import { z } from "zod";
import { listServices } from "@/lib/repositories/services";
import { buildIndex, search, type SearchHit } from "./engine";
import { buildCorpus } from "./corpus";

const querySchema = z
  .string()
  .transform((q) => q.replace(/[\u0000-\u001f\u007f<>]/g, " ").trim().slice(0, 120));

let cached: { services: unknown; index: ReturnType<typeof buildIndex> } | null = null;

export async function searchServer(rawQuery: string, limit = 20): Promise<{ query: string; hits: SearchHit[] }> {
  const parsed = querySchema.safeParse(rawQuery);
  const query = parsed.success ? parsed.data : "";
  if (!query) return { query, hits: [] };
  const services = await listServices();
  if (cached?.services !== services) cached = { services, index: buildIndex(buildCorpus(services)) };
  return { query, hits: search(cached.index, query, limit) };
}
