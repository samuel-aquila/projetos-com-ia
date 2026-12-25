## Neste projeto, que é grande: da branch ao PR

**Ao começar,** leia também o contrato e a parte de `docs/UX-SEGURANCA.md` que toca a etapa. Atualize a `main` e saia dela:
`git switch -c etapa/NN-assunto`. Se outro chat já trabalha nesta pasta, use uma pasta própria:
`git worktree add ../<projeto>-NN -b etapa/NN-assunto`. Anote a etapa no bloco do módulo.

**Ao terminar:**
1. `bash scripts/verificar.sh` sem erros.
2. Commit `feat(etapa-NN): <o que passou a funcionar>`.
3. Com o "sim" do humano, envie a branch e abra o PR pelo modelo.
4. Espere o CI. Se reprovar, resolva na mesma branch.
5. **Pare.** Entregue o link e o roteiro de teste, e sugira `/revisar-pr NN` em outro chat ou IA.

**Quando o humano voltar:**
- com ajustes: faça na mesma branch e pare de novo;
- com o merge feito e testado: atualize a `main` e registre a aprovação junto com a próxima etapa;
- no fim do marco: indique `/revisao` e, depois, `/release`.
