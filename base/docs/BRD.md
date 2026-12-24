# BRD — Business Requirements Document (requisitos de negócio)

> Responde **o quê** e **por quê**, na linguagem do cliente. Nada de tecnologia aqui.
> Gerado por `/fluxo-analise`; aprovado por você e, se houver, pelo cliente.

**Status:** rascunho <!-- rascunho | aprovado em AAAA-MM-DD por <quem>. O /fluxo-tecnica só começa com "aprovado". -->

| Versão | Data | O que mudou | Aprovado por |
|---|---|---|---|
| 0.1 | <data> | Rascunho a partir das especificações da ideia | — |

## 1. Contexto e problema

<Situação atual do cliente, o que dá errado hoje, quanto isso custa (tempo, dinheiro, retrabalho).>

## 2. Objetivos

- O1: <objetivo mensurável — ex.: reduzir de 2 dias para 2 horas o tempo de fechamento de pedido>
- O2: <...>

## 3. Usuários e perfis

| Perfil | Quem é | O que precisa fazer | Frequência de uso |
|---|---|---|---|
| <Administrador> | <...> | <...> | <diária> |

## 4. Requisitos funcionais

> Formato: história de usuário + critérios de aceite verificáveis. Prioridade MoSCoW:
> **M** = obrigatório, **S** = importante, **C** = desejável, **W** = não agora.

### RF01 — <nome curto> · Prioridade: M
**Como** <perfil>, **quero** <ação>, **para** <benefício>.

Critérios de aceite:
- [ ] Dado <situação>, quando <ação>, então <resultado esperado>.
- [ ] <...>

### RF02 — <nome curto> · Prioridade: S
...

## 5. Regras de negócio

| Código | Regra | Exemplo |
|---|---|---|
| RN01 | <ex.: pedido acima de R$ 500 exige aprovação do gerente> | <...> |

## 6. Requisitos não funcionais (visão do negócio)

- Acesso: <celular, computador, ambos?>
- Volume esperado: <nº de usuários / registros>
- Disponibilidade: <horário comercial? 24h?>
- Dados pessoais (LGPD): <quais dados pessoais, quem pode ver>
- Acessibilidade / idioma: <...>

## 7. Fora do escopo

- <o que explicitamente NÃO será feito nesta versão>

## 8. Premissas e riscos

- Premissa: <o que estamos assumindo como verdade>
- Risco: <o que pode dar errado> → mitigação: <...>

## 9. Pendências

- [ ] <pergunta ainda sem resposta — quem responde>

## 10. Roteiro para a entrevista com o cliente

> Em projeto pessoal, responda você mesmo a estas perguntas.

> Pontos para confirmar pessoalmente antes de aprovar este BRD.

1. <confirmar regra RN01 com exemplo real>
2. <mostrar a lista de funcionalidades M e perguntar: "se só existissem essas, o sistema já serviria?">
3. <...>
