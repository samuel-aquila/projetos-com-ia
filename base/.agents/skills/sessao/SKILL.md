---
name: sessao
description: Passa o bastão para o próximo chat. Escreve em docs/SESSION.md o que foi feito, o que ficou no meio e o próximo passo, e salva tudo no git. Use com /sessao, ao encerrar, ao trocar de ferramenta ou quando a conversa ficar longa.
---

# Passar o bastão

O próximo agente não verá este chat. O que ele precisa saber tem que estar nos arquivos.

1. Compare o que o git mostra com o que você lembra de ter feito. Vale o git.
2. Reescreva a parte "Agora" do `docs/SESSION.md`. O próximo passo é algo que se possa executar sem perguntar: um comando, ou
   "terminar a validação do formulário de cadastro", nunca "continuar".
<!-- pequeno -->
   No "Diário", conte a sessão em poucas linhas: feito, decidido, descoberto. Passou de cinco? A mais antiga vira uma linha em
   "Antes disso".
<!-- /pequeno -->
3. Ficou algo pela metade? Diga o que funciona, o que não funciona e onde você estava.
4. Veja se o resto conta a mesma história: situações no `PLAN.md`, documentos no `CONTEXT.md`, fase no `AGENTS.md`. Decisão tomada
   só no chat ganha arquivo em `docs/decisoes/`.
5. Salve com `docs: sessão de AAAA-MM-DD`. Código que quebra o projeto não entra: avise que ficou sem salvar.

Despeça-se com o próximo passo e a frase para retomar: "onde paramos?".
