# 04 — Pesquisa UX, personas e fluxos (Fase 4)

> As personas abaixo são **hipóteses de trabalho** construídas a partir da auditoria (perguntas do FAQ oficial e atalhos mais destacados). Devem ser validadas com entrevistas e dados de uso reais antes do lançamento.

## Personas provisórias

| Persona | Contexto | Necessidade principal | Dor atual |
| --- | --- | --- | --- |
| **Calouro(a)** | 1º período, ainda não conhece os sistemas | Entender onde fica cada coisa (AVA, portal, biblioteca) | Muitos sistemas com nomes técnicos |
| **Veterano(a) com pendência** | Precisa de documento, revisão de nota ou negociação | Saber o passo a passo e prazo | Resposta enterrada em FAQ longo |
| **Aluno(a) trabalhador(a) / EaD** | Pouco tempo, usa o celular | Resolver sem ir ao campus | Não sabe qual canal atende o quê |
| **Formando(a)** | TCC, colação, diploma | Ficha catalográfica, nada consta, diploma | Etapas espalhadas entre biblioteca e secretaria |
| **Responsável financeiro** | Paga a mensalidade | Boletos, IR, troca de contratante | Central do Contratante separada |

## Tarefas-chave (do briefing) e onde se resolvem

| Pergunta do aluno | Caminho no MEU CEUMA 2.0 |
| --- | --- |
| Quero trancar minha matrícula | Busca → melhor resposta → `/servicos/trancamento-de-matricula` |
| Como mudo de curso? | Busca → `/servicos/mudanca-de-curso` |
| Onde vejo minhas notas? | Busca → Portal do Aluno / Minha Vida Acadêmica |
| Declaração de vínculo | Busca (sinônimo) → `/servicos/declaracao-de-situacao-academica` |
| Segunda chamada | Busca → `/servicos/segunda-chamada` (pendente, com canal de orientação) |
| Negociar mensalidade | Busca → `/servicos/negociacao-de-debitos` |
| Histórico | Busca → `/servicos/historico-escolar` |
| Livros da biblioteca | Busca → `/servicos/pesquisa-ao-acervo` |
| Ficha catalográfica | Busca → `/servicos/ficha-catalografica` |
| Falar com coordenador | Busca → `/servicos/falar-com-coordenacao` |

Todas são verificadas automaticamente por `npm run test:search` (incluindo erros de digitação e linguagem informal).

## Fluxos principais

### 1. “Eu sei o que quero” — busca
```
Início → digita (“quero trancar”) → sugestões instantâneas (client)
  ├─ Enter → /buscar?q= → Melhor resposta (o que é, para que serve, requisitos,
  │          documentos, passos, setor, link oficial) + outros serviços + perguntas relacionadas
  └─ clica sugestão → página do serviço (7 seções) → “Onde acesso?” → sistema oficial
```

### 2. “Tenho um problema e não sei o nome” — Central de Atendimento
```
/atendimento → escolhe o problema (8 situações) → causas comuns → orientações →
procedimentos (links para serviços) → setor responsável → canal (telefone, WhatsApp,
e-mail, agendamento) → se não resolveu: Ouvidoria
```

### 3. “Quero ver por assunto” — Central de Serviços
```
/servicos → 10 categorias → lista de serviços da categoria → página do serviço
```

### 4. Acompanhar um pedido — Minhas Solicitações
```
Login → /documentos#solicitacoes → cartões por protocolo com status (aberto, em análise,
pendente do aluno, deferido, indeferido), barra de progresso e linha do tempo
(hoje: dados de demonstração identificados)
```

## Decisões de UX

- **Busca como protagonista**: a pergunta “Olá! O que você precisa encontrar hoje?” ocupa o hero.
- **Sempre um próximo passo**: toda página de serviço termina em link oficial e setor responsável.
- **Honestidade sobre lacunas**: quando falta informação oficial, a página diz isso e aponta o canal para confirmar — em vez de inventar.
- **Links externos explícitos**: ícone ↗ e texto para leitor de tela “(abre em nova aba)”.

## Revisão “pensando como estudante” (04/12/2026)

Cada página foi relida com a pergunta “o aluno precisa disto para resolver a dúvida dele?”. O que não passou foi cortado ou recolhido — nenhum link oficial foi removido (`inventory.ts` continua apontando cada item para uma página que o contém).

- **Linguagem**: saiu o vocabulário de auditoria (“pendente de validação”, “páginas auditadas”, “validação institucional”, nomes de tabelas). Ficou “A confirmar” + “confirme na Central de Atendimento”.
- **Cabeçalhos**: sem rótulo acima do título (repetia o breadcrumb); descrições de uma linha.
- **Início**: busca + 4 exemplos, atalhos do dia a dia (só no celular; no desktop já estão na barra lateral), 6 serviços mais procurados, próximos prazos, problemas comuns e 3 avisos para alunos.
- **Página de serviço**: coluna única com as 7 perguntas; requisitos e documentos juntos; passo a passo numerado; “Bom saber”; “Veja também”; uma linha de fonte no fim.
- **Cartões de serviço**: linha clicável (ícone, nome, uma frase), sem botão “Entender e acessar”.
- **Seções**: Financeiro (vencimento + botão para boletos), Documentos (documentos → requerimentos → minhas solicitações), Biblioteca (Pergamum, regras, contato; manuais recolhidos), Atendimento (“O que aconteceu?” → canais → perguntas), Institucional (3 grupos úteis + “Outros links” recolhido), Mapa do site (só o mapa).
