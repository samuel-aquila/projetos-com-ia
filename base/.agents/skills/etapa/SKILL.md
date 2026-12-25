---
name: etapa
description: Implementa as etapas do docs/PLAN.md com testes e versionamento, respeitando os pontos de parada do porte do projeto. Use quando pedirem /etapa (com ou sem número), "próxima etapa", ou ao aprovarem ou reprovarem uma entrega.
---

# Codificação em etapas

**Portão:** `docs/PLAN.md` com status "aprovado". Os pontos de parada estão em "Autonomia", no `AGENTS.md`.

## Preparar

1. Leia `SESSION.md`, `PLAN.md`, `ARCH.md` e só os trechos de BRD e TRD citados pela etapa.
   Se ela tem telas, leia as delas no `PROTOTIPO.md` e veja as imagens. Abra o Figma só se isso não bastar.
2. Escolha a etapa: o número informado ou a primeira "em andamento" ou "pendente". Confira "Depende de".
3. Rode `git status`. Alteração que não é sua: pare e pergunte.
4. Diga em até 5 linhas o que vai fazer. Marque a etapa "em andamento".

## Fazer

5. Implemente **somente** o escopo da etapa, seguindo o `ARCH.md` e as telas aprovadas.
6. Escreva testes para as regras de negócio envolvidas.
7. Rode testes e lint (comandos do `AGENTS.md`) e corrija até passar. Nunca enfraqueça um teste para isso.
8. Revise o próprio diff: código morto, segredo exposto, entrada sem validação.
9. Preencha "Como testar" no `PLAN.md`: passos numerados com o resultado esperado. Marque "em teste".

<!-- pequeno -->
## Seguir ou parar

10. Commit: `feat(etapa-NN): <resumo>`.
11. **Ainda há etapa neste marco:** atualize o `SESSION.md` em uma linha e siga para a próxima, do passo 1.
12. **Era a última do marco: pare.** Entregue o que foi feito, o resultado dos testes, um roteiro único de
    teste do marco e a pergunta "Aprovado?".

## Depois da resposta

- **Aprovado:** marque as etapas e o marco "aprovado", commit `docs: marco vX.Y.Z aprovado`, tag local
  `vX.Y.Z` e `SESSION.md`. Sugira `/revisao` antes de publicar.
- **Ajustes:** corrija só o que foi apontado, com commit `fix(etapa-NN): ...`, e entregue de novo.
- **Deu muito errado:** proponha `git revert` ou voltar a um `ponto-seguro-*`; execute só com autorização.
<!-- /pequeno -->

## Não faça

- Não passe de um ponto de parada sem aprovação.
- Não "aproveite para melhorar" fora do escopo: anote em "Ideias futuras".
- Não altere BRD, protótipo, TRD ou ARCH para caber no código sem perguntar.
