"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { Accordion } from "@/components/ui/accordion";
import { ChipGroup } from "@/components/ui/chip-group";
import { normalize, stems } from "@/lib/search/text";

const ALL = "todas";

export interface FaqEntry {
  question: string;
  answer: string;
  serviceTitle: string;
  serviceHref: string;
  category: string;
}

export function FaqSearch({ entries, categories }: { entries: FaqEntry[]; categories: { id: string; title: string }[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL);

  const results = useMemo(() => {
    const qStems = stems(query);
    return entries.filter((e) => {
      if (category !== ALL && e.category !== category) return false;
      if (!qStems.length) return true;
      const hay = new Set(stems(`${e.question} ${e.answer} ${e.serviceTitle}`));
      const nq = normalize(e.question);
      return qStems.every((s) => hay.has(s) || nq.includes(s));
    });
  }, [entries, query, category]);

  return (
    <div>
      <div className="flex flex-col gap-3">
        <label className="flex flex-1 items-center gap-2 rounded-xl bg-white px-4 ring-1 ring-line focus-within:ring-2 focus-within:ring-accent-500">
          <Search aria-hidden className="size-4 text-subtle" />
          <span className="sr-only">Pesquisar nas perguntas frequentes</span>
          <input
            type="search"
            value={query}
            maxLength={80}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Pesquisar nas perguntas frequentes"
            className="h-11 flex-1 bg-transparent text-sm focus:outline-none"
          />
        </label>
        <ChipGroup
          label="Filtrar por tema"
          options={[{ id: ALL, label: "Todas" }, ...categories.map(({ id, title }) => ({ id, label: title }))]}
          value={category}
          onChange={setCategory}
        />
      </div>
      <p role="status" className="mt-4 text-sm text-muted">
        {results.length} {results.length === 1 ? "pergunta encontrada" : "perguntas encontradas"}
      </p>
      <div className="mt-3">
        {results.length ? (
          <Accordion
            idPrefix="faq-central"
            items={results.map((e) => ({
              question: e.question,
              answer: <p>{e.answer}</p>,
              meta: (
                <Link href={e.serviceHref} className="font-semibold text-accent-700 hover:underline">
                  Ver o serviço: {e.serviceTitle} →
                </Link>
              ),
            }))}
          />
        ) : (
          <p className="rounded-xl bg-white p-6 text-center text-sm text-muted ring-1 ring-line">
            Nenhuma pergunta encontrada. Tente outra palavra ou use a busca principal.
          </p>
        )}
      </div>
    </div>
  );
}
