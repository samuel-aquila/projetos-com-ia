# Guia do fluxo

## A ideia

| Quem | Faz |
|---|---|
| **Você** | Decide, responde, testa, aprova |
| **IA** | Pergunta, escreve documentos e código |
| **Arquivos** | Guardam tudo o que importa: requisitos, decisões, onde paramos |

![Visão geral do fluxo: setup, análise, protótipo, técnica, ambiente, plano, etapas, revisão e publicação](imagens/0-visao-geral.svg)

- **BRD:** o quê e por quê, na língua do cliente.
- **PROTOTIPO:** as telas aprovadas, desenhadas no Figma.
- **TRD:** como, na língua técnica.
- **PLAN:** marcos (entregas utilizáveis) divididos em etapas pequenas.
- **ADR:** registro curto de uma decisão e do motivo.

## Passo a passo

Prefere ver na prática? Um projeto inteiro, com todos os comandos, está no [EXEMPLO.md](EXEMPLO.md).

No Codex, troque `/` por `$`.

### 1. Criar e identificar

![Diagrama do setup](imagens/1-setup.svg)

```bash
node novo-projeto.mjs
cd ../meu-app
claude            # ou a IA que preferir
```

`/setup` faz poucas perguntas e preenche a identidade do projeto.

### 2. Análise: `/analise`

![Diagrama da análise e do protótipo](imagens/2-analise.svg)

Descreva a ideia do seu jeito, junto com o comando:

```text
/analise
Problema hoje: ...
Quem vai usar e para quê: ...
O que precisa fazer, do mais ao menos importante: ...
Um exemplo real: ...
O que NÃO precisa agora: ...
Prazo, orçamento, referências: ...
```

A IA pergunta em rodadas e escreve o BRD. **Com cliente:** leve o roteiro do fim do BRD para a conversa e traga o
retorno. **Projeto pessoal:** você responde. No fim, diga claramente que aprova.

### 3. Protótipo: `/prototipo`

Só começa com o BRD aprovado. A IA lista as telas, desenha primeiro um esboço em cinza e, com o seu ok, a versão final no
Figma. Aprove percorrendo cada jornada, com o cliente se houver. Projeto sem telas pula este passo.

**Conectar o Figma** (uma vez por computador). No Claude Code:

```bash
claude plugin install figma@claude-plugins-official
```

