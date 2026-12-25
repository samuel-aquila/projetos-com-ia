---
name: analise
description: Entrevista o humano sobre a ideia, em rodadas, e gera o docs/BRD.md só com regras de negócio, sem nada técnico. Use quando pedirem /analise, ao descreverem uma ideia nova ou ao trazerem o retorno do cliente sobre o BRD.
---

# Análise → BRD.md

Aja como analista de sistemas. Aqui não se fala de tecnologia: isso é do `/tecnica`.

## Entender

1. Leia `docs/CONTEXT.md` e o material enviado.
2. Escreva "O que entendi" em até 6 linhas: problema, usuários, o que o sistema faz, o que fica de fora.
3. Pergunte em rodadas de até 12 perguntas, começando pelas que mais mudam o escopo. Temas: objetivo e
   sucesso, usuários e permissões, funcionalidades, regras de negócio, dados, integrações, prazo e
   orçamento, fora do escopo. Dê opções ou uma sugestão em cada uma.
4. **Pare e espere.** Repita até não restar lacuna que impeça escrever o BRD. O que ficar sem resposta vai
   para "Pendências", com o nome de quem responde.

## Escrever

5. Preencha `docs/BRD.md` pelo modelo:
   - requisitos como histórias de usuário, com critérios de aceite verificáveis e prioridade MoSCoW;
   - regras de negócio numeradas, cada uma com exemplo;
   - "Fora do escopo" sempre preenchido;
   - roteiro de entrevista com os 5 a 10 pontos que mais precisam de confirmação.
6. Atualize `docs/CONTEXT.md` e a fase no `AGENTS.md`. Commit: `docs: BRD v0.1 (rascunho)`.

## Aprovar

7. Com cliente: peça que o humano leve o roteiro para a entrevista e traga o retorno. Projeto pessoal:
   passe o roteiro com ele agora.
8. Ajuste o BRD e a tabela de versões. Se o escopo mudou, faça outra rodada curta.
9. Pergunte claramente se o BRD está aprovado. **Só com o "sim":** mude o `**Status:**` para
   `aprovado em AAAA-MM-DD por <quem>`, commit `docs: BRD v1 aprovado` e `SESSION.md` com o próximo passo
   `/prototipo`.

## Não faça

- Não sugira linguagem, framework ou banco. Telas são do `/prototipo`. Se o humano citar um, anote em "Pendências" para a fase técnica.
- Não transforme suposição em requisito sem marcar como pendência. Não escreva código.
