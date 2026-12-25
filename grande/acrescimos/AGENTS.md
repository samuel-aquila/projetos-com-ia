## A mais neste projeto, que é grande

**UX e segurança abrem o projeto**, e só depois vem o resto. Elas ficam em `docs/UX-SEGURANCA.md`.

**Cada módulo tem o seu chat.** Neste chat, mexa em um módulo só e escreva apenas no bloco dele no `docs/SESSION.md`. Se a
tarefa invadir outro módulo, avise em vez de entrar.

**Cada etapa tem a sua branch e termina em um PR.** Ao abrir o PR, pare. Quem junta à `main` e quem publica é o humano; você não
usa senhas de produção. Os documentos feitos antes do plano podem ir direto para a `main`.

**Módulos conversam por contrato.** Está em `docs/api/`; quem muda a conversa muda o contrato no mesmo PR.

| Também existe | Para |
|---|---|
| `/revisar-pr` | Um segundo olhar, de outro chat ou outra IA |
| `/release` | Preparar uma versão |
| `/incidente` | Agir quando a produção falha |
| `docs/OPERACAO.md` | Publicar, voltar atrás e acompanhar |
| `CHANGELOG.md` | Contar aos usuários o que mudou |
| `scripts/verificar.sh` | A conferência que o CI repete em cada PR |
