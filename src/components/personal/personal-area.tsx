import Link from "next/link";
import { FlaskConical, Lock } from "lucide-react";
import { EmptyState } from "@/components/ui/feedback";
import { getSession, type SessionState } from "@/lib/auth/session";
import { getAcademicProvider } from "@/lib/integrations/academic";

function DemoLabel() {
  return (
    <p className="flex items-center gap-1.5 text-xs text-subtle">
      <FlaskConical aria-hidden className="size-3.5" /> Exemplo ilustrativo
    </p>
  );
}

export async function PersonalArea({ children }: { children: (session: SessionState) => React.ReactNode }) {
  const session = await getSession();
  if (session.mode === "anonymous") {
    return (
      <EmptyState
        icon={<Lock aria-hidden className="size-6" />}
        title="Entre para ver sua área pessoal"
        description="Suas informações acadêmicas são protegidas. Faça login com seu e-mail institucional."
        action={
          <Link href="/entrar" className="inline-flex h-11 items-center rounded-xl bg-navy-900 px-5 text-sm font-semibold text-white">
            Entrar
          </Link>
        }
      />
    );
  }
  return (
    <div className="space-y-8">
      {getAcademicProvider().kind === "demo" && <DemoLabel />}
      {children(session)}
    </div>
  );
}
