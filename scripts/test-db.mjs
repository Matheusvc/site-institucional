import { PGlite } from "@electric-sql/pglite";
import { pg_trgm } from "@electric-sql/pglite/contrib/pg_trgm";
import { unaccent } from "@electric-sql/pglite/contrib/unaccent";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.argv[2] ?? ".";
const db = new PGlite({ extensions: { pg_trgm, unaccent } });

await db.exec(`
  create role anon nologin; create role authenticated nologin;
  grant usage on schema public to anon, authenticated;
  alter default privileges in schema public grant all on tables to anon, authenticated;
  alter default privileges in schema public grant all on sequences to anon, authenticated;
  alter default privileges in schema public grant execute on functions to anon, authenticated;
  create schema auth; grant usage on schema auth to anon, authenticated;
  create table auth.users (id uuid primary key, email text, raw_user_meta_data jsonb default '{}');
  create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.sub', true), '')::uuid $$;
  grant execute on function auth.uid() to anon, authenticated;
`);

const run = async (label, sql) => {
  try { await db.exec(sql); console.log("✔", label); }
  catch (e) { console.log("✘", label, "→", e.message); process.exitCode = 1; }
};
await run("migração 0001_init.sql", readFileSync(join(root, "supabase/migrations/0001_init.sql"), "utf8"));
await run("seed.sql", readFileSync(join(root, "supabase/seed.sql"), "utf8"));

const A = "11111111-1111-1111-1111-111111111111", B = "22222222-2222-2222-2222-222222222222";
await run("usuários + solicitações de teste", `
  insert into auth.users (id, email, raw_user_meta_data) values ('${A}', 'a@x', '{"full_name":"Ana Teste"}'), ('${B}', 'b@x', '{}');
  insert into public.requests (user_id, protocol, title, status, opened_at) values
    ('${A}', 'P-A', 'Pedido de A', 'aberto', now()), ('${B}', 'P-B', 'Pedido de B', 'deferido', now());
  insert into public.request_events (request_id, at, label) select id, now(), 'Aberto' from public.requests;
  update public.services set published = false where slug = 'wifi-no-campus';
`);

const as = async (role, uid, sql) => {
  await db.exec(`set role ${role}; select set_config('request.jwt.sub', '${uid ?? ""}', false);`);
  try { return (await db.query(sql)).rows; } catch (e) { return { error: e.message }; } finally { await db.exec("reset role;"); }
};
const check = (label, ok, detail) => { console.log(ok ? "✔" : "✘", label, ok ? "" : JSON.stringify(detail)); if (!ok) process.exitCode = 1; };

let r = await as("anon", null, "select count(*)::int n from public.services");
check("anon vê só serviços publicados (49 de 50)", r[0]?.n === 49, r);
r = await as("anon", null, "select * from public.profiles");
check("anon não lê perfis", "error" in r, r);
r = await as("anon", null, "select * from public.requests");
check("anon não lê solicitações", "error" in r, r);
r = await as("anon", null, "insert into public.services (slug,title,category,content) values ('hack-x','x','matricula','{}')");
check("anon não escreve no catálogo", "error" in r, r);

r = await as("authenticated", A, "select protocol from public.requests");
check("aluno A vê só a própria solicitação", r.length === 1 && r[0].protocol === "P-A", r);
r = await as("authenticated", A, "select count(*)::int n from public.request_events");
check("aluno A vê só os próprios eventos", r[0]?.n === 1, r);
r = await as("authenticated", A, "select full_name, role from public.profiles");
check("perfil criado pelo trigger e só o próprio é visível", r.length === 1 && r[0].full_name === "Ana Teste" && r[0].role === "aluno", r);
await as("authenticated", A, "update public.profiles set role = 'admin', full_name = 'Ana Atualizada'");
r = await db.query(`select full_name, role from public.profiles where id = '${A}'`);
check("aluno não se promove a admin, mas edita o nome", r.rows[0].role === "aluno" && r.rows[0].full_name === "Ana Atualizada", r.rows);
r = await as("authenticated", A, "update public.services set title = 'x' where slug = 'rematricula' returning slug");
check("aluno não edita o catálogo", Array.isArray(r) && r.length === 0, r);
r = await as("authenticated", A, "insert into public.requests (user_id, protocol, title, status, opened_at) values (auth.uid(), 'FAKE', 'x', 'deferido', now())");
check("aluno não cria solicitação pelo navegador", "error" in r, r);
r = await as("authenticated", A, "select * from public.catalog_audit");
check("aluno não lê auditoria", Array.isArray(r) && r.length === 0, r);

await db.exec(`update public.profiles set role = 'editor' where id = '${B}'`);
r = await as("authenticated", B, "update public.services set title = 'Rematrícula' where slug = 'rematricula' returning slug");
check("editor edita o catálogo", Array.isArray(r) && r.length === 1, r);
r = await as("authenticated", B, "select count(*)::int n from public.services");
check("editor vê também o não publicado (50)", r[0]?.n === 50, r);
r = await db.query("select count(*)::int n from public.catalog_audit where actor is not null");
check("alteração do editor registrada na auditoria", r.rows[0].n >= 1, r.rows);

r = await as("anon", null, "select slug from public.search_services('historico escolar', 3)");
check("search_services encontra histórico", Array.isArray(r) && r.some((x) => x.slug === "historico-escolar"), r);
r = await as("anon", null, "select slug from public.search_services('tranacmento', 3)");
check("search_services tolera erro de digitação", Array.isArray(r) && r.some((x) => x.slug === "trancamento-de-matricula"), r);
r = await as("authenticated", B, "update public.profiles set role = 'admin' where id = auth.uid() returning role");
check("editor não se promove a admin", Array.isArray(r) && r[0]?.role === "editor", r);
