---
name: setup
description: Preenche a identidade do projeto e confere a estrutura criada pelo kit (AGENTS.md, docs/, skills, git). Use no começo de um projeto novo, quando faltar um arquivo do fluxo ou quando pedirem /setup.
---

# Setup do projeto

1. **Confira a estrutura:** `AGENTS.md`, `CLAUDE.md`, `.gitignore`, `.env.example`, `docs/` (CONTEXT, SESSION,
   BRD, TRD, ARCH, PLAN, `decisions/`), `.agents/skills/` e `scripts/sync-agentes.mjs`.
   `PROTOTIPO.md` e `.githooks/commit-msg` também. Avise o que faltar. Nunca sobrescreva um arquivo existente.
2. **Pergunte só o que ainda não tem resposta:**
   1. O que é o projeto, em uma linha: para quem e qual problema resolve.
   2. É pessoal ou para um cliente? Quem aprova?
   3. A stack já está decidida? Se não, fica para `/tecnica`.
   4. Identificadores do código em inglês ou português?
3. Preencha "Projeto" e "Convenções" no `AGENTS.md` e "O projeto em 5 linhas" no `CONTEXT.md`.
   O que não souber continua como `<preencher>`.
4. Rode `git config core.hooksPath .githooks` (necessário de novo em cada clone) e `node scripts/sync-agentes.mjs`, e confira que `git tag` mostra `ponto-seguro-setup`.
5. Atualize o `SESSION.md` (próximo passo: `/analise`) e faça commit `docs: identidade do projeto`.
6. Entregue ao humano esta conferência:
   - [ ] Nome e resumo certos no `AGENTS.md`
   - [ ] Os comandos `/setup`, `/analise` etc. aparecem na ferramenta (no Codex, `$setup`)
   - [ ] Numa conversa nova, "onde paramos?" devolve a fase e o próximo passo

## Não faça

- Não escreva código da aplicação. Não invente stack nem requisito.
