# 01 — Auditoria (Fase 1)

**Data:** 03/12/2026 · **Escopo:** `https://aluno.ceuma.br/` e `https://www.extranet.ceuma.br/novoportal/` (menus, submenus, páginas internas, sistemas, PDFs, formulários, links externos).

**Método:** navegação manual de cada menu e rodapé, leitura do FAQ completo, verificação HTTP de cada link (GET + renderização no navegador) e leitura da API pública do WordPress institucional (`/ceuma-wordpress/wp-json/wp/v2/posts`) para notícias.

## Como o aluno encontra as coisas hoje

| Ponto | Situação atual | Efeito para o aluno |
| --- | --- | --- |
| Portal do aluno (aluno.ceuma.br) | Página de atalhos em grade: Área do Aluno, AVA, Rematrícula, Agendamento, WhatsApp, Biblioteca, App, Central do Contratante etc. | Bom para quem já sabe o nome do sistema; não responde “como faço X?”. |
| Respostas de processo | Concentradas em um FAQ longo (página única) no portal institucional. | Conteúdo rico, mas sem busca, sem passo a passo destacado e sem setor responsável claro. |
| Requerimentos | Feitos no Portal Educacional (TOTVS RM) → Secretaria → Requerimentos. | O aluno precisa saber o nome exato do requerimento. |
| Biblioteca | Sub-site com acervo (Pergamum), virtual, repositório, ficha catalográfica, tutoriais e avisos. | Bem documentada; espalhada em várias páginas. |
| Calendário | PDFs (2026 e 2027). | Não há visão de “próximos prazos”. |
| Notícias | WordPress institucional. | Misturam comunicados acadêmicos com marketing. |
| Atendimento | Call center, WhatsApp, e-mail, agendamento presencial, Ouvidoria. | Canais existem, mas o aluno não sabe qual usar para cada problema. |

## Achados técnicos

- **1 link quebrado (404):** `www.ceuma.br/portal/?page_id=3326`.
- **8 páginas sem conteúdo** (respondem 200 mas vazias): horários, Wi-Fi, manual do usuário, ISBN/ISSN, condições de oferta, extensão, produções técnicas, atalho do acervo.
- **4 links bloqueiam acesso automatizado (403)** — sites do MEC (validador de diploma, SisFIES, e-MEC). Abrem normalmente para pessoas.
- **1 timeout:** siteprouni.
- **Divergência de contato:** WhatsApp `(61) 4042-5125` no portal do aluno × `(61) 4020-7525` no portal institucional → marcado como pendente.

## Lacunas de conteúdo (não inventadas — marcadas “pendente”)

| Tema | O que falta |
| --- | --- |
| Segunda chamada de prova | Procedimento, prazo e taxa não constam no FAQ nem nas páginas auditadas. |
| Negociação de débitos | Canal oficial e condições (descontos, parcelamento). |
| Coordenações de curso | E-mails e horários de atendimento por curso. |
| Wi-Fi no campus | Página oficial vazia. |
| Endereços e horários da Central presencial | Não publicados de forma consolidada. |
| Carteira de acesso (2ª via) | Prazo e custo. |
| Estágio | Lista completa de documentos. |
| Ficha catalográfica | Se o pedido via Pergamum ainda vale além do gerador automático. |

O inventário completo, com status por link e novo local de cada item, está em [02-inventario.md](02-inventario.md) e também dentro do portal em **Institucional → Mapa do site e inventário**.
