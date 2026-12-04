# 06 — Design system (Fase 6)

Tokens em `src/app/globals.css` (Tailwind v4 `@theme`). Componentes em `src/components/ui` e `src/components`.

## Cor

O azul-marinho foi medido no próprio portal do aluno (`rgb(6, 21, 90)` = `#06155a`) para manter a identidade.

| Papel | Token | Hex | Uso |
| --- | --- | --- | --- |
| Marca / predominante | `navy-900` | `#06155a` | Hero, sidebar ativa, botões primários, títulos |
| Superfície | `white` / `canvas` | `#ffffff` / `#f6f8fc` | Cartões / fundo da página |
| Interação | `accent-600` / `accent-700` | `#1a62e0` / `#154fb8` | Links, foco, botões secundários |
| Texto | `ink` / `muted` / `subtle` | `#0f172a` / `#475569` / `#64748b` | Corpo / apoio / metadados |
| Sucesso | `success-*` | `#15803d` … | Verificado, deferido |
| Atenção | `warning-*` | `#a15c07` … | Pendente de validação, pendente do aluno |
| Erro | `danger-*` | `#b91c1c` … | Indeferido, link quebrado |

### Contraste (WCAG 2.2 AA — mínimo 4,5:1 para texto)

| Combinação | Razão |
| --- | --- |
| `navy-900` sobre branco (e branco sobre navy) | 16,63 : 1 |
| `ink` sobre branco | 17,85 : 1 |
| `muted` sobre branco / sobre `canvas` | 7,58 : 1 / 7,13 : 1 |
| `subtle` sobre branco | 4,76 : 1 |
| `accent-700` sobre branco (links) | 7,39 : 1 |
| `accent-600` sobre branco | 5,43 : 1 |
| `success-700` sobre `success-50` | 6,76 : 1 |
| `warning-700` sobre `warning-50` | 5,00 : 1 |
| `danger-700` sobre `danger-50` | 5,91 : 1 |

Cor nunca é o único sinal: status sempre tem texto e ícone.

## Tipografia

Inter (via `next/font`, auto-hospedada). Escala: 12 (metadados) · 14 (corpo de UI) · 16 (corpo de leitura) · 18–20 (subtítulos) · 24–30 (títulos de página) · 36–48 (hero). Peso 400/500/600/700.

## Forma e espaço

Raio de cartão 16 px (`--radius-card`), botões 12 px; sombras com tom azul-marinho (`--shadow-card`, `--shadow-lift`) em vez de cinza neutro; grade de 4 px; largura de leitura máx. 72 caracteres; alvos de toque ≥ 44 px.

## Componentes

| Componente | Arquivo | Observações |
| --- | --- | --- |
| Sidebar, header, rodapé, skip link | `layout/app-shell.tsx` | `aria-current` no item ativo |
| Menu mobile (sheet), notificações (dropdown) | `layout/header-widgets.tsx` | Radix Dialog / DropdownMenu |
| Busca (combobox) | `search/search-box.tsx` | ARIA 1.2 combobox, `/` e `Ctrl+K` |
| Botão | `ui/button.tsx` | variantes primary, accent, secondary, ghost, onDark, link |
| Card, Badge, ValidationBadge, Breadcrumbs, PageHeader, Section, Skeleton, EmptyState, Callout | `ui/primitives.tsx` | Callout: info, warning, demo |
| Accordion, Tabs | `ui/interactive.tsx` | Radix, navegação por teclado |
| Timeline, RequestCard, progresso | `requests.tsx` | status com texto |
| Filtros por chips | `filter-grid.tsx` | `aria-pressed` |
| Cartões de serviço, categoria, sistema, notícia | `cards.tsx` | |

## Para não parecer “dashboard genérico”

- Hero com textura e pergunta direta ao aluno, não KPIs.
- Linguagem do aluno nos títulos (“Quero…”, “Preciso…”).
- Selo de validação e fonte visíveis — a interface mostra de onde vem a informação.
- Sistemas oficiais com identidade própria (cartões com ↗), separados do conteúdo do portal.

## Marca

`layout/logo.tsx` usa o logotipo oficial da Universidade Ceuma (`public/brand/`):

- **Emblema** (louros + coluna) ao lado do nome “MEU CEUMA 2.0” no cabeçalho, na barra lateral e no menu mobile; também é o ícone da aba (`src/app/icon.png`).
- **Logotipo completo** (emblema + CEUMA UNIVERSIDADE) no rodapé.

Os PNGs foram recortados da imagem fornecida, com o fundo cinza removido. **Pendência:** a imagem original tem baixa resolução (logotipo com ~100 px); substituir pelo SVG oficial do Marketing para nitidez em telas de alta densidade.
