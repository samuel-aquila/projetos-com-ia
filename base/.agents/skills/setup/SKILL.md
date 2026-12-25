---
name: setup
description: Primeira conversa de um projeto novo. Registra o que ele é, para quem e quem aprova, e deixa pronto para a análise. Use com /setup ou quando o AGENTS.md ainda tiver campos vazios.
---

# Identidade do projeto

O kit já montou as pastas. Falta dizer que projeto é este.

**Converse.** Pergunte de uma vez, pulando o que já foi dito:
- Que problema este projeto resolve, e de quem?
- É seu ou de um cliente? Quem dá a palavra final?
- Já existe alguma tecnologia obrigatória? (Se não, isso se decide no `/tecnica`.)
- Os nomes no código serão em inglês ou português?

**Registre.** Complete o começo e o fim do `AGENTS.md` e a parte "O projeto" do `docs/CONTEXT.md`. Resposta que não veio
continua em branco: nada de inventar.

**Confira a máquina do fluxo.**
1. `git config core.hooksPath .githooks`, que se perde quando o projeto é clonado.
2. `node scripts/sincronizar-skills.mjs`.
3. Se algum arquivo citado na tabela do `AGENTS.md` sumiu (fora o `AMBIENTE.md`, que nasce depois), avise.

**Entregue.** Aponte o próximo passo no `docs/SESSION.md`, salve com `docs: identidade do projeto` e peça ao humano para:
- ler o começo do `AGENTS.md` e ver se é isso mesmo;
- abrir um chat novo, perguntar "onde paramos?" e ver se a resposta indica o `/analise`.

Nesta skill não se escolhe tecnologia nem se escreve código.
