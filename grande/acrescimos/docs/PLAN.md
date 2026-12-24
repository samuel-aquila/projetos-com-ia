## Projeto grande: quando uma etapa começa e termina

Status extra: **em revisão** (PR aberto) e **em homologação** (merge feito).

**Só começa se:**
- [ ] tem critérios de aceite claros e um módulo definido;
- [ ] o que está em "Depende de" foi aprovado;
- [ ] o contrato em `docs/api/` está pronto, se houver mais de um módulo envolvido.

**Só é "aprovada" se:**
- [ ] CI verde e `/fluxo-revisar-pr` feito em outra conversa ou IA;
- [ ] você testou e fez o merge;
- [ ] ARCH, contratos e ADRs estão atualizados.

A etapa 01 também configura `scripts/verificar.sh`, para o CI rodar os testes do projeto.
