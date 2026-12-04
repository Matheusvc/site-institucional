create extension if not exists pg_trgm;
create extension if not exists unaccent;

create type public.app_role as enum ('aluno', 'editor', 'admin');

create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  full_name   text check (char_length(full_name) <= 120),
  role        public.app_role not null default 'aluno',
  academic_id text unique,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, left(coalesce(new.raw_user_meta_data ->> 'full_name', ''), 120));
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create function public.user_role() returns public.app_role
language sql stable security definer set search_path = '' as $$
  select role from public.profiles where id = auth.uid()
$$;

create function public.is_staff() returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce(public.user_role() in ('editor', 'admin'), false)
$$;

create function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

create trigger profiles_touch before update on public.profiles
  for each row execute function public.touch_updated_at();

create function public.protect_profile_columns() returns trigger
language plpgsql set search_path = '' as $$
begin
  if current_user in ('anon', 'authenticated') and public.user_role() is distinct from 'admin' then
    new.role := old.role;
    new.academic_id := old.academic_id;
  end if;
  return new;
end $$;

create trigger profiles_protect before update on public.profiles
  for each row execute function public.protect_profile_columns();

create table public.categories (
  id          text primary key,
  title       text not null,
  tagline     text not null,
  description text not null,
  icon        text not null,
  position    int  not null default 0
);

create table public.services (
  slug        text primary key check (slug ~ '^[a-z0-9-]{3,80}$'),
  title       text not null,
  category    text not null references public.categories (id),
  content     jsonb not null,
  status      text not null default 'pendente' check (status in ('verificado', 'pendente')),
  published   boolean not null default false,
  search_text text generated always as (
    lower(title || ' ' || coalesce(content ->> 'summary', '') || ' ' || coalesce(content ->> 'keywords', ''))
  ) stored,
  updated_by  uuid references auth.users (id),
  updated_at  timestamptz not null default now()
);

create index services_category_idx on public.services (category) where published;
create index services_search_trgm on public.services using gin (search_text gin_trgm_ops);

create trigger services_touch before update on public.services
  for each row execute function public.touch_updated_at();

create table public.opportunities (
  id          text primary key,
  title       text not null,
  kind        text not null,
  description text not null,
  url         text not null check (url ~ '^(https?://|/)'),
  source      text not null,
  date        date,
  status      text not null default 'pendente' check (status in ('verificado', 'pendente')),
  published   boolean not null default false
);

create table public.calendar_events (
  id          text primary key,
  title       text not null,
  starts_on   date not null,
  ends_on     date,
  kind        text not null check (kind in ('prazo', 'aulas', 'evento', 'financeiro')),
  description text,
  source_url  text not null check (source_url ~ '^https?://'),
  published   boolean not null default false,
  check (ends_on is null or ends_on >= starts_on)
);

create table public.catalog_audit (
  id         bigint generated always as identity primary key,
  table_name text not null,
  row_key    text not null,
  action     text not null,
  actor      uuid,
  at         timestamptz not null default now(),
  old_row    jsonb,
  new_row    jsonb
);

create function public.audit_catalog() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.catalog_audit (table_name, row_key, action, actor, old_row, new_row)
  values (
    tg_table_name,
    coalesce(to_jsonb(new) ->> 'slug', to_jsonb(new) ->> 'id', to_jsonb(old) ->> 'slug', to_jsonb(old) ->> 'id'),
    tg_op, auth.uid(),
    case when tg_op <> 'INSERT' then to_jsonb(old) end,
    case when tg_op <> 'DELETE' then to_jsonb(new) end
  );
  return coalesce(new, old);
end $$;

create trigger services_audit after insert or update or delete on public.services
  for each row execute function public.audit_catalog();
create trigger opportunities_audit after insert or update or delete on public.opportunities
  for each row execute function public.audit_catalog();
create trigger calendar_audit after insert or update or delete on public.calendar_events
  for each row execute function public.audit_catalog();

create table public.requests (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users (id) on delete cascade,
  protocol    text not null,
  service     text references public.services (slug),
  title       text not null,
  status      text not null check (status in ('aberto', 'em-analise', 'pendente-aluno', 'deferido', 'indeferido')),
  opened_at   timestamptz not null,
  updated_at  timestamptz not null default now(),
  source      text not null default 'integracao-oficial',
  unique (user_id, protocol)
);

create table public.request_events (
  id          bigint generated always as identity primary key,
  request_id  uuid not null references public.requests (id) on delete cascade,
  at          timestamptz not null,
  label       text not null,
  detail      text
);

create index requests_user_idx on public.requests (user_id, opened_at desc);
create index request_events_req_idx on public.request_events (request_id, at);

alter table public.profiles        enable row level security;
alter table public.categories      enable row level security;
alter table public.services        enable row level security;
alter table public.opportunities   enable row level security;
alter table public.calendar_events enable row level security;
alter table public.catalog_audit   enable row level security;
alter table public.requests        enable row level security;
alter table public.request_events  enable row level security;

create policy profiles_select_own on public.profiles for select
  using (id = auth.uid() or public.is_staff());
create policy profiles_update_own on public.profiles for update
  using (id = auth.uid()) with check (id = auth.uid());
create policy profiles_admin_update on public.profiles for update
  using (public.user_role() = 'admin');

create policy categories_read on public.categories for select using (true);
create policy categories_write on public.categories for all
  using (public.is_staff()) with check (public.is_staff());

create policy services_read on public.services for select
  using (published or public.is_staff());
create policy services_write on public.services for all
  using (public.is_staff()) with check (public.is_staff());

create policy opportunities_read on public.opportunities for select
  using (published or public.is_staff());
create policy opportunities_write on public.opportunities for all
  using (public.is_staff()) with check (public.is_staff());

create policy calendar_read on public.calendar_events for select
  using (published or public.is_staff());
create policy calendar_write on public.calendar_events for all
  using (public.is_staff()) with check (public.is_staff());

create policy audit_read on public.catalog_audit for select
  using (public.user_role() = 'admin');

create policy requests_select_own on public.requests for select
  using (user_id = auth.uid());
create policy request_events_select_own on public.request_events for select
  using (exists (select 1 from public.requests r where r.id = request_id and r.user_id = auth.uid()));

revoke all on public.profiles, public.requests, public.request_events, public.catalog_audit from anon;
grant select on public.categories, public.services, public.opportunities, public.calendar_events to anon;

create function public.search_services(q text, max_results int default 10)
returns table (slug text, title text, category text, score real)
language sql stable set search_path = public, extensions as $$
  select s.slug, s.title, s.category,
         word_similarity(unaccent(lower(q)), unaccent(s.search_text)) as score
  from public.services s
  where s.published
    and word_similarity(unaccent(lower(q)), unaccent(s.search_text)) >= 0.45
  order by score desc
  limit least(greatest(max_results, 1), 25)
$$;
