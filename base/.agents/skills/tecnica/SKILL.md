---
name: tecnica
description: A partir do BRD e do protótipo aprovados, faz perguntas técnicas, compara opções de stack e gera docs/TRD.md, docs/ARCH.md e os ADRs. Use quando pedirem /tecnica ou depois que o protótipo for aprovado.
---

# Análise técnica → TRD.md

**Portão:** leia o `**Status:**` do `docs/BRD.md` e o do `docs/PROTOTIPO.md`. O BRD precisa começar com "aprovado"; o
protótipo, com "aprovado" ou "não se aplica". Senão, pare, diga o que falta e sugira `/analise` ou `/prototipo`.

1. Leia `BRD.md`, `PROTOTIPO.md`, `CONTEXT.md` e as preferências técnicas do humano.
2. **Pergunte** em rodadas de até 10, com sugestão: onde vai rodar e quanto pode custar, banco de dados,
   autenticação, integrações, volume, dispositivos, backup, o que o humano já domina. Pare e espere.
3. **Stack:** se não estiver definida, compare 2 ou 3 opções (aprendizado, custo, adequação ao BRD) e
   recomende uma. O humano decide. O kit é neutro: não assuma nenhuma linguagem.
   Confira versões atuais na documentação oficial, não de memória.
4. Preencha o `TRD.md` pelo modelo. Todo requisito "M" do BRD aparece em alguma tela, comando ou endpoint.
   Toda tela do protótipo aparece na seção de telas do TRD.
   Apague as seções que não se aplicam (ex.: telas num firmware) e diga por quê.
5. Preencha o `ARCH.md`: visão geral, pastas, camadas e o que cada uma pode chamar.
6. Crie um ADR para cada escolha relevante; no mínimo, a stack.
7. Preencha "Stack" e a fase no `AGENTS.md`. Commit: `docs: TRD v0.1 (rascunho)`.
8. Mostre um resumo e pergunte se o TRD está aprovado. **Só com o "sim":** mude o `**Status:**`, commit
   `docs: TRD v1 aprovado` e `SESSION.md` com o próximo passo `/ambiente`.

## Não faça

- Não escolha tecnologia sem justificar pelo BRD. Não codifique nem instale nada.
