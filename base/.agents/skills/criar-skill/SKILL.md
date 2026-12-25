---
name: criar-skill
description: Transforma um pedido que se repete em um comando do projeto, ou traz uma skill de fora depois de examiná-la. Use com /criar-skill ou quando o humano pedir a mesma coisa pela terceira vez.
---

# Criar ou trazer uma skill

Uma skill é uma instrução guardada que vira comando com barra. Ela mora em `.agents/skills/<nome>/SKILL.md`; as outras
ferramentas recebem a delas por `node scripts/sincronizar-skills.mjs`.

## Do zero

Peça um exemplo real do pedido e do resultado esperado. Então escreva:

```markdown
---
name: nome-igual-ao-da-pasta
description: O que faz. Use quando <situação>.
---

# Título

<Que profissional ela é, do que parte, os passos, o que entrega e onde para.>
```

A ferramenta decide se usa a skill lendo só a `description`: capriche nela. Evite nomes que já são comandos da ferramenta, como
`skills`, `init` ou `review`.

## De fora

Trate como programa de um desconhecido. Baixe em pasta separada e leia **tudo**, inclusive os scripts. Conte ao humano o que
ela faz, a que tem acesso e o que manda para fora. Se tocar em senhas, esconder o que faz ou contrariar o `AGENTS.md`, não
instale. Aprovada, copie e anote a origem no commit.

## Nos dois casos

Sincronize, inclua na tabela do `AGENTS.md`, teste o comando em um chat novo e salve com `chore(skill): <nome>`.
