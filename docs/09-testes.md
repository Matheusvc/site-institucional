# 09 — Testes e acessibilidade (Fase 10)

Resultado da rodada de 03/12/2026.

## Automatizados

| Verificação | Comando | Resultado |
| --- | --- | --- |
| Lint | `npm run lint` | ✅ sem erros |
| Tipos | `npm run typecheck` | ✅ sem erros |
| Build de produção | `npm run build` | ✅ 81 páginas geradas (estáticas + PPR) |
| Qualidade da busca | `npm run test:search` | ✅ 16/16 perguntas com o serviço certo no top 3 |
| Integridade do conteúdo | `npm run test:content` | ✅ 50 serviços, 8 problemas, 93 itens de inventário; 0 referências quebradas |
| Banco e RLS | `npm run test:db` | ✅ 20/20 — migração e seed carregam; anônimo, aluno, editor e admin só fazem o permitido |
| Inventário sincronizado | `npm run docs:inventory` + `git diff` (CI) | ✅ |

A avaliação da busca cobre as 10 perguntas do briefing e 6 variações com erro de digitação e linguagem informal (“tranacmento”, “reprovei numa materia”, “paguei duas vezes”, “estou doente vou faltar”, “esqueci a senha da biblioteca”…).

## Funcionais (navegador)

| Cenário | Resultado |
| --- | --- |
| Varredura de links internos (87 páginas) | ✅ 0 links quebrados, 0 âncoras inexistentes |
| 21 rotas (inclui API, 404 e callback) | ✅ 200 / 404 / redirecionamento esperados |
| Cabeçalhos de segurança em todas as respostas | ✅ CSP presente; `frame-ancestors 'none'` bloqueia iframe (verificado) |
| Sugestões instantâneas com erro de digitação | ✅ “tranacmento” → Trancamento de matrícula |
| Atalho `/` foca a busca global | ✅ |
| Página de resultados com melhor resposta completa | ✅ (requisitos, documentos, passos, setor, link oficial, selo “A confirmar” quando aplicável) |
| Central de Atendimento com `?problema=` | ✅ abre o problema selecionado |
| Menu mobile (abre, fecha com Esc, foco volta ao botão) | ✅ |
| Modo demonstração rotulado em áreas pessoais | ✅ |

## Responsividade

Varredura de rolagem horizontal em 15 páginas, a 375 px (celular) e 1024 px (notebook pequeno com barra lateral). Foram encontrados e corrigidos 3 problemas:

1. Cartões de sistemas oficiais estouravam a largura no celular (`min-w-0` no item da grade).
2. Cartões de canais de atendimento em 4 colunas a 1024 px (e-mail longo) → 2 colunas até 1280 px.
3. Filtros da FAQ em rolagem horizontal → passam a quebrar linha (mais fáceis de alcançar com teclado e toque).

Depois das correções: 0 páginas com rolagem horizontal nas duas larguras.

## Acessibilidade (WCAG 2.2 AA)

Verificação automatizada nas 15 páginas: 1 `h1` por página, `lang="pt-BR"`, 0 links/botões sem nome acessível, 0 IDs duplicados, 0 campos sem rótulo.

Implementado por projeto: link “Pular para o conteúdo”; foco visível em todos os controles; `aria-current` no menu; combobox ARIA 1.2 na busca; Radix (Dialog, Dropdown, Accordion, Tabs) com teclado e foco gerenciados; status sempre com texto (não só cor); contraste ≥ 4,5:1 em todos os pares de texto (ver [06](06-design-system.md)); `prefers-reduced-motion` respeitado; alvos de toque ≥ 44 px; links externos anunciados (“abre em nova aba”).

## Revisão de 04/12/2026 — problemas encontrados e corrigidos

| Problema | Correção |
| --- | --- |
| `seed.sql` falharia: 4 links oficiais de oportunidades são `http://` ou internos, e o banco exigia `https://` | Restrição aceita `http(s)://` e caminhos internos; `test:content` aplica a mesma regra |
| Trava de papéis bloqueava até o admin no SQL Editor (o comando do README não teria efeito) e permitia que um editor se promovesse a admin | Trava vale só para requisições do navegador; lá, só admin muda papel |
| `search_services` (SQL) não retornava resultados | Troca de `similarity` por `word_similarity` com limiar 0,45 (aceita erro de digitação) |
| Links de notícias aceitavam `javascript:`/`data:` (o `z.url()` do Zod permite) | Só `https` em domínios `ceuma.br`; post inválido é descartado individualmente |
| Link mágico usava o cabeçalho `Origin` da requisição | Usa apenas `NEXT_PUBLIC_SITE_URL` |
| Busca com mais de 120 caracteres era rejeitada | Passa a ser truncada |
| Índice de busca do servidor era recriado a cada requisição | Reaproveitado enquanto o catálogo não muda |
| X/Twitter constava no inventário como “rodapé”, mas não estava lá | Adicionado ao rodapé |

## Ainda não coberto

- Teste com leitores de tela reais (NVDA, VoiceOver, TalkBack) e com alunos (teste de usabilidade moderado).
- Auditoria com axe-core/Lighthouse no CI.
- Testes E2E (Playwright) do login com Supabase real.
- Teste de carga do rate limit e das políticas RLS com dados reais.