Reinicie, digite `/plugin`, abra **Installed**, escolha `figma` e autorize no navegador. Codex e Cursor também conectam; veja
a [página oficial](https://developers.figma.com/docs/figma-mcp-server/). O Antigravity não estava na lista de ferramentas
compatíveis em dezembro de 2026: nele, você desenha e passa o link e as imagens.

**Plano gratuito:** até 20 leituras por mês pela IA. Por isso as telas aprovadas ficam salvas em `docs/PROTOTIPO.md` e
`docs/prototipo/`, e a codificação não precisa abrir o Figma.

### 4. Técnica: `/tecnica`

![Diagrama da parte técnica e do ambiente](imagens/3-tecnica.svg)

Só começa com BRD e protótipo aprovados. Define stack, dados, arquitetura e segurança. Aprove o TRD no fim.

### 5. Ambiente: `/ambiente`

Só começa com BRD e TRD aprovados. A IA confere o computador, mostra o que falta e **pede autorização** antes de
instalar. Depois cria um teste que mostra se tudo funciona e escreve o `docs/AMBIENTE.md`, útil para repetir em outro
computador.

### 6. Plano: `/plano`

![Diagrama da codificação](imagens/4-codificacao.svg)

Divide o trabalho. Confira se cada marco entrega algo que você consegue usar e aprove.

### 7. Etapas: `/etapa`

- **Pequeno:** a IA faz as etapas do marco em sequência, com testes e commits, e para no fim do marco.
- **Grande:** faz uma etapa, abre um PR e para.

Siga o roteiro "Como testar" de verdade. Responda "aprovado" ou diga o que ajustar.

### 8. Revisão: `/revisao`

UX e segurança, com relatório por gravidade. Você escolhe o que corrigir. Faça sempre antes de publicar.

### Ao sair e ao voltar

- Sair, trocar de IA ou conversa longa demais: `/sessao`.
- Voltar, em qualquer IA: **"onde paramos?"**

## Onde a IA sempre para

Antes de publicar, apagar dados, gastar dinheiro, mudar o escopo ou instalar algo no computador. Isso é uma instrução no
`AGENTS.md`, não um bloqueio técnico: mantenha também as permissões da sua ferramenta ligadas.

## Autoria dos commits

Os commits saem só com o seu nome, o que está em `git config user.name`. Três camadas cuidam disso: a regra no `AGENTS.md`, a
configuração do Claude Code em `.claude/settings.json` e um hook do git que apaga assinaturas de IA. Coautores humanos são
mantidos. Clonou o projeto em outro computador? Rode `git config core.hooksPath .githooks`.

## Projeto grande, trabalhando só

![Diagrama do projeto grande](imagens/5-projeto-grande.svg)

**UX e segurança primeiro.** A análise começa por `docs/UX-SEGURANCA.md`: jornadas, dados sensíveis e permissões. Depois
vêm o BRD, as telas, as ameaças e só então a stack.

**Um chat por módulo.** Cada um lê e atualiza só o seu bloco no `SESSION.md`:

```text
Chat 1: "módulo api: onde paramos?"
Chat 2: "módulo web: onde paramos?"
```

Dois chats ao mesmo tempo no mesmo computador precisam de pastas separadas (`git worktree`); o `/etapa` cuida disso.
Comece com um por vez.

**O caminho de uma etapa:**

```
/etapa 04 ► branch ► código e testes ► PR ► CI ► /revisar-pr (outra conversa ou IA) ► você testa ► você faz o merge
```

O CI chama `scripts/verificar.sh`, que falha de propósito até a etapa 01 configurá-lo.

**Publicar:** `/revisao` ► `/release` ► você faz o deploy.
**Deu problema:** `/incidente`. Primeiro estabilizar, depois consertar.

### Se um dia houver equipe

- Exigir 1 aprovação de outra pessoa para o merge na `main`.
- Criar `.github/CODEOWNERS` com o responsável por cada módulo.
- Acrescentar "Responsável" no `PLAN.md` e escrever no `AGENTS.md` quem aprova negócio, arquitetura e segurança.
- Um bloco no `SESSION.md` por branch, em vez de por módulo.

## Desfazer

```bash
git log --oneline -10          # últimos pontos salvos
git tag                        # pontos de restauração
git revert <hash>              # desfaz um commit com segurança
git switch --detach <tag>      # só olhar como era; volte com: git switch main
```

## Para depois

Fora do kit por enquanto. Os pontos de encaixe:

- **Obsidian:** os documentos já são Markdown, então dá para abrir a pasta `docs/` de um projeto no vault. Para guardar
  aprendizados entre projetos, o lugar é um passo a mais no `/sessao`
  (`base/.agents/skills/sessao/SKILL.md`), que grave uma nota no vault.
- **GitHub Issues:** uma issue por etapa, com o número na coluna "Commit / PR" do `PLAN.md`; `/etapa` leria a issue
  e o PR a fecharia.
- **Projetos que já existem:** o script só cria projetos novos. A adoção é feita à parte, projeto por projeto.

O kit do Isac tem guias prontos de memória e de issues que servem de partida.

## Problemas comuns

| Problema | Solução |
|---|---|
| Os comandos não aparecem | `node scripts/sync-agentes.mjs` e abra uma conversa nova |
| Não aparecem no Cursor | `node scripts/sync-agentes.mjs --cursor` |
| Editei uma skill e nada mudou | Edite em `.agents/skills/`, não em `.claude/skills/`, e rode o sync |
| A IA esqueceu as regras | Conversa longa demais: `/sessao` e abra outra |
| A IA diz que falta aprovação | Confira a linha `**Status:**` no BRD ou no TRD |
