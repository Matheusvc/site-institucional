"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CornerDownLeft, FileText, HelpCircle, LayoutGrid, Search, X } from "lucide-react";
import { search, type SearchHit } from "@/lib/search/engine";
import { getStaticIndex } from "@/lib/search/corpus";
import { cn } from "@/lib/utils";

const TYPE_META = {
  servico: { label: "Serviço", Icon: FileText },
  pergunta: { label: "Pergunta frequente", Icon: HelpCircle },
  pagina: { label: "Seção", Icon: LayoutGrid },
} as const;

interface Props {
  size?: "hero" | "compact";
  defaultValue?: string;
  autoFocus?: boolean;
  placeholder?: string;
  globalShortcut?: boolean;
}

export function SearchBox({ size = "hero", defaultValue = "", autoFocus, placeholder, globalShortcut }: Props) {
  const router = useRouter();
  const [query, setQuery] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const labelId = useId();

  const hits: SearchHit[] = useMemo(() => (query.trim().length >= 2 ? search(getStaticIndex(), query, 6) : []), [query]);

  useEffect(() => {
    if (!globalShortcut) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const typing = target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
      if ((e.key === "/" && !typing) || (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey))) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [globalShortcut]);

  const goToResults = () => {
    const q = query.trim();
    if (!q) return;
    setOpen(false);
    router.push(`/buscar?q=${encodeURIComponent(q.slice(0, 120))}`);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((i) => Math.min(i + 1, hits.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, -1));
    } else if (e.key === "Escape") {
      if (open) setOpen(false);
      else setQuery("");
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (active >= 0 && active < hits.length) {
        setOpen(false);
        router.push(hits[active].doc.href);
      } else goToResults();
    }
  };

  const hero = size === "hero";
  const showList = open && query.trim().length >= 2;
  const optionId = (i: number) => `${listId}-opt-${i}`;

  return (
    <div className="relative w-full" role="search">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          goToResults();
        }}
      >
        <label id={labelId} htmlFor={`${listId}-input`} className="sr-only">
          Pesquisar serviços, documentos e dúvidas
        </label>
        <div
          className={cn(
            "flex items-center gap-3 bg-white ring-1 ring-line transition focus-within:ring-2 focus-within:ring-accent-500",
            hero ? "rounded-2xl px-5 py-2 shadow-[var(--shadow-lift)]" : "rounded-xl px-3",
          )}
        >
          <Search aria-hidden className={cn("shrink-0 text-navy-700", hero ? "size-6" : "size-4")} />
          <input
            ref={inputRef}
            id={`${listId}-input`}
            type="search"
            role="combobox"
            aria-expanded={showList}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={showList && active >= 0 ? optionId(active) : undefined}
            autoComplete="off"
            maxLength={120}
            autoFocus={autoFocus}
            value={query}
            placeholder={placeholder ?? (hero ? "Ex.: quero trancar minha matrícula" : "Buscar no MEU CEUMA")}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
              setActive(-1);
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 150)}
            onKeyDown={onKeyDown}
            className={cn(
              "min-w-0 flex-1 bg-transparent text-ink placeholder:text-subtle focus:outline-none [&::-webkit-search-cancel-button]:hidden",
              hero ? "h-14 text-lg" : "h-10 text-sm",
            )}
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="rounded-full p-1 text-subtle hover:bg-navy-50 hover:text-navy-900"
            >
              <X aria-hidden className="size-4" />
              <span className="sr-only">Limpar busca</span>
            </button>
          )}
          {hero ? (
            <button type="submit" className="hidden h-11 items-center gap-2 rounded-xl bg-navy-900 px-5 text-sm font-semibold text-white hover:bg-navy-800 sm:inline-flex">
              Buscar <ArrowRight aria-hidden className="size-4" />
            </button>
          ) : (
            globalShortcut && (
              <kbd className="hidden rounded-md border border-line px-1.5 text-xs text-subtle lg:inline" aria-hidden>
                /
              </kbd>
            )
          )}
        </div>
      </form>

      <div
        className={cn(
          "absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-2xl bg-white text-left shadow-[var(--shadow-lift)] ring-1 ring-line",
          !showList && "hidden",
        )}
      >
        <ul id={listId} role="listbox" aria-labelledby={labelId} className="max-h-[60vh] overflow-y-auto py-2">
          {hits.map((hit, i) => {
            const meta = TYPE_META[hit.doc.type];
            return (
              <li
                key={hit.doc.id}
                id={optionId(i)}
                role="option"
                aria-selected={active === i}
                onMouseDown={(e) => {
                  e.preventDefault();
                  setOpen(false);
                  router.push(hit.doc.href);
                }}
                onMouseEnter={() => setActive(i)}
                className={cn("flex cursor-pointer items-start gap-3 px-4 py-3", active === i && "bg-navy-50")}
              >
                <meta.Icon aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-700" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-navy-900">{hit.doc.title}</p>
                  <p className="line-clamp-1 text-xs text-muted">
                    {meta.label}
                    {hit.doc.parentTitle ? ` · ${hit.doc.parentTitle}` : ""} — {hit.doc.description}
                  </p>
                </div>
              </li>
            );
          })}
          {hits.length === 0 && <li className="px-4 py-3 text-sm text-muted">Nenhuma sugestão. Pressione Enter para buscar em tudo.</li>}
          <li
            id={optionId(hits.length)}
            role="option"
            aria-selected={active === hits.length}
            onMouseDown={(e) => {
              e.preventDefault();
              goToResults();
            }}
            className={cn(
              "mt-1 flex cursor-pointer items-center gap-2 border-t border-line px-4 py-3 text-sm font-semibold text-accent-700",
              active === hits.length && "bg-navy-50",
            )}
          >
            <CornerDownLeft aria-hidden className="size-4" /> Ver todos os resultados para “{query.trim()}”
          </li>
        </ul>
      </div>
      <p aria-live="polite" className="sr-only">
        {showList ? `${hits.length} sugestões disponíveis` : ""}
      </p>
    </div>
  );
}
