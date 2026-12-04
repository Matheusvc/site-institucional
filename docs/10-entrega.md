# 10 — Entrega, pendências e próximos passos (Fase 11)

## O que foi entregue

| Requisito do briefing | Onde |
| --- | --- |
| Auditoria e inventário completos (93 itens, com status de link e novo local) | [01](01-auditoria.md), [02](02-inventario.md) |
| Menu com 11 itens, sem perder serviços antigos | `src/content/navigation.ts`, coluna “Nova localização” |
| Início com saudação, busca, mais procurados, prazos, problemas comuns, avisos, sistemas, notificações | `/` (enxugado na revisão de 04/12 — ver [04](04-ux-fluxos.md)) |
| Busca inteligente em linguagem natural | `/buscar`, `src/lib/search`, `/api/search` |
| Páginas de serviço no padrão de 7 perguntas (~50) | `/servicos/[slug]` |
| Central de Serviços (10 categorias) | `/servicos` |
| Central de Atendimento (problema → orientação) + FAQ pesquisável | `/atendimento` |
| Minhas Solicitações (protocolo, linha do tempo, status) — demo identificada | `/documentos#solicitacoes` |
| Minha Vida Acadêmica só com integração autorizada — demo identificada | `/vida-academica` |
| Financeiro sem processamento fictício | `/financeiro` (links oficiais) |
| Biblioteca completa | `/biblioteca` |
| Oportunidades e Notícias com filtros (notícias ao vivo do site oficial) | `/oportunidades`, `/noticias` |
| Design system navy/branco/azul, Inter, componentes | [06](06-design-system.md) |
| Next.js 16, TypeScript, Tailwind, Radix/shadcn, Lucide, Supabase, RLS, CI | [07](07-arquitetura-software.md) |
| Segurança e LGPD; nenhuma senha de sistema externo | [08](08-seguranca.md) |
| Testes, responsividade e acessibilidade | [09](09-testes.md) |

## Pendências de validação institucional

Nada abaixo foi inventado; cada item aparece no portal com o selo **Pendente de validação**.

| # | Item | Quem valida |
| --- | --- | --- |
| 1 | Número oficial do WhatsApp — (61) 4042-5125 (portal do aluno) × (61) 4020-7525 (portal institucional) | Central de Atendimento |
| 2 | Segunda chamada de prova: procedimento, prazo e taxa | Secretaria / Coordenações |
| 3 | Negociação de débitos: canal e condições | Financeiro |
| 4 | Contatos e horários das coordenações de curso | Coordenações |
| 5 | Endereços e horários da Central presencial por campus | Central de Atendimento |
| 6 | Wi-Fi no campus (página oficial vazia) | TI |
| 7 | Carteira de acesso: prazo e custo da 2ª via | Secretaria |
| 8 | Estágio: lista completa de documentos | Central de Estágios |
| 9 | Ficha catalográfica: pedido via Pergamum ainda aceito? | Biblioteca |
| 10 | Datas do calendário 2027 além das já publicadas (o portal mostra o PDF oficial) | Secretaria |
| 11 | Logotipo oficial em vetor (SVG) — hoje é um PNG de baixa resolução | Comunicação |
| 12 | Link quebrado (404) e 8 páginas vazias no portal atual | Web / Comunicação |

## Próximos passos recomendados

1. **Validação de conteúdo** com os setores acima (2–3 semanas) e publicação pelo catálogo administrável.
2. **Teste com alunos** (5–8 por persona) usando as 10 tarefas do briefing; medir taxa de sucesso e tempo.
3. **Integração oficial**: SSO institucional + API do TOTVS RM via `AcademicRecordsProvider` (só com autorização da TI e do DPO).
4. **Painel editorial** para a equipe (CRUD do catálogo com revalidação por tag).
5. **Busca semântica** com pgvector (busca híbrida) e painel de “buscas sem resultado” para orientar novos conteúdos.
6. **Endurecimento para produção**: CSP com nonce, rate limit distribuído, axe-core no CI, testes E2E.
