# Astrea

Site oficial PT-BR para beta fechado do servidor Hytale Factions Astrea.

## Stack

- Next.js App Router, React 19 e TypeScript strict
- Tailwind CSS v4
- Motion e GSAP
- API route publica para status do beta
- Fluxo de acesso centralizado no Discord oficial

## V4

A V4 usa direcao medieval fantasia: reinos de faccao, Nexus como castelo, estandartes, ouro, runas, economia de guerra e cercos com consequencia. A direcao visual publica agora usa fantasia sombria como base.

## Historico

A direcao anterior foi substituida pela V4 medieval fantasia.

Conceito e auditoria:

- `docs/design/astrea-site-v3-command-concept.png`
- `docs/design/astrea-v3-audit.md`

## V2

A V2 foi uma exploracao visual anterior, substituida pela V4.

Conceitos visuais antigos permanecem em `docs/design` apenas como historico.

## Desenvolvimento

Use Node instalado em `C:\Program Files\nodejs` se o PATH da sessao ainda apontar para o executavel bloqueado do Codex.

```powershell
$env:PATH = 'C:\Program Files\nodejs;' + $env:PATH
npm install
npm run dev
```

## Ambiente

Copie `.env.example` para `.env.local` e configure:

- `ASTREA_DISCORD_INVITE`: link publico de comunidade
- `ASTREA_NEXT_TEST_WINDOW`: proxima janela de teste exibida no status
- `ASTREA_BETA_PHASE`, `ASTREA_OPERATIONAL_STATE` e `ASTREA_STATUS_MESSAGE`: texto publico do estado do beta

O site nao coleta inscricoes. O acesso ao beta e organizado exclusivamente pelo Discord oficial.

## Seguranca

- CSP com nonce por requisicao em `src/proxy.ts` (script-src sem `unsafe-inline` em producao; usa `strict-dynamic`).
- Demais headers de producao em `next.config.ts`: HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy e X-Content-Type-Options.
- A CSP com nonce torna as paginas dinamicas (server-rendered) em vez de estaticas; reverter para a versao estatica restaura o prerender.
- Rotas antigas de inscricao foram desativadas e nao coletam dados do jogador.
- Nao ha webhook, service role, segredo de banco ou token anti-spam no fluxo publico atual.

## Verificacao

```powershell
npm test
npm run lint
npm run build
npm audit --audit-level=moderate
```
