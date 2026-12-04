import type { CategoryId, Service } from "@/lib/domain/types";
import { editDistance, normalize, stem, stems, tokenize } from "./text";
import { SYNONYM_GROUPS } from "./synonyms";

type SearchDocType = "servico" | "pergunta" | "pagina";

export interface SearchDoc {
  id: string;
  type: SearchDocType;
  title: string;
  description: string;
  href: string;
  category?: CategoryId;
  parentTitle?: string;
  fields: { text: string; weight: number }[];
  phrases: string[];
  boost?: number;
}

export interface SearchHit {
  doc: SearchDoc;
  score: number;
  matched: string[];
  corrected?: Record<string, string>;
}

interface IndexedDoc {
  doc: SearchDoc;
  terms: Map<string, number>;
  normalizedPhrases: string[];
}

export interface SearchIndex {
  docs: IndexedDoc[];
  idf: Map<string, number>;
  words: Map<string, string>;
}

const PHRASE_SYNONYMS = SYNONYM_GROUPS.map((group) => group.map(normalize));

export function buildIndex(docs: SearchDoc[]): SearchIndex {
  const words = new Map<string, string>();
  const indexed: IndexedDoc[] = docs.map((doc) => {
    const terms = new Map<string, number>();
    for (const field of doc.fields) {
      for (const word of tokenize(field.text)) {
        const s = stem(word);
        words.set(word, s);
        terms.set(s, Math.max(terms.get(s) ?? 0, field.weight));
      }
    }
    return { doc, terms, normalizedPhrases: doc.phrases.map(normalize).filter(Boolean) };
  });

  const df = new Map<string, number>();
  for (const d of indexed) for (const t of d.terms.keys()) df.set(t, (df.get(t) ?? 0) + 1);
  const n = indexed.length;
  const idf = new Map<string, number>();
  for (const [t, count] of df) idf.set(t, Math.log(1 + n / count));

  return { docs: indexed, idf, words };
}

interface QueryTerm {
  stem: string;
  weight: number;
  original: string;
}

function expandQuery(query: string, index: SearchIndex): { terms: QueryTerm[]; corrected: Record<string, string> } {
  const normalized = normalize(query);
  const base = tokenize(query);
  const terms: QueryTerm[] = [];
  const corrected: Record<string, string> = {};
  const seen = new Set<string>();

  const push = (s: string, weight: number, original: string) => {
    if (seen.has(s)) return;
    seen.add(s);
    terms.push({ stem: s, weight, original });
  };

  for (const token of base) {
    const s = stem(token);
    if (index.idf.has(s)) {
      push(s, 1, token);
      continue;
    }
    const max = token.length >= 8 ? 2 : token.length >= 4 ? 1 : 0;
    let best: string | undefined;
    let bestDist = max + 1;
    if (max > 0) {
      for (const word of index.words.keys()) {
        const dist = editDistance(token, word, max);
        if (dist < bestDist || (dist === bestDist && best && word.length < best.length)) {
          bestDist = dist;
          best = word;
        }
      }
    }
    if (best) {
      corrected[token] = best;
      push(index.words.get(best)!, 0.85, token);
    } else {
      push(s, 1, token);
    }
  }

  const padded = ` ${normalized} `;
  for (const group of PHRASE_SYNONYMS) {
    const hit = group.some((term) => padded.includes(` ${term} `) || terms.some((t) => stem(term) === t.stem));
    if (!hit) continue;
    for (const term of group) for (const s of stems(term)) push(s, 0.6, term);
  }

  return { terms, corrected };
}

export function search(index: SearchIndex, query: string, limit = 20): SearchHit[] {
  const normalized = normalize(query);
  if (normalized.length < 2) return [];
  const { terms, corrected } = expandQuery(query, index);
  const primary = terms.filter((t) => t.weight >= 0.85);
  if (terms.length === 0) return [];

  const hits: SearchHit[] = [];
  for (const d of index.docs) {
    let score = 0;
    const matched = new Set<string>();
    let primaryMatched = 0;

    for (const term of terms) {
      const fieldWeight = d.terms.get(term.stem);
      if (!fieldWeight) continue;
      score += fieldWeight * term.weight * (index.idf.get(term.stem) ?? 1);
      matched.add(term.original);
      if (term.weight >= 0.85) primaryMatched++;
    }

    for (const phrase of d.normalizedPhrases) {
      if (phrase.length > 3 && (normalized.includes(phrase) || phrase.includes(normalized))) {
        score += phrase.split(" ").length * 4;
      }
    }

    if (score <= 0) continue;
    const coverage = primary.length ? primaryMatched / primary.length : 0.5;
    score *= 0.5 + coverage;
    score *= d.doc.boost ?? 1;
    hits.push({ doc: d.doc, score, matched: [...matched], corrected });
  }

  hits.sort((a, b) => b.score - a.score);
  if (hits.length === 0) return [];
  const threshold = hits[0].score * 0.12;
  return hits.filter((h) => h.score >= threshold).slice(0, limit);
}

export function serviceToDocs(service: Service, categoryTitle: string): SearchDoc[] {
  const href = `/servicos/${service.slug}`;
  const docs: SearchDoc[] = [
    {
      id: `servico:${service.slug}`,
      type: "servico",
      title: service.title,
      description: service.summary,
      href,
      category: service.category,
      phrases: [...service.intents, ...service.keywords.filter((k) => k.includes(" "))],
      boost: service.popular ? 1.1 : 1,
      fields: [
        { text: service.title, weight: 6 },
        { text: service.keywords.join(" "), weight: 5 },
        { text: service.intents.join(" "), weight: 4 },
        { text: categoryTitle, weight: 2 },
        { text: service.summary, weight: 2 },
        { text: service.purpose, weight: 1.5 },
        { text: service.faq.map((f) => f.question).join(" "), weight: 1.5 },
        { text: [...service.whenToUse, ...service.steps].join(" "), weight: 1 },
      ],
    },
  ];
  service.faq.forEach((f, i) =>
    docs.push({
      id: `pergunta:${service.slug}:${i}`,
      type: "pergunta",
      title: f.question,
      description: f.answer,
      href: `${href}#faq-${i}`,
      category: service.category,
      parentTitle: service.title,
      phrases: [f.question],
      boost: 0.8,
      fields: [
        { text: f.question, weight: 4 },
        { text: f.answer, weight: 1.5 },
        { text: service.title, weight: 1 },
      ],
    }),
  );
  return docs;
}
