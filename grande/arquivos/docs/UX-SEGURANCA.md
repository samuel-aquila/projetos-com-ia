# UX e segurança — definidas antes do resto

> A parte 1 sai no `/fluxo-analise`, antes do BRD. A parte 2 sai no `/fluxo-tecnica`, antes da stack.
> O `/fluxo-revisao` confere as duas em cada marco.

## Parte 1 — o que precisa ser (sem tecnologia)

**Status:** rascunho <!-- rascunho | aprovado em AAAA-MM-DD por <quem> -->

### Jornadas principais

| # | Quem | Situação de uso | Passos, do começo ao fim | Não pode acontecer |
|---|---|---|---|---|
| J1 | <perfil> | <ex.: em pé, no celular, internet fraca> | <...> | <...> |

### Princípios da interface

- <ex.: toda ação importante em até 3 toques>
- Acessibilidade: <contraste, teclado, leitor de tela>

### Dados sensíveis

| Dado | Por que é necessário | Quem vê | Guardar até |
|---|---|---|---|
| <e-mail> | <login> | <dono da conta> | <...> |

### Quem pode fazer o quê

| Ação | <Perfil A> | <Perfil B> | Visitante |
|---|---|---|---|
| <...> | sim | não | não |

## Parte 2 — ameaças e proteções (técnica)

| Fluxo | O que pode dar errado | Tipo | Proteção | Situação |
|---|---|---|---|---|
| <login> | <tentativa em massa de senhas> | S | <limite de tentativas> | pendente |

Tipos (STRIDE): **S** falsa identidade · **T** adulteração · **R** negar autoria · **I** vazamento ·
**D** queda do serviço · **E** ganho indevido de permissão.
