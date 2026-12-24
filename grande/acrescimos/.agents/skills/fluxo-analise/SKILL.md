## Projeto grande: UX e segurança primeiro

Faça isto **antes** do passo 5 (escrever o BRD):

1. Dedique a primeira rodada de perguntas a UX e segurança: quem usa e em que situação, jornadas principais, o que
   não pode dar errado, dados pessoais ou dinheiro envolvidos, quem pode ver e fazer o quê.
2. Preencha a **parte 1** de `docs/UX-SEGURANCA.md`, sem tecnologia.
3. Peça a aprovação dela. Só com o "sim", mude o status da parte 1 e siga para o BRD.

No BRD:
- use IDs com área: `RF-<AREA>-NN` e `RN-<AREA>-NN`;
- requisitos não funcionais têm meta mensurável;
- várias pessoas opinando: anote quem pediu cada requisito e liste as contradições para o humano decidir;
- passou de umas 400 linhas: divida em `docs/BRD-<tema>.md` e deixe o `BRD.md` como índice.
