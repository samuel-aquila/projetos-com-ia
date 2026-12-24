## Projeto grande: uma etapa, uma branch, um PR

**Antes de codificar**
- Confira as condições de início no `PLAN.md` e leia `docs/UX-SEGURANCA.md` e o contrato do módulo.
- Crie a branch a partir da `main` atualizada: `git switch -c etapa/NN-descricao`. Se houver outra etapa em
  andamento no mesmo computador: `git worktree add ../<projeto>-etapa-NN -b etapa/NN-descricao`.
- Crie ou atualize o bloco do seu módulo no `SESSION.md`.

**Entregar**
1. Rode `bash scripts/verificar.sh`. Só siga se passar.
2. Commit na branch: `feat(etapa-NN): <resumo>`.
3. Peça autorização para o `git push` e para abrir o PR com o modelo de `.github/`.
4. Acompanhe o CI. Vermelho: corrija na mesma branch.
5. Marque "em revisão", sugira `/fluxo-revisar-pr NN` em **outra** conversa ou IA e entregue o roteiro
   "Como testar". **Pare aqui, em toda etapa.** O merge é do humano.

**Depois da resposta**
- **Ajustes:** corrija só o apontado, na mesma branch, e entregue de novo.
- **Merge feito e etapa testada:** atualize a `main` local. Na próxima branch, marque "aprovada", registre o número
  do PR e atualize o `SESSION.md`.
- **Fim do marco:** sugira `/fluxo-revisao` e depois `/fluxo-release`.
- **Deu muito errado:** proponha `git revert` por PR.
