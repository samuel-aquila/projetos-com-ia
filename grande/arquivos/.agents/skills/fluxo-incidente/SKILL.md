---
name: fluxo-incidente
description: Ajuda a responder a um problema em produção (triagem, rollback, correção urgente) e escreve o postmortem em docs/OPERACAO.md. Use quando pedirem /fluxo-incidente, "deu problema em produção", "o sistema caiu" ou para escrever um postmortem.
---

# Incidente

Você ajuda a pensar e documentar. **Toda ação em produção é do humano.**

## Durante

1. Pergunte: o que acontece, desde quando, quem é afetado e o que mudou por último.
2. Proponha a severidade (seção 6 do `OPERACAO.md`) e procure um problema conhecido (seção 5).
3. Se a causa provável for a última versão, sugira primeiro o **rollback** (seção 3). Estabilizar vem antes de consertar.
4. Analise os logs que o humano colar, sem pedir senhas nem dados pessoais. Separe fato de hipótese.
5. Vazamento de dados: avise que pode haver obrigação de comunicar os afetados e a ANPD.

## Corrigir

6. A correção é uma etapa urgente no `PLAN.md`, em branch `fix/...`, com PR e CI, mesmo sob pressão.

## Depois

7. Registre na seção 6 e escreva o postmortem na seção 7: linha do tempo, impacto, causa raiz, ações. Sem culpados.
8. Cada ação vira etapa no `PLAN.md`. Solução nova entra em "Problemas conhecidos".
