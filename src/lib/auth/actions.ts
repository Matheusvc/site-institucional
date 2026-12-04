"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { clientIp } from "@/lib/security/client-ip";
import { rateLimit } from "@/lib/security/rate-limit";

export interface LoginState {
  status: "idle" | "sent" | "error";
  message?: string;
}

const emailSchema = z.email("Informe um e-mail válido.").max(254).toLowerCase();

export async function requestMagicLink(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = emailSchema.safeParse(formData.get("email"));
  if (!parsed.success) return { status: "error", message: parsed.error.issues[0]?.message };

  if (!rateLimit(`login:${clientIp(await headers())}`, 5, 10 * 60_000)) {
    return { status: "error", message: "Muitas tentativas. Aguarde alguns minutos." };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { status: "error", message: "Login indisponível no modo demonstração." };

  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const { error } = await supabase.auth.signInWithOtp({
    email: parsed.data,
    options: { emailRedirectTo: `${origin}/auth/callback`, shouldCreateUser: true },
  });
  if (error && error.status !== 400) return { status: "error", message: "Não foi possível enviar o link agora. Tente novamente." };
  return { status: "sent", message: "Se o e-mail for válido, você receberá um link de acesso em instantes." };
}

export async function signOut() {
  const supabase = await createSupabaseServerClient();
  await supabase?.auth.signOut();
  redirect("/");
}
