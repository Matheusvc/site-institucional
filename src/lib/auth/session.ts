import "server-only";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

interface CurrentUser {
  id: string;
  email: string;
  firstName: string;
  role: "aluno" | "editor" | "admin";
}

export type SessionState =
  | { mode: "demo" }
  | { mode: "anonymous" }
  | { mode: "authenticated"; user: CurrentUser };

export async function getSession(): Promise<SessionState> {
  if (!isSupabaseConfigured) return { mode: "demo" };
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase!.auth.getUser();
  if (!data.user) return { mode: "anonymous" };

  const { data: profile } = await supabase!.from("profiles").select("full_name, role").eq("id", data.user.id).maybeSingle();
  const fullName: string = profile?.full_name ?? data.user.email?.split("@")[0] ?? "Estudante";
  return {
    mode: "authenticated",
    user: {
      id: data.user.id,
      email: data.user.email ?? "",
      firstName: fullName.split(" ")[0],
      role: profile?.role === "admin" || profile?.role === "editor" ? profile.role : "aluno",
    },
  };
}
