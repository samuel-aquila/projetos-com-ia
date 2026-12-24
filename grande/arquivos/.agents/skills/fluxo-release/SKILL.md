---
name: fluxo-release
description: Prepara a publicação de uma versão — confere o marco, define a versão, atualiza o CHANGELOG.md e percorre o checklist e o rollback do docs/OPERACAO.md. Use quando pedirem /fluxo-release, "publicar versão" ou ao fechar um marco.
---

# Release

O deploy em produção é sempre feito pelo humano.

1. **Condições.** Se uma falhar, pare e liste o que falta: etapas do marco aprovadas; `/fluxo-revisao` sem item crítico;
   CI verde no último PR; testado em homologação; rollback preenchido na seção 3 do `OPERACAO.md`.
2. **Versão:** quebra compatibilidade → MAIOR; funcionalidade nova → MENOR; só correção → CORREÇÃO. Proponha e confirme.
3. Mova "Não publicado" do `CHANGELOG.md` para `## [X.Y.Z] - AAAA-MM-DD`: Adicionado, Alterado, Corrigido, Segurança.
4. Peça autorização e abra o PR `chore(release): vX.Y.Z`.
5. Percorra o checklist da seção 2 do `OPERACAO.md` com o humano, item a item.
6. Depois do merge, com autorização: `git tag vX.Y.Z` e `git push origin vX.Y.Z`.
7. O humano publica. Peça que ele teste o essencial e observe o monitoramento. Atualize `PLAN.md` e `SESSION.md`.

## Não faça

- Não publique, não pule o rollback e não prossiga com item crítico aberto.
