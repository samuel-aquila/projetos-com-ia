## 10. Projeto grande: contratos entre módulos

- Contratos em `docs/api/`, escritos **antes** do código.
- Mudança que quebra um contrato exige ADR e nova versão.

## 11. Projeto grande: metas de operação

| Meta | Valor | Alertar quando |
|---|---|---|
| Disponibilidade | <ex.: 99,5% no mês> | <...> |
| Tempo de resposta (95% dos acessos) | <ex.: < 500 ms> | <...> |
| Backup e recuperação | <ex.: diário; voltar em até 4 h> | <falha no backup> |

## 12. Projeto grande: CI e publicação

| Gatilho | O que roda | Se falhar |
|---|---|---|
| Todo PR | `scripts/verificar.sh`: lint, testes, build, auditoria | não fazer merge |
| Merge na `main` | <deploy em homologação, manual ou automático> | corrigir antes de seguir |
| Versão `vX.Y.Z` | deploy em produção, feito pelo humano | rollback do `OPERACAO.md` |

Mudanças de banco são versionadas e compatíveis com a versão anterior.
A segurança (seção 6) se completa com as ameaças de `docs/UX-SEGURANCA.md`.
