import { z } from "zod";

const schema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.url().optional(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(20).optional(),
});

const parsed = schema.safeParse({
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || undefined,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || undefined,
});

export const supabaseEnv = parsed.success ? parsed.data : {};

export const isSupabaseConfigured = Boolean(supabaseEnv.NEXT_PUBLIC_SUPABASE_URL && supabaseEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY);
