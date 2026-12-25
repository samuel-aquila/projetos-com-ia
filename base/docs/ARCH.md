# Arquitetura

> As regras duráveis da estrutura. O que muda toda semana fica no `SESSION.md`. Criado pelo `/tecnica`.

## Retrato

<Que tipo de sistema é e quais peças conversam entre si.>

```mermaid
flowchart TB
  pessoa([Pessoa]) --> interface[Interface]
  interface --> regras[Regras do negócio]
  regras --> dados[(Dados)]
```

## Peças

| Peça | Pasta | Cuida de | Usa | Nunca usa |
|---|---|---|---|---|
| Interface | <...> | mostrar e receber | regras | dados |
| Regras do negócio | <...> | aplicar R01, R02... | dados | interface |
| Dados | <...> | guardar e buscar | — | interface, regras |

## Combinados do código

- **Nomes:** <...>
- **Quando algo falha:** <onde é tratado, o que o usuário lê, o que fica registrado>
- **Validação:** <...>
- **Configurações:** <lidas do `.env`, em um lugar só>

## Um caminho por dentro

<Escolha a ação mais importante e conte por quais peças ela passa, da interface até os dados e de volta.>
