---
name: release
description: Prepara uma versão para o humano publicar, com número, lista de mudanças e plano de volta. Use com /release, quando um marco estiver aprovado e revisado.
---

# Preparar uma versão

**Só começa se:** as etapas do marco estão aprovadas, a última `/revisao` não tem item grave aberto, a homologação foi testada e a
parte "Voltar atrás" do `docs/OPERACAO.md` está escrita. Diga o que faltar e pare.

1. **Número.** Olhe o que mudou para quem usa: só conserto sobe o último número, novidade sobe o do meio, algo que deixa de
   funcionar como antes sobe o primeiro. Proponha e explique.
2. **Mudanças.** Escreva no `CHANGELOG.md` para o usuário, não para o programador.
3. **PR** `chore: versão X.Y.Z`, com autorização.
4. **Ensaio.** Leia com o humano a lista "Publicar" do `OPERACAO.md`. Ele confirma cada linha.
5. **Tag.** Depois do merge e com o "sim", crie e envie `vX.Y.Z`.
6. **No ar.** O humano publica, testa o essencial e observa por um tempo combinado. Algo estranho? Volte atrás primeiro e use
   `/incidente`.

Feche atualizando o `PLAN.md` e o `SESSION.md`.
