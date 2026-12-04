import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { z } from "zod";
import { SERVICES } from "@/content/services";
import type { CategoryId, Service } from "@/lib/domain/types";
import { createSupabasePublicClient } from "@/lib/supabase/server";

const serviceRow = z.object({ slug: z.string(), content: z.record(z.string(), z.unknown()) });

export async function listServices(): Promise<Service[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("services");

  const supabase = createSupabasePublicClient();
  if (!supabase) return SERVICES;

  const { data, error } = await supabase.from("services").select("slug, content").eq("published", true).order("title");
  if (error || !data?.length) return SERVICES;
  return data
    .map((row) => serviceRow.safeParse(row))
    .filter((r) => r.success)
    .map((r) => ({ ...(r.data.content as unknown as Service), slug: r.data.slug }));
}

export async function getService(slug: string): Promise<Service | undefined> {
  const services = await listServices();
  return services.find((s) => s.slug === slug);
}

export async function listServicesByCategory(category: CategoryId): Promise<Service[]> {
  return (await listServices()).filter((s) => s.category === category);
}
