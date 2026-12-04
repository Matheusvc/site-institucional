import { existsSync } from "node:fs";
import { CATEGORIES } from "../src/content/categories";
import { SERVICES } from "../src/content/services";
import { CALENDAR_EVENTS } from "../src/content/calendar";
import { OPPORTUNITIES } from "../src/content/opportunities";
import { PROBLEMS } from "../src/content/problems";
import { INVENTORY } from "../src/content/inventory";
import { MAIN_NAV } from "../src/content/navigation";

const errors: string[] = [];
const warn: string[] = [];
const slugs = new Set(SERVICES.map((s) => s.slug));
const cats = new Set(CATEGORIES.map((c) => c.id));

const seen = new Set<string>();
for (const s of SERVICES) {
  if (seen.has(s.slug)) errors.push(`slug duplicado: ${s.slug}`);
  seen.add(s.slug);
}

for (const s of SERVICES) {
  const at = `serviço ${s.slug}`;
  if (!cats.has(s.category)) errors.push(`${at}: categoria inexistente ${s.category}`);
  for (const r of s.related ?? []) if (!slugs.has(r)) errors.push(`${at}: related inexistente ${r}`);
  if (!s.summary?.trim()) errors.push(`${at}: sem resumo`);
  if (!s.whenToUse?.length) errors.push(`${at}: sem "Quando preciso utilizar?"`);
  if (!s.steps?.length) errors.push(`${at}: sem "Como faço?"`);
  if (!s.links?.length) warn.push(`${at}: sem link (atendimento presencial)`);
  if (!s.responsible) errors.push(`${at}: sem "Quem pode me ajudar?"`);
  if (!s.sources?.length) errors.push(`${at}: sem fonte`);
  if (s.status === "pendente" && !s.pendingNotes?.length) errors.push(`${at}: pendente sem explicação`);
  for (const l of s.links) if (!/^https?:\/\//.test(l.url) && !l.url.startsWith("/")) errors.push(`${at}: link inválido ${l.url}`);
  if (s.links.some((l) => l.url.startsWith("http://"))) warn.push(`${at}: link http (sem TLS)`);
}

for (const p of PROBLEMS) for (const sl of p.serviceSlugs) if (!slugs.has(sl)) errors.push(`problema ${p.id}: serviço inexistente ${sl}`);

for (const o of OPPORTUNITIES) if (!/^(https?:\/\/|\/)/.test(o.url)) errors.push(`oportunidade ${o.id}: url inválida ${o.url}`);
for (const e of CALENDAR_EVENTS) if (!/^https?:\/\//.test(e.source.url)) errors.push(`evento ${e.id}: fonte inválida`);

const routeExists = (path: string) => {
  const clean = path.split(/[?#]/)[0];
  if (clean === "/") return true;
  const m = clean.match(/^\/servicos\/([a-z0-9-]+)$/);
  if (m && m[1] !== "categoria") return slugs.has(m[1]);
  const c = clean.match(/^\/servicos\/categoria\/([a-z0-9-]+)$/);
  if (c) return cats.has(c[1] as never);
  return existsSync(`src/app${clean}/page.tsx`);
};
for (const i of INVENTORY) {
  const paths = i.newLocation.match(/(?<![\w.])\/[a-z0-9\-/#?=]*/g) ?? [];
  if (!paths.length) warn.push(`inventário "${i.name}": nova localização sem rota (${i.newLocation})`);
  for (const p of paths) if (!routeExists(p)) errors.push(`inventário "${i.name}": rota inexistente ${p}`);
}
for (const n of MAIN_NAV) if (!routeExists(n.href)) errors.push(`menu: rota inexistente ${n.href}`);

console.log(`${SERVICES.length} serviços, ${PROBLEMS.length} problemas, ${INVENTORY.length} itens de inventário verificados.`);
warn.forEach((w) => console.log("aviso:", w));
errors.forEach((e) => console.error("ERRO:", e));
if (errors.length) process.exit(1);
console.log("Conteúdo íntegro.");
