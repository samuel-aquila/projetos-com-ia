## Entre os módulos

```mermaid
flowchart LR
  a[Módulo A] -- contrato --> b[Módulo B]
  b --> d[(Dados de B)]
```

- Um módulo nunca lê os dados do outro diretamente: pede pelo contrato.
- Dois módulos avançam ao mesmo tempo só com o contrato entre eles já combinado.
