# 05 — Wireframes (Fase 5)

Wireframes de baixa fidelidade das telas-chave. A alta fidelidade é o próprio protótipo (`npm run dev`).

## Shell (desktop ≥ 1024 px)

```
┌───────────────┬──────────────────────────────────────────────────────────┐
│ [logo]        │ [🔍 Buscar serviços, documentos…  / ]     [🔔] [Entrar]  │
│               ├──────────────────────────────────────────────────────────┤
│ ▸ Início      │                                                          │
│ ▸ Minha Vida  │                     CONTEÚDO DA PÁGINA                   │
│ ▸ Serviços    │                                                          │
│ ▸ Financeiro  │                                                          │
│ ▸ Documentos  │                                                          │
│ ▸ Biblioteca  │                                                          │
│ ▸ Calendário  │                                                          │
│ ▸ Atendimento │                                                          │
│ ▸ Oportunid.  │                                                          │
│ ▸ Notícias    │                                                          │
│ ▸ Institucion.├──────────────────────────────────────────────────────────┤
│ SISTEMAS ↗    │ Rodapé: atendimento · links oficiais · aviso de protótipo │
└───────────────┴──────────────────────────────────────────────────────────┘
```
Celular: cabeçalho com [☰] [logo] [🔍] [🔔] [👤]; menu em gaveta lateral.

## Início

```
┌──────────────────────────────────────────────────────────────────────┐
│ HERO (azul-marinho)                                                  │
│  Olá, Ana! O que você precisa encontrar hoje?                        │
│  [🔍 Ex.: quero trancar minha matrícula                    ][Buscar] │
│  (trancar matrícula) (notas) (boleto) (declaração) (ficha catalog.)  │
├──────────────────────────────────────────────────────────────────────┤
│ SISTEMAS OFICIAIS  [Portal do Aluno↗] [AVA] [Pergamum↗] [App↗]       │
├──────────────────────────────────────────────────────────────────────┤
│ MAIS PROCURADOS    [card][card][card][card][card][card]              │
├──────────────────────────────────────────────────────────────────────┤
│ CATEGORIAS         [10 cartões com ícone + frase de intenção]        │
├───────────────────────────────────┬──────────────────────────────────┤
│ AVISOS E NOTÍCIAS (WordPress)     │ PRÓXIMOS PRAZOS (datas oficiais) │
│ [notícia][notícia][notícia]       │ ▸ 02/01 Pedido de férias         │
│                                   │ ▸ 04/01 Início das aulas         │
│                                   │ [Calendário 2027 PDF↗]           │
├───────────────────────────────────┴──────────────────────────────────┤
│ TEM UM PROBLEMA?  (matrícula) (nota errada) (boleto) (acesso) …      │
└──────────────────────────────────────────────────────────────────────┘
```

## Página de serviço

```
Início › Serviços › Matrícula › Trancamento de matrícula
┌──────────────────────────────────────────────┬───────────────────────┐
│ [Matrícula] [✔ Verificado 03/12/2026]        │ NESTA PÁGINA          │
│ Trancamento de matrícula                     │ · O que é?            │
│ resumo em 1–2 linhas                         │ · Quando preciso?     │
│ [Solicitar no Portal do Aluno ↗]             │ · O que preciso?      │
├──────────────────────────────────────────────┤ · Como faço?          │
│ O que é?                                     │ · Onde acesso?        │
│ Quando preciso utilizar?   (lista)           │ · Quem pode ajudar?   │
│ O que preciso para solicitar? (requisitos +  │ · Perguntas frequentes│
│                                 documentos)  ├───────────────────────┤
│ Como faço?   ① ② ③ (passos numerados)        │ SERVIÇOS RELACIONADOS │
│ Onde acesso? [links oficiais ↗]              │                       │
│ Quem pode me ajudar? setor + canais          │                       │
│ Perguntas frequentes  ▸ ▸ ▸ (acordeão)       │                       │
│ Fontes: FAQ oficial (conferido em …)         │                       │
└──────────────────────────────────────────────┴───────────────────────┘
```
Variante pendente: faixa amarela “Pendente de validação” com o que falta confirmar.

## Resultado de busca

```
[🔍 trancar matricula                                  ]
Mostrando resultados para “trancar matrícula” (considerando “trancamento”)
┌ MELHOR RESPOSTA ─────────────────────────────────────────────────────┐
│ Trancamento de matrícula                      [Matrícula] [Verificado]│
│ O que é · Para que serve · Requisitos · Documentos · Passo a passo   │
│ Setor responsável · [Acessar link oficial ↗] [Ver página completa]   │
└──────────────────────────────────────────────────────────────────────┘
OUTROS SERVIÇOS   [card][card][card]
PERGUNTAS E SEÇÕES RELACIONADAS  ▸ ▸ ▸
```

## Central de Atendimento

```
Qual é o seu problema?
( ) Problemas com minha matrícula   ( ) Minha nota ou falta está errada
( ) Boleto ou pagamento             ( ) Não consigo acessar um sistema
( ) Documento com urgência          ( ) Fiquei doente ou perdi uma prova
( ) Pausar, sair ou mudar de curso  ( ) Não resolveram meu problema
┌──────────────────────────────────────────────────────────────────────┐
│ Causas comuns · O que fazer agora · Procedimentos (links) ·          │
│ Setor responsável · Canais: ☎ 4020 7525 · ✉ e-mail · 📅 Agendar      │
└──────────────────────────────────────────────────────────────────────┘
Perguntas frequentes  [🔍 filtrar…] [categoria ▾]  ▸ ▸ ▸
Canais de atendimento  [cards]
```

## Minhas Solicitações

```
[DEMONSTRAÇÃO — dados fictícios]
Abertas 2 · Em análise 1 · Concluídas 1
┌ DEMO-2026-000123 · Declaração de matrícula        [Em análise] ┐
│ ●───●───○  Aberto → Em análise → Concluído                       │
│ ▸ Histórico (linha do tempo)                                     │
└──────────────────────────────────────────────────────────────────┘
```
