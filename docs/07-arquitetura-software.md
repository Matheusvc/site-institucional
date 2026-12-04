# 07 — Arquitetura de software e integrações (Fases 7–9)

## Stack

Next.js 16 (App Router, Turbopack, Cache Components, PPR) · React 19 · TypeScript · Tailwind v4 · Radix UI (primitivos do shadcn/ui) · Lucide · Zod · Supabase (Postgres, Auth, RLS) · Vercel · GitHub Actions.

## Camadas

```
Apresentação     src/app/**            Rotas, metadados, Suspense, Server Components
Componentes      src/components/**     UI e design system (client só onde há interação)
Serviços         src/lib/search/**     Motor de busca (client + server)
Regras/domínio   src/lib/domain/**     Tipos e invariantes (Service, Category, Request…)
Repositórios     src/lib/repositories  services.ts, news.ts — cache ("use cache" + cacheTag)
Integrações      src/lib/integrations  wordpress.ts (notícias), academic.ts (dados do aluno)
Autenticação     src/lib/auth, proxy.ts  Sessão Supabase em cookie httpOnly
Banco            supabase/migrations   Esquema, RLS, auditoria editorial
Conteúdo         src/content/**        Seed versionado e fallback offline
```

Regra de dependência: apresentação → repositórios/integrações → banco/APIs. Componentes não acessam o banco diretamente.

## Catálogo administrável

- Fonte primária: tabela `services` (`content jsonb` no formato `Service`). Equipe com papel `editor`/`admin` edita via Supabase Studio ou um futuro painel; cada alteração é registrada em `catalog_audit`.
- `listServices()` usa `"use cache"` com `cacheLife("hours")` e `cacheTag("services")`. Ao publicar, chame `revalidateTag("services")` (Server Action do painel).
- Sem Supabase ou em caso de erro, cai no seed estático de `src/content` — o aluno nunca fica sem catálogo.

## Busca inteligente

Pipeline (`src/lib/search`):

1. **Normalização** — minúsculas, sem acentos, sem pontuação; stopwords do português.
2. **Stemming leve** — remove sufixos comuns (`trancamento`, `trancar` → `tranc`).
3. **Sinônimos** — 28 grupos (ex.: *vínculo ↔ matrícula ↔ situação acadêmica*, *boleto ↔ mensalidade ↔ pagamento*).
4. **Tolerância a erro** — Damerau-Levenshtein sobre palavras inteiras do índice (1 erro até 7 letras, 2 a partir de 8).
5. **Ranking** — campos ponderados (título 6, palavras-chave 5, intenções 4, categoria 2, resumo 2, …) × IDF, bônus de frase e multiplicador de cobertura; corte por limiar.
6. **Documentos indexados** — serviços, perguntas frequentes (link direto `#faq-n`), páginas, categorias e problemas da Central de Atendimento.

Roda no navegador (sugestões instantâneas, sem rede) e no servidor (`/buscar`, `GET /api/search?q=` com limite de 60 req/min por IP).

**Evolução semântica (preparada, não ativada):** adicionar `pgvector`, coluna `embedding vector(…)` em `services`, gerar embeddings no job de publicação e criar `match_services(query_embedding)`; combinar com o ranking léxico (busca híbrida). A função `search_services` (trigram + unaccent) já existe no banco como etapa intermediária.

## Integrações

| Sistema | Situação | Como |
| --- | --- | --- |
| WordPress institucional (notícias) | **Ativa**, somente leitura | `wp-json/wp/v2/posts`, timeout 6 s, HTML convertido em texto (sem `dangerouslySetInnerHTML`), fallback para snapshot; cache 1 h |
| Portal Educacional (TOTVS RM) — notas, frequência, financeiro, requerimentos | **Não integrado** (demo) | Interface `AcademicRecordsProvider` em `src/lib/integrations/academic.ts`. Implementar `totvsProvider` com credenciais **de serviço** emitidas pela TI da Ceuma (API oficial/SSO), nunca com a senha do aluno |
| Portal do Aluno, AVA, Pergamum, App, Central do Contratante, Calendly, WhatsApp | Links oficiais | Navegação direta; o MEU CEUMA não intermedia login |
| Pagamentos | **Fora do escopo** por decisão de segurança | Somente links para os canais oficiais; nenhum processamento financeiro |

### Contrato do provedor acadêmico

```ts
interface AcademicRecordsProvider {
  readonly kind: "demo" | "oficial";
  getEnrollment(userId): Promise<Enrollment | null>;
  getSubjects(userId): Promise<Subject[]>;
  getPendings(userId): Promise<Pending[]>;
  getRequests(userId): Promise<StudentRequest[]>;
}
```

Integração oficial recomendada: SSO institucional (OIDC/SAML) para vincular `profiles.academic_id` + API do RM chamada no servidor com token de serviço; os dados pessoais são lidos sob demanda e **não** replicados, exceto o espelho de solicitações (`requests`), gravado só pelo job com service role.

## Deploy

- Vercel: variáveis em Project → Settings → Environment Variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`). Preview deployments por PR.
- CI (`.github/workflows/ci.yml`): lint → teste da busca → build → typecheck → inventário sincronizado.
- `robots: noindex` enquanto for protótipo.
