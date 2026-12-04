import Link from "next/link";
import { SearchBox } from "@/components/search/search-box";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="text-sm font-semibold text-accent-700">Erro 404</p>
      <h1 className="mt-2 text-3xl font-bold text-navy-900">Não encontramos esta página</h1>
      <p className="mt-3 text-muted">O endereço pode ter mudado no novo portal. Pesquise o que você precisa:</p>
      <div className="mt-8 text-left">
        <SearchBox size="hero" />
      </div>
      <Link href="/" className="mt-8 inline-block text-sm font-semibold text-accent-700 hover:underline">
        Voltar ao início
      </Link>
    </div>
  );
}
