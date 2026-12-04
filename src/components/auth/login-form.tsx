"use client";

import { useActionState } from "react";
import { CheckCircle2, Loader2, Mail } from "lucide-react";
import { requestMagicLink, type LoginState } from "@/lib/auth/actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(requestMagicLink, { status: "idle" });

  if (state.status === "sent") {
    return (
      <div role="status" className="flex gap-3 rounded-xl bg-success-50 p-4 text-sm text-success-700">
        <CheckCircle2 aria-hidden className="size-5 shrink-0" />
        {state.message}
      </div>
    );
  }

  return (
    <form action={action} className="space-y-4" noValidate>
      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-navy-900">
          E-mail
        </label>
        <div className="mt-1.5 flex items-center gap-2 rounded-xl bg-white px-3 ring-1 ring-line focus-within:ring-2 focus-within:ring-accent-500">
          <Mail aria-hidden className="size-4 text-subtle" />
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            maxLength={254}
            aria-invalid={state.status === "error"}
            aria-describedby={state.status === "error" ? "email-erro" : "email-dica"}
            className="h-11 flex-1 bg-transparent text-sm focus:outline-none"
          />
        </div>
        {state.status === "error" ? (
          <p id="email-erro" role="alert" className="mt-1.5 text-sm text-danger-700">
            {state.message}
          </p>
        ) : (
          <p id="email-dica" className="mt-1.5 text-xs text-muted">
            Enviaremos um link de acesso. Nenhuma senha é necessária.
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-navy-900 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-60"
      >
        {pending && <Loader2 aria-hidden className="size-4 animate-spin" />}
        Receber link de acesso
      </button>
    </form>
  );
}
