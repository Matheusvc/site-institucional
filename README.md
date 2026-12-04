# MEU CEUMA 2.0 — Tudo o que você precisa durante sua vida acadêmica

Protótipo funcional de uma nova central do aluno da Universidade Ceuma: busca em linguagem natural, catálogo de serviços padronizado, central de atendimento guiada, área pessoal preparada para integração oficial e todo o conteúdo do portal atual reorganizado — sem descartar nenhum serviço.

> **Status:** protótipo de proposta, não é um canal oficial. Conteúdo levantado das páginas públicas em 03/12/2026; itens não confirmados aparecem com o selo **“Pendente de validação”**. Dados pessoais são **fictícios e identificados** até existir integração autorizada.

## Rodando localmente

```bash
npm install
npm run dev            # http://localhost:3000
```

Sem `.env.local` o portal roda em **modo demonstração** (catálogo estático + dados acadêmicos fictícios). Para ativar login e catálogo administrável, veja [Supabase](#supabase).

| Script | O que faz |
| --- | --- |
| `npm run dev` / `build` / `start` | Next.js 16 (Turbopack, Cache Components) |
| `npm run lint` · `npm run typecheck` | ESLint e TypeScript |
| `npm run test:search` | Avalia a busca com as perguntas reais do briefing (16 casos, top 3) |
| `npm run test:content` | Integridade do conteúdo (referências, rotas do inventário, campos obrigatórios) |
| `npm run test:db` | Roda migração + seed num Postgres local (PGlite) e testa as políticas RLS (20 casos) |
| `npm run db:seed-sql` | Gera `supabase/seed.sql` a partir de `src/content` |
| `npm run docs:inventory` | Gera `docs/02-inventario.md` a partir do inventário |

## Supabase

1. Crie um projeto e rode `supabase/migrations/0001_init.sql` e depois `supabase/seed.sql`.
2. Copie `.env.example` para `.env.local` e preencha URL e chave anon.
3. Em Auth → URL Configuration, adicione `<SITE_URL>/auth/callback`.
4. Promova um editor: `update profiles set role = 'admin' where id = '<uuid>';`

O login é **sem senha** (link mágico por e-mail). O portal **nunca solicita nem armazena** senhas do Portal do Aluno, AVA ou Pergamum.

## Estrutura

```
src/
  app/                 Rotas (App Router) — 11 seções do menu + busca, serviços, login
  components/          UI (design system), layout, busca, atendimento, cards
  content/             Conteúdo institucional versionado (fonte do seed)
    official.ts        URLs, canais, setores e fontes auditadas
    services/          ~50 serviços no padrão de 7 perguntas
    inventory.ts       Inventário da auditoria (93 itens)
  lib/
    domain/types.ts    Tipos de domínio
    search/            Motor de busca (normalização, sinônimos, fuzzy, ranking)
    repositories/      Acesso a dados (Supabase → fallback estático), com cache
    integrations/      WordPress (notícias) e provedor acadêmico (demo / oficial)
    auth/ supabase/ security/
  proxy.ts             Renovação de sessão
supabase/migrations/   Esquema + RLS
docs/                  Fases 1–11 (auditoria → entrega)
```

## Documentação

| # | Documento |
| --- | --- |
| 01 | [Auditoria](docs/01-auditoria.md) |
| 02 | [Inventário](docs/02-inventario.md) |
| 03 | [Arquitetura da informação e mapa do site](docs/03-arquitetura-informacao.md) |
| 04 | [Pesquisa UX, personas e fluxos](docs/04-ux-fluxos.md) |
| 05 | [Wireframes](docs/05-wireframes.md) |
| 06 | [Design system](docs/06-design-system.md) |
| 07 | [Arquitetura de software e integrações](docs/07-arquitetura-software.md) |
| 08 | [Segurança, privacidade e LGPD](docs/08-seguranca.md) |
| 09 | [Testes e acessibilidade](docs/09-testes.md) |
| 10 | [Entrega, pendências e próximos passos](docs/10-entrega.md) |
