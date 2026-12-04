# 08 — Segurança, privacidade e LGPD

| Requisito | Implementação |
| --- | --- |
| Autenticação segura | Supabase Auth com link mágico (sem senha). Sessão em cookie httpOnly renovada no `proxy.ts`. Callback troca o código no servidor (`/auth/callback`). Resposta de login idêntica para e-mails existentes ou não. |
| Senhas de sistemas externos | **Nunca solicitadas nem armazenadas.** Não há campo nem coluna para isso; a tela de login avisa explicitamente. Integração acadêmica prevista via SSO/token de serviço. |
| Controle de acesso | Papéis `aluno`, `editor`, `admin` em `profiles.role`; trigger impede o aluno de alterar o próprio papel ou vínculo acadêmico. |
| RLS | Ativa em todas as tabelas e testada (`npm run test:db`, 20 casos). Catálogo: leitura pública só do publicado; escrita só da equipe. Solicitações: o aluno lê apenas as próprias; ninguém escreve pelo navegador. Auditoria: só admin. |
| Validação de entradas | Zod em toda borda: busca (`querySchema`: 120 caracteres, remove controle e `<>`), e-mail de login, linhas do banco, posts do WordPress. |
| Proteção de endpoints | `/api/search` e login com limite de taxa (memória — trocar por Redis/Upstash em produção multi-instância). Server Actions do Next têm proteção de origem embutida. |
| Sanitização / XSS | Nenhum `dangerouslySetInnerHTML`; HTML do WordPress convertido em texto; links de notícias aceitos só em `https://*.ceuma.br`. CSP restritiva (`default-src 'self'`, `object-src 'none'`, `frame-ancestors 'none'`, `form-action 'self'`). |
| Cabeçalhos | CSP, HSTS, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, COOP — em `next.config.ts`. `poweredByHeader` desligado. |
| Variáveis de ambiente | Validadas com Zod (`src/lib/supabase/env.ts`); `.env*` fora do git (exceto `.env.example`); service role nunca em `NEXT_PUBLIC_*`; `server-only` nos módulos de servidor. |
| Links externos | `rel="noopener noreferrer"` em todos os `target="_blank"`. |

## LGPD

- **Minimização:** o portal guarda só e-mail, nome e papel. Notas, frequência e dados financeiros ficam no sistema oficial e são lidos sob demanda.
- **Finalidade e transparência:** área pessoal informa a origem dos dados; modo demonstração é rotulado em todas as telas com dados fictícios.
- **Direitos do titular:** exclusão do usuário em `auth.users` remove perfil e solicitações em cascata.
- **Pendente (institucional):** termo de uso/aviso de privacidade específicos do MEU CEUMA, alinhados ao [Programa de Privacidade](http://privacidade.grupoceuma.com.br/programa-de-privacidade/) da Ceuma, e definição do encarregado (DPO) como contato.

## Melhorias recomendadas antes de produção

1. CSP com nonce (exige renderização dinâmica) ou hashes, removendo `'unsafe-inline'` de scripts.
2. Rate limit distribuído e captcha invisível no login apenas se houver abuso (sem barreira por padrão, por acessibilidade).
3. Teste de intrusão e revisão das políticas RLS com dados reais.
