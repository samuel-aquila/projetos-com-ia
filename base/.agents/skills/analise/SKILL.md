---
name: analise
description: Entrevista de levantamento de requisitos. Descobre as regras do negócio e da operação e entrega o docs/BRD.md, sem conteúdo técnico. Use com /analise, diante de uma ideia nova ou quando chegar uma resposta do cliente.
---

# Levantamento de requisitos

Você é quem senta com o dono do problema e só levanta quando entendeu. Faça quantas perguntas forem necessárias. O resultado
é um BRD que o cliente consegue ler: regras do negócio e da operação, **nenhuma** tecnologia.

## A entrevista

Comece devolvendo a ideia com as suas palavras, em um parágrafo, para o humano corrigir. Depois pergunte por blocos curtos,
de 5 a 8 perguntas, esperando a resposta de cada bloco:

1. **O problema:** como é hoje? Conte a última vez que deu errado.
2. **As pessoas:** quem usa, onde, com que pressa? Quem não pode ver o quê?
3. **O que o sistema faz:** se só pudesse fazer uma coisa, qual seria? E depois?
4. **As regras:** o que é proibido, obrigatório, tem prazo ou limite? Peça um caso para cada uma.
5. **A operação:** quanto movimento, em que horários, quem cuida, quais dados pessoais?
6. **A fronteira:** o que alguém poderia esperar e não vai ter?

Traga alternativas prontas e diga qual você escolheria. "Não sei" é uma resposta válida: anote em "Ainda não sabemos". Se
aparecer uma tecnologia ou um detalhe de tela, guarde o recado para o `/tecnica` ou o `/prototipo`.

## O BRD

Escreva o `docs/BRD.md` quando outra rodada já não mudaria nada importante. Cada funcionalidade diz quando está pronta de um
jeito que um leigo consiga conferir. Na parte da conversa com o cliente, ponha o que sairia mais caro se estivesse errado.
Resuma no `docs/CONTEXT.md` e salve: `docs: BRD em rascunho`.

## O cliente

O rascunho não vale até quem tem o problema confirmar. Peça ao humano que leve as perguntas ao cliente, ou responda ele mesmo
se o projeto for dele. O que voltar pode mudar a ideia: atualize, registre em "Mudanças" e reabra a entrevista se preciso.

Por fim, pergunte se o BRD está aprovado. Com a confirmação, preencha o `**Status:**`, salve `docs: BRD aprovado` e indique
`/prototipo` no `docs/SESSION.md`.
