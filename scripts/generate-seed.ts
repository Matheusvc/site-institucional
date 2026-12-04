import { writeFileSync, mkdirSync } from "node:fs";
import { CATEGORIES } from "../src/content/categories";
import { SERVICES } from "../src/content/services";
import { CALENDAR_EVENTS } from "../src/content/calendar";
import { OPPORTUNITIES } from "../src/content/opportunities";

const q = (v: string | null | undefined) => (v == null ? "null" : `'${v.replace(/'/g, "''")}'`);
const json = (v: unknown) => `${q(JSON.stringify(v))}::jsonb`;

const lines: string[] = ["begin;", ""];

CATEGORIES.forEach((c, i) => {
  lines.push(
    `insert into public.categories (id, title, tagline, description, icon, position) values (${q(c.id)}, ${q(c.title)}, ${q(c.tagline)}, ${q(c.description)}, ${q(c.icon)}, ${i}) on conflict (id) do update set title = excluded.title, tagline = excluded.tagline, description = excluded.description, icon = excluded.icon, position = excluded.position;`,
  );
});
lines.push("");

for (const s of SERVICES) {
  lines.push(
    `insert into public.services (slug, title, category, content, status, published) values (${q(s.slug)}, ${q(s.title)}, ${q(s.category)}, ${json(s)}, ${q(s.status)}, true) on conflict (slug) do update set title = excluded.title, category = excluded.category, content = excluded.content, status = excluded.status;`,
  );
}
lines.push("");

for (const o of OPPORTUNITIES) {
  lines.push(
    `insert into public.opportunities (id, title, kind, description, url, source, date, status, published) values (${q(o.id)}, ${q(o.title)}, ${q(o.kind)}, ${q(o.description)}, ${q(o.url)}, ${q(o.source)}, ${q(o.date)}, ${q(o.status)}, true) on conflict (id) do nothing;`,
  );
}
lines.push("");

for (const e of CALENDAR_EVENTS) {
  lines.push(
    `insert into public.calendar_events (id, title, starts_on, ends_on, kind, description, source_url, published) values (${q(e.id)}, ${q(e.title)}, ${q(e.start)}, ${q(e.end)}, ${q(e.kind)}, ${q(e.description)}, ${q(e.source.url)}, true) on conflict (id) do nothing;`,
  );
}

lines.push("", "commit;", "");
mkdirSync("supabase", { recursive: true });
writeFileSync("supabase/seed.sql", lines.join("\n"), "utf8");
console.log(`seed.sql: ${CATEGORIES.length} categorias, ${SERVICES.length} serviços, ${OPPORTUNITIES.length} oportunidades, ${CALENDAR_EVENTS.length} eventos.`);
