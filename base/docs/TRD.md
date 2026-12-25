# TRD: como vai ser construído

**Status:** rascunho <!-- quando o humano aprovar: aprovado em AAAA-MM-DD por <quem>. O /ambiente e o /plano esperam por isso. -->

> Escrito pelo `/tecnica`, com base no BRD e no protótipo já aprovados. Detalhe o bastante para outra pessoa conseguir montar.
> Apague as seções que não servem a este tipo de projeto.

## Tecnologias

| Papel | Escolhida | Versão | Motivo |
|---|---|---|---|
| Linguagem | <...> | <...> | <ligado ao BRD ou ao que você já domina> |
| Framework ou bibliotecas | <ou "nenhum"> | <...> | <...> |
| Onde guarda os dados | <...> | <...> | <...> |
| Onde roda | <...> | <...> | <...> |

## Dados

| O que é guardado | Informações | Ligado a |
|---|---|---|
| <...> | <campo: tipo, obrigatório?> | <...> |

O que acontece ao apagar ou alterar algo que outros registros usam: <...>

## Das funcionalidades ao sistema

Toda funcionalidade essencial precisa de uma linha.

| BRD | Tela | O que o sistema expõe | Quem alcança |
|---|---|---|---|
| F01 | T01 | <rota, comando, função ou mensagem> | <...> |

## Serviços externos

| Serviço | Uso | Se ele parar |
|---|---|---|
| <...> | <...> | <o que o usuário vê> |

## Infraestrutura

- **Publicação:** <como uma versão chega ao usuário>
- **Custo por mês:** <...>
- **Cópias de segurança:** <de quanto em quanto tempo, onde, como restaurar>
- **Registros (logs):** <o que anotar, sem dados pessoais>

## Proteções

| Risco neste projeto | O que fazemos |
|---|---|
| Alguém ver ou mudar o que não é seu | <a conferência fica no servidor, em cada acesso> |
| Entrada maliciosa ou inválida | <...> |
| Senha ou chave exposta | <...> |
| Biblioteca com falha conhecida | <...> |

## Como saber que funciona

- **Testes automáticos:** <ferramenta>, cobrindo primeiro as regras R01, R02...
- **Teste do conjunto:** <os caminhos essenciais, de ponta a ponta>
- **Teste feito por você:** o roteiro de cada marco no `PLAN.md`

## Em aberto

- <...>
