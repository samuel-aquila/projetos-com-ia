## Projeto grande: módulos e dependências permitidas

| Módulo | Pode depender de | Não pode depender de | Contrato |
|---|---|---|---|
| <web> | <api, só pelo contrato> | <banco> | `api/<arquivo>` |

Dois módulos só avançam ao mesmo tempo se o contrato entre eles estiver fechado.

## Projeto grande: implantação

```mermaid
flowchart LR
  PR[PR com CI verde] --> M[main] --> H[Homologação] --> T[Versão vX.Y.Z] --> P[Produção]
```
