import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { LoginForm } from "@/components/auth/login-form";
import { Card } from "@/components/ui/card";
import { Callout } from "@/components/ui/feedback";
import { SmartLink } from "@/components/ui/smart-link";
import { URLS } from "@/content/official";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata: Metadata = { title: "Entrar" };

function DemoNotice() {
  return (
    <Callout tone="demo" title="Modo demonstração">
      O login ainda não está ativo neste protótipo. Você pode explorar{" "}
      <Link href="/vida-academica" className="font-semibold text-accent-700 underline">
        Minha Vida Acadêmica
      </Link>{" "}
      e{" "}
      <Link href="/documentos#solicitacoes" className="font-semibold text-accent-700 underline">
        Minhas Solicitações
      </Link>{" "}
      com dados fictícios.
    </Callout>
  );
}

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <Card className="p-7">
        <h1 className="text-2xl font-bold text-navy-900">Entrar no MEU CEUMA</h1>
        <p className="mt-1 text-sm text-muted">Acesse sua área pessoal e acompanhe suas solicitações.</p>
        <div className="mt-6">{isSupabaseConfigured ? <LoginForm /> : <DemoNotice />}</div>
        <div className="mt-6 flex gap-3 rounded-xl bg-navy-50 p-4 text-sm text-navy-900">
          <ShieldCheck aria-hidden className="size-5 shrink-0 text-success-600" />
          <p>
            <strong>Nunca digite aqui a senha do Portal do Aluno.</strong> O MEU CEUMA não solicita nem armazena senhas de sistemas
            acadêmicos. Para notas e boletos oficiais, use o{" "}
            <SmartLink href={URLS.portalAluno} className="font-semibold underline">
              Portal do Aluno
            </SmartLink>
            .
          </p>
        </div>
      </Card>
    </div>
  );
}
