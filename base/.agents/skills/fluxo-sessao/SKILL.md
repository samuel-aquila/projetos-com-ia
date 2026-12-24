---
name: fluxo-sessao
description: Fecha a sessão de trabalho — atualiza docs/SESSION.md com o feito e o próximo passo exato e faz commit, para outra conversa ou outra IA continuar. Use quando pedirem /fluxo-sessao, "salvar o progresso", antes de trocar de IA ou quando a conversa estiver longa.
---

# Fechar a sessão

Objetivo: quem abrir o projeto amanhã entende em 1 minuto onde parou.

1. Rode `git status` e `git diff --stat` para ver o que mudou de verdade.
2. Atualize o `docs/SESSION.md`: fase, etapa, próximo passo **exato** (um comando ou ação concreta), bloqueios e
   último `ponto-seguro-*`.
<!-- pequeno -->
   Acrescente uma entrada em "Sessões recentes" com data, ferramenta, feito, decisões e próximo passo.
   Com mais de 5 entradas, resuma as antigas em uma linha cada no histórico.
<!-- /pequeno -->
3. Confira o status das etapas no `PLAN.md`, o mapa do `CONTEXT.md` e a fase no `AGENTS.md`.
4. Decisão sem ADR: crie agora.
5. Etapa pela metade: diga o que falta e o que já passa nos testes.
6. Commit `docs: sessão AAAA-MM-DD`. Inclua código em andamento só se não quebrar o projeto; senão, avise.
   Não faça `git push` sem autorização.
7. Responda em 3 linhas: feito, próximo passo e como retomar ("numa conversa nova: onde paramos?").
