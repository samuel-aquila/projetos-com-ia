---
name: etapa
description: Codifica as etapas do docs/PLAN.md, com testes e um commit por etapa, até o ponto em que o humano precisa testar. Use com /etapa (com ou sem número) e quando o humano aprovar ou pedir ajustes no que foi entregue.
---

# Codificação

**Antes:** `docs/PLAN.md` com `**Status:**` aprovado. Até onde ir sem perguntar está no `AGENTS.md`.

## Uma etapa

1. **Situe-se.** Leia a etapa e só os pedaços da especificação que ela cita. As telas estão em `docs/PROTOTIPO.md`, com imagens;
   o protótipo original só se faltar algo. Mudança não salva que você não fez? Pergunte de quem é.
2. **Anuncie** em duas ou três frases o que vai construir e passe a etapa para "fazendo".
3. **Construa** apenas isso, no lugar que o `ARCH.md` manda e com a aparência aprovada.
4. **Prove.** Escreva testes para as regras (R01...) desta etapa e rode todos. Teste vermelho se resolve no código, não
   afrouxando o teste.
5. **Leia o que escreveu** como se fosse de outra pessoa: sobrou algo, vazou senha, alguma entrada passa sem conferir?
6. **Explique como testar** no `PLAN.md`, passo a passo, com o que deve aparecer. A etapa fica "em teste".

<!-- pequeno -->
## Entre uma e outra

Salve com `feat(etapa-NN): <o que passou a funcionar>` e atualize o próximo passo no `docs/SESSION.md`. Se o marco ainda tem
etapas, comece a seguinte.

**Fim do marco: pare.** Diga o que já dá para usar, mostre o resultado dos testes, junte os roteiros em um só e pergunte se
está aprovado.

- **Aprovou:** marque o marco e as etapas, salve `docs: marco vX.Y.Z aprovado` e crie a tag `vX.Y.Z`. Lembre do `/revisao` antes
  de publicar.
- **Quer ajuste:** mexa só no que ele apontou, salve com `fix(etapa-NN): ...` e devolva para teste.
- **Não era nada disso:** ofereça voltar com `git revert` ou a um ponto de restauração. Ele decide.
<!-- /pequeno -->

## Fique na etapa

Melhoria que apareceu no caminho vai para "Ideias" no plano. Se a especificação estiver errada, mostre onde: quem muda
documento aprovado é o humano.
