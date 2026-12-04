import { writeFileSync, mkdirSync } from "node:fs";
import { INVENTORY } from "../src/content/inventory";
import { AUDIT_DATE } from "../src/content/official";

const STATUS: Record<string, string> = {
  ok: "✅ OK",
  "erro-404": "❌ 404",
  "bloqueado-403": "⚠️ 403 (bloqueia robôs)",
  timeout: "⚠️ Tempo esgotado",
  "nao-verificado": "— Não verificado",
  "conteudo-vazio": "⚠️ Página sem conteúdo",
};

const cell = (v: string) => v.replace(/\|/g, "\\|").replace(/\n/g, " ");

const byCategory = new Map<string, typeof INVENTORY>();
for (const item of INVENTORY) {
  const list = byCategory.get(item.category) ?? [];
  list.push(item);
  byCategory.set(item.category, list);
}

const counts = INVENTORY.reduce<Record<string, number>>((acc, i) => ((acc[i.linkStatus] = (acc[i.linkStatus] ?? 0) + 1), acc), {});

const out: string[] = [
  "# 02 — Inventário de conteúdos e serviços",
  "",
  `> Gerado por \`npm run docs:inventory\` a partir de \`src/content/inventory.ts\`. Auditoria de ${AUDIT_DATE.split("-").reverse().join("/")}.`,
  "",
  `**${INVENTORY.length} itens** auditados em aluno.ceuma.br e www.extranet.ceuma.br/novoportal. Todos têm destino no MEU CEUMA 2.0 — nenhum serviço foi descartado.`,
  "",
  "| Status do link | Itens |",
  "| --- | ---: |",
  ...Object.entries(counts).map(([k, v]) => `| ${STATUS[k] ?? k} | ${v} |`),
  "",
];

for (const [category, items] of [...byCategory.entries()].sort(([a], [b]) => a.localeCompare(b, "pt-BR"))) {
  out.push(`## ${category}`, "", "| Nome | Tipo | Descrição | Público | Link | Status | Nova localização | Encontrado em |", "| --- | --- | --- | --- | --- | --- | --- | --- |");
  for (const i of items) {
    out.push(
      `| ${cell(i.name)} | ${i.kind} | ${cell(i.description)} | ${cell(i.audience)} | [abrir](${i.url}) | ${STATUS[i.linkStatus]} | \`${cell(i.newLocation)}\` | ${cell(i.foundAt)} |`,
    );
  }
  out.push("");
}

mkdirSync("docs", { recursive: true });
writeFileSync("docs/02-inventario.md", out.join("\n"), "utf8");
console.log(`docs/02-inventario.md: ${INVENTORY.length} itens em ${byCategory.size} categorias.`);
