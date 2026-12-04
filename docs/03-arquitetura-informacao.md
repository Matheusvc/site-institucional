# 03 — Arquitetura da informação (Fase 3)

## Princípios

1. **Pela intenção, não pelo sistema.** O aluno pensa “quero trancar”, não “TOTVS RM → Secretaria → Requerimentos”. Cada serviço tem título em linguagem do aluno, palavras-chave, sinônimos e frases de intenção.
2. **Uma página por serviço, sempre no mesmo formato** (7 perguntas): O que é? · Quando preciso? · O que preciso? · Como faço? · Onde acesso? · Quem pode ajudar? · Perguntas frequentes.
3. **Nada some.** Todo item do portal antigo tem destino (coluna “Nova localização” do inventário).
4. **Sistemas oficiais continuam sendo a fonte da verdade.** O MEU CEUMA orienta e leva ao lugar certo; não substitui o Portal Educacional, AVA ou Pergamum.

## Mapa do site

```
/                                  Início — saudação, busca, mais usados, categorias, prazos, avisos
├── /vida-academica                Minha Vida Acadêmica (somente via integração autorizada; hoje: demo)
├── /servicos                      Central de Serviços (10 categorias)
│   ├── /servicos/categoria/[id]   matricula · financeiro · documentacao · requerimentos · provas ·
│   │                              coordenacao · biblioteca · tecnologia · atendimento · carreira
│   └── /servicos/[slug]           ~50 páginas de serviço no padrão de 7 perguntas
├── /financeiro                    Boletos, negociação, bolsas, FIES/PROUNI, IR, contratante (links oficiais)
├── /documentos                    Documentos e Requerimentos + Minhas Solicitações (#solicitacoes)
├── /biblioteca                    Acervo, Pergamum, virtual, repositório, ficha, tutoriais, avisos
├── /calendario                    Próximos prazos (só datas confirmadas) + PDFs oficiais 2026/2027
├── /atendimento                   Central de Atendimento: escolha o problema → orientação; FAQ pesquisável (#faq)
├── /oportunidades                 Estágios, programas, eventos, bolsas, intercâmbio (com filtros)
├── /noticias                      Notícias e comunicados (API do WordPress oficial, com filtros)
├── /institucional                 Universidade, graduação, ingresso, pós, políticas, trabalhe conosco
│   └── /institucional/mapa-do-site   Mapa do site (o inventário completo fica em docs/02)
├── /buscar?q=                     Resultados da busca inteligente
└── /entrar                        Login sem senha (link mágico)
```

## Menu principal (11 itens)

Início · Minha Vida Acadêmica · Serviços Acadêmicos · Financeiro · Documentos e Requerimentos · Biblioteca · Calendário Acadêmico · Atendimento · Oportunidades · Notícias e Comunicados · Institucional.

No desktop, barra lateral fixa com o menu e 4 atalhos de sistemas oficiais. No celular, menu em gaveta (dialog acessível). Busca fixa no cabeçalho em todas as páginas (atalhos `/` e `Ctrl+K`).

## Taxonomia da Central de Serviços

| Categoria | Exemplos |
| --- | --- |
| Matrícula e vínculo | Rematrícula, trancamento, desistência, reabertura, mudança de curso, transferência |
| Financeiro | Boleto, negociação, regularização, ressarcimento, IR, FIES, PROUNI, bolsas |
| Documentos | Histórico, declarações, diploma, programa de disciplinas, validação, carteira |
| Requerimentos acadêmicos | Aproveitamento, atividades complementares, dependência, férias |
| Provas, notas e frequência | Revisão de prova, retificação de nota/falta, segunda chamada, exercícios domiciliares |
| Coordenação e colegiado | Falar com coordenação, colegiado, regime especial |
| Biblioteca | Acervo, virtual, empréstimo, ficha, nada consta, repositório, senha |
| Tecnologia e acessos | Portal do Aluno, AVA, App, Wi-Fi |
| Atendimento e ouvidoria | Central de atendimento, Ouvidoria |
| Carreira e oportunidades | Estágio |

## Rotulagem

- Títulos de serviço como o aluno fala (“Trancamento de matrícula”, “Boleto e segunda via”).
- Categorias com frase de intenção (“Quero me matricular, trancar ou mudar de curso”).
- Selo só quando falta confirmação: serviços com regra não publicada pela Ceuma mostram **A confirmar** e indicam a Central de Atendimento. Conteúdo verificado não leva selo (a fonte oficial aparece no fim da página).
- Notas internas de validação (`pendingNotes`) ficam nos dados para a equipe e não aparecem para o aluno.
