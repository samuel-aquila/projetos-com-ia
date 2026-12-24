## Projeto grande: regras adicionais

Valem junto com tudo acima.

| Arquivo ou comando | Para que serve |
|---|---|
| `docs/UX-SEGURANCA.md` | UX e segurança, definidas **antes** do resto |
| `docs/OPERACAO.md` | Ambientes, publicação, rollback, incidentes |
| `docs/api/` | Contratos entre módulos |
| `CHANGELOG.md` | O que mudou em cada versão |
| `.github/`, `scripts/verificar.sh` | Modelo de PR e CI |
| `<modulo>/AGENTS.md` | Regras próprias de um módulo, se precisar |
| `/fluxo-revisar-pr` | Outra conversa ou IA revisa o PR |
| `/fluxo-release` | Prepara versão, changelog e rollback |
| `/fluxo-incidente` | Problema em produção e postmortem |

- **Autonomia:** pare no fim de **toda etapa**. Uma etapa = uma branch = um PR.
- **O merge é sempre do humano.** Você nunca faz merge, deploy em produção nem usa credencial de produção.
- **UX e segurança primeiro.** Nenhuma escolha técnica antes de `docs/UX-SEGURANCA.md` ter a parte 1 aprovada.
- **Um chat por módulo.** Trabalhe só no módulo desta conversa e no bloco dele no `SESSION.md`. Precisa mexer em
  outro módulo? Pare e avise.
- **Contrato primeiro.** Mudou a comunicação entre módulos? Atualize `docs/api/` no mesmo PR.
- **Branches:** documentos da análise vão direto na `main`. Depois do plano aprovado, tudo entra por PR, em
  `etapa/NN-descricao` ou `fix/descricao`.
