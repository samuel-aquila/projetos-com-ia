# ARCH — arquitetura

> Como o código está organizado e por quê. Atualizado quando a estrutura muda.
> Preenchido primeiro por `/fluxo-tecnica`; depois, sempre que uma etapa criar pasta, camada ou padrão novo.

## Visão geral

<Um parágrafo: tipo de aplicação (site, API + SPA, monolito MVC...), como as partes conversam.>

```mermaid
flowchart LR
  U[Usuário] --> F[Front-end]
  F --> B[Back-end]
  B --> D[(Banco)]
```

## Estrutura de pastas

```
<preencher depois do TRD — ex.:>
src/
  controllers/   recebe a requisição e devolve a resposta
  services/      regras de negócio (RN*)
  models/        acesso ao banco
  views/         telas
tests/
docs/
```

## Camadas e responsabilidades

| Camada | Pode chamar | Não pode chamar |
|---|---|---|
| controllers | services | models direto |
| services | models | views |

## Padrões adotados

- Nomes: <ex.: classes em PascalCase, arquivos em kebab-case>
- Tratamento de erro: <ex.: exceções de domínio + página de erro amigável>
- Validação: <onde e como>
- Configuração: variáveis em `.env`, lidas num único lugar

## Fluxos importantes

<Para os 1–3 fluxos mais críticos, descreva o caminho (ou um diagrama de sequência).>

## Decisões que moldaram a arquitetura

- `decisions/0001-...md` — <título>
