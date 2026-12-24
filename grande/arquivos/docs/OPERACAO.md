# OPERACAO — ambientes, publicação e incidentes

> Usado por `/fluxo-release` e `/fluxo-incidente`. Nenhuma senha aqui: só o lugar onde ela fica.

## 1. Ambientes

| Ambiente | Endereço | Como publicar | Banco | Segredos em |
|---|---|---|---|---|
| Homologação | <...> | <...> | dados de teste | <...> |
| Produção | <...> | <...> | produção | <...> |

## 2. Checklist de publicação

- [ ] Etapas do marco aprovadas e CI verde
- [ ] `/fluxo-revisao` sem item crítico aberto
- [ ] Testado em homologação
- [ ] `CHANGELOG.md` atualizado
- [ ] Mudanças de banco compatíveis com a versão anterior
- [ ] Backup recente, com restauração já testada
- [ ] Rollback (seção 3) preenchido
- [ ] Depois de publicar: testar o essencial e observar por <30 min>

## 3. Rollback

1. Voltar à versão anterior: <comando ou passo no painel>
2. Banco: <como reverter, ou por que não precisa>
3. Avisar: <quem, por onde>

## 4. Monitoramento

| O que | Onde ver | Quando alertar |
|---|---|---|
| Erros | <...> | <...> |
| Disponibilidade | <...> | <...> |
| Backup | <...> | falha |

## 5. Problemas conhecidos

### <ex.: fila de e-mails parada>
- **Sintoma:** <...> · **Como confirmar:** <...> · **Como resolver:** <...>

## 6. Incidentes

SEV1: sistema fora ou vazamento · SEV2: função importante quebrada · SEV3: incômodo contornável

| Data | Severidade | Resumo | Duração |
|---|---|---|---|

## 7. Postmortems

<!-- ### AAAA-MM-DD — título
- Linha do tempo · Impacto · Causa raiz · O que funcionou e o que não · Ações (viram etapas no PLAN) -->
