---
name: plano
description: Divide o que foi especificado em marcos utilizáveis e etapas pequenas, no docs/PLAN.md, para o humano dar o start. Use com /plano, com o ambiente pronto ou quando a especificação mudar.
---

# Divisão em etapas

**Antes:** `docs/BRD.md` e `docs/TRD.md` com `**Status:**` aprovado; `docs/PROTOTIPO.md` aprovado ou "não se aplica". Sem
`docs/AMBIENTE.md`, recomende `/ambiente` primeiro.

## Como cortar

Pense no que o humano vai conseguir **fazer** ao fim de cada pedaço:

- O **marco** é uma versão que já serve para alguém. Costuma ter de duas a cinco etapas.
- A **etapa** cabe numa conversa e pode ser conferida em poucos minutos. Se o teste dela precisa de "e também", corte de novo.
- Corte de cima a baixo: uma funcionalidade inteira, da tela aos dados, mesmo que simples.
- A primeira etapa só prova que o projeto abre e que um teste roda.
- O mais arriscado e o que os outros esperam vêm cedo.

## Montar

1. Encontrou contradição entre os documentos? Resolva com o humano antes.
2. Preencha o `docs/PLAN.md`. Cada etapa diz o que constrói, que funcionalidades, regras e telas atende e quando está pronta.
3. Passe pela lista de funcionalidades essenciais: alguma ficou sem etapa?
4. Apresente os marcos, conte onde você vai parar e peça o start.

Com o start: `**Status:**` aprovado, commit `docs: plano aprovado`, `git tag restauracao-antes-do-codigo` e `/etapa 01` como
próximo passo no `docs/SESSION.md`.

## Mudou no meio

A mudança entra pela especificação: primeiro o BRD, o protótipo ou o TRD, com nova aprovação; depois o plano. O que já foi
aprovado fica como está, e o motivo vai para `docs/decisoes/`.
