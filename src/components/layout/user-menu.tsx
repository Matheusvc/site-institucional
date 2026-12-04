import Link from "next/link";
import { LogIn, LogOut, UserRound } from "lucide-react";
import { signOut } from "@/lib/auth/actions";
import { getSession } from "@/lib/auth/session";

export async function UserMenu() {
  const session = await getSession();

  if (session.mode !== "authenticated") {
    const EntryIcon = session.mode === "demo" ? UserRound : LogIn;
    return (
      <Link href="/entrar" className="inline-flex h-10 items-center gap-2 rounded-xl bg-navy-900 px-3 text-sm font-semibold text-white hover:bg-navy-800">
        <EntryIcon aria-hidden className="size-4" />
        <span className="hidden sm:inline">Entrar</span>
      </Link>
    );
  }

  const { firstName } = session.user;
  return (
    <div className="flex items-center gap-1">
      <Link href="/vida-academica" className="flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-navy-50">
        <span className="grid size-8 place-items-center rounded-full bg-navy-900 text-sm font-bold text-white" aria-hidden>
          {firstName.charAt(0).toUpperCase()}
        </span>
        <span className="hidden text-sm font-semibold text-navy-900 sm:inline">{firstName}</span>
      </Link>
      <form action={signOut}>
        <button type="submit" className="grid size-10 place-items-center rounded-xl text-muted hover:bg-navy-50 hover:text-navy-900">
          <LogOut aria-hidden className="size-4" />
          <span className="sr-only">Sair</span>
        </button>
      </form>
    </div>
  );
}
