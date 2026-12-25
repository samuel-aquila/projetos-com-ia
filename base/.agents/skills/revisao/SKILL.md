---
name: revisao
description: Examina o código que já funciona pelos olhos de quem usa e de quem ataca, entrega um relatório em docs/revisoes/ e corrige o que o humano escolher. Use com /revisao, ao fechar um marco e sempre antes de publicar.
---

# UX e segurança

O código funciona. Agora a pergunta é se dá gosto de usar e se aguenta alguém mal-intencionado. Rode o projeto e experimente;
não julgue só lendo. Pule o que não existe neste tipo de projeto.

## Como quem usa

Percorra cada funcionalidade essencial do começo ao fim, comparando com o `docs/PROTOTIPO.md`:

- Dá para terminar sem ninguém explicar?
- O que aparece quando não há nada, quando demora e quando falha? A mensagem ajuda a sair do problema?
- Toquei sem querer em apagar. E agora?
- No celular, com uma mão? Só com o teclado? Com letra grande e pouca luz?

## Como quem ataca

- Troco o número no endereço ou no pedido: vejo o que é de outra pessoa?
- Escrevo código, aspas ou um texto enorme onde se esperava um nome: o que acontece?
- Tento mil senhas seguidas. Alguém me para? A sessão termina quando saio?
- Procuro senhas e chaves nos arquivos **e nos commits antigos.**
- Envio um arquivo que não é o que diz ser.
- As bibliotecas têm falhas publicadas? Use a verificação da própria linguagem.
- As mensagens de erro e os registros contam mais do que deviam? Há dado pessoal guardado sem motivo?

## Relatório

`docs/revisoes/AAAA-MM-DD.md`, do mais grave ao mais leve:

| Nº | Gravidade | O que acontece | Onde | Como resolver | Situação |
|---|---|---|---|---|---|

Grave é o que expõe dados, perde dados ou impede o uso. Registre também o que você não teve como conferir. Mostre ao humano e
**espere ele escolher.**

## Ajustes

Um de cada vez, a partir do mais grave: corrija, teste e salve com `fix(ux):` ou `fix(seguranca):`, marcando no relatório.
Enquanto houver item grave aberto, recomende não publicar.
