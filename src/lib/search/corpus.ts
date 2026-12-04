import { CATEGORIES, CATEGORY_BY_ID } from "@/content/categories";
import { MAIN_NAV } from "@/content/navigation";
import { SERVICES } from "@/content/services";
import { PROBLEMS } from "@/content/problems";
import type { Service } from "@/lib/domain/types";
import { buildIndex, serviceToDocs, type SearchDoc, type SearchIndex } from "./engine";

export function buildCorpus(services: Service[] = SERVICES): SearchDoc[] {
  const docs: SearchDoc[] = services.flatMap((s) => serviceToDocs(s, CATEGORY_BY_ID[s.category].title));

  for (const item of MAIN_NAV.filter((n) => n.href !== "/")) {
    docs.push({
      id: `pagina:${item.href}`,
      type: "pagina",
      title: item.label,
      description: item.description,
      href: item.href,
      phrases: item.keywords,
      boost: 0.75,
      fields: [
        { text: item.label, weight: 4 },
        { text: item.keywords.join(" "), weight: 3 },
        { text: item.description, weight: 1 },
      ],
    });
  }

  for (const c of CATEGORIES) {
    docs.push({
      id: `categoria:${c.id}`,
      type: "pagina",
      title: c.title,
      description: c.description,
      href: `/servicos/categoria/${c.id}`,
      category: c.id,
      phrases: [c.tagline],
      boost: 0.6,
      fields: [
        { text: c.title, weight: 3 },
        { text: c.tagline, weight: 2 },
        { text: c.description, weight: 1 },
      ],
    });
  }

  for (const p of PROBLEMS) {
    docs.push({
      id: `problema:${p.id}`,
      type: "pagina",
      title: p.title,
      description: p.description,
      href: `/atendimento?problema=${p.id}`,
      phrases: [p.title],
      boost: 0.7,
      fields: [
        { text: p.title, weight: 3 },
        { text: p.description, weight: 2 },
        { text: [...p.causes, ...p.guidance].join(" "), weight: 0.8 },
      ],
    });
  }

  return docs;
}

let cached: SearchIndex | undefined;

export function getStaticIndex(): SearchIndex {
  cached ??= buildIndex(buildCorpus());
  return cached;
}
