---
name: plano
description: Transforma BRD, TRD e ARCH em um docs/PLAN.md com marcos e etapas pequenas, ordenadas e testáveis. Use quando pedirem /plano, depois do ambiente pronto ou quando o escopo mudar.
---

# Divisão em etapas → PLAN.md

**Portão:** BRD e TRD com status "aprovado"; protótipo "aprovado" ou "não se aplica". Se `docs/AMBIENTE.md` não existir, avise e sugira `/ambiente`
antes de continuar.

## Regras

- Cada etapa cabe em uma sessão e termina com algo que dá para **ver e testar** em uns 10 minutos.
- **Etapa 01 é sempre o esqueleto rodando**, com 1 teste passando.
- Prefira fatias completas de uma funcionalidade a "fazer todo o banco" ou "fazer todas as telas".
- Agrupe em marcos de 2 a 5 etapas. Cada marco entrega algo utilizável e tem versão (v0.1.0, v0.2.0...).
- Toda etapa aponta os requisitos que atende. Todo requisito "M" aparece em alguma etapa.

## Passos

1. Leia os três documentos e o `PROTOTIPO.md`. Cada etapa com interface cita as telas (T01...) que entrega. Contradição ou lacuna: pergunte antes de planejar.
2. Preencha `docs/PLAN.md`: marcos, tabela de etapas e uma seção por etapa com objetivo, entregas e
   critérios de aceite.
3. Mostre as tabelas, diga onde você vai parar para aprovação e pergunte: "Posso começar?"
4. Com o "sim": status do plano "aprovado em AAAA-MM-DD", commit `docs: PLAN v1 aprovado`, tag
   `ponto-seguro-antes-codigo` e `SESSION.md` com o próximo passo `/etapa 01`.

## Replanejar

Atualize primeiro o BRD ou o TRD, com aprovação. Depois ajuste só as etapas não aprovadas, registre o
motivo num ADR e faça commit `docs: PLAN v2 — <motivo>`.
