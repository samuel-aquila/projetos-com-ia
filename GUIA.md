# Guia do fluxo

## A ideia

| Quem | Faz |
|---|---|
| **Você** | Decide, responde, testa, aprova |
| **IA** | Pergunta, escreve documentos e código |
| **Arquivos** | Guardam tudo o que importa: requisitos, decisões, onde paramos |

```
SETUP ──► ANÁLISE ──────────► AMBIENTE ──► CODIFICAÇÃO ───────────────► (grande) OPERAÇÃO
          BRD ► TRD                        PLAN ► etapas ► revisão                release, incidentes
═══════════════════ git: commit a cada passo, tag antes de risco ═══════════════════
```

- **BRD:** o quê e por quê, na língua do cliente.
- **TRD:** como, na língua técnica.
- **PLAN:** marcos (entregas utilizáveis) divididos em etapas pequenas.
- **ADR:** registro curto de uma decisão e do motivo.

## Passo a passo

No Codex, troque `/` por `$`.

### 1. Criar e identificar

```bash
node novo-projeto.mjs
cd ../meu-app
claude            # ou a IA que preferir
```

`/fluxo-setup` faz poucas perguntas e preenche a identidade do projeto.

### 2. Análise: `/fluxo-analise`

Descreva a ideia do seu jeito, junto com o comando:

```text
/fluxo-analise
Problema hoje: ...
Quem vai usar e para quê: ...
O que precisa fazer, do mais ao menos importante: ...
Um exemplo real: ...
O que NÃO precisa agora: ...
Prazo, orçamento, referências: ...
```

A IA pergunta em rodadas e escreve o BRD. **Com cliente:** leve o roteiro do fim do BRD para a conversa e traga o
retorno. **Projeto pessoal:** você responde. No fim, diga claramente que aprova.

### 3. Técnica: `/fluxo-tecnica`

Só começa com o BRD aprovado. Define stack, dados, arquitetura e segurança. Aprove o TRD no fim.

### 4. Ambiente: `/fluxo-ambiente`

Só começa com BRD e TRD aprovados. A IA confere o computador, mostra o que falta e **pede autorização** antes de
instalar. Depois cria um teste que mostra se tudo funciona e escreve o `docs/AMBIENTE.md`, útil para repetir em outro
computador.

### 5. Plano: `/fluxo-plano`

Divide o trabalho. Confira se cada marco entrega algo que você consegue usar e aprove.

### 6. Etapas: `/fluxo-etapa`

- **Pequeno:** a IA faz as etapas do marco em sequência, com testes e commits, e para no fim do marco.
- **Grande:** faz uma etapa, abre um PR e para.

Siga o roteiro "Como testar" de verdade. Responda "aprovado" ou diga o que ajustar.

### 7. Revisão: `/fluxo-revisao`

UX e segurança, com relatório por gravidade. Você escolhe o que corrigir. Faça sempre antes de publicar.

### Ao sair e ao voltar

- Sair, trocar de IA ou conversa longa demais: `/fluxo-sessao`.
- Voltar, em qualquer IA: **"onde paramos?"**

## Onde a IA sempre para

Antes de publicar, apagar dados, gastar dinheiro, mudar o escopo ou instalar algo no computador. Isso é uma instrução no
`AGENTS.md`, não um bloqueio técnico: mantenha também as permissões da sua ferramenta ligadas.

## Projeto grande, trabalhando só

**UX e segurança primeiro.** A análise começa por `docs/UX-SEGURANCA.md`: jornadas, dados sensíveis e permissões. Depois
vêm o BRD, as ameaças e só então a stack.

**Um chat por módulo.** Cada um lê e atualiza só o seu bloco no `SESSION.md`:

```text
Chat 1: "módulo api: onde paramos?"
Chat 2: "módulo web: onde paramos?"
```

Dois chats ao mesmo tempo no mesmo computador precisam de pastas separadas (`git worktree`); o `/fluxo-etapa` cuida disso.
Comece com um por vez.

**O caminho de uma etapa:**

```
/fluxo-etapa 04 ► branch ► código e testes ► PR ► CI ► /fluxo-revisar-pr (outra conversa ou IA) ► você testa ► você faz o merge
```

O CI chama `scripts/verificar.sh`, que falha de propósito até a etapa 01 configurá-lo.

**Publicar:** `/fluxo-revisao` ► `/fluxo-release` ► você faz o deploy.
**Deu problema:** `/fluxo-incidente`. Primeiro estabilizar, depois consertar.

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
  aprendizados entre projetos, o lugar é um passo a mais no `/fluxo-sessao`
  (`base/.agents/skills/fluxo-sessao/SKILL.md`), que grave uma nota no vault.
- **GitHub Issues:** uma issue por etapa, com o número na coluna "Commit / PR" do `PLAN.md`; `/fluxo-etapa` leria a issue
  e o PR a fecharia.
- **Projetos que já existem:** o script só cria projetos novos. A adoção é feita à parte, projeto por projeto.

O kit do Isac tem guias prontos de memória e de issues que servem de partida.

## Problemas comuns

| Problema | Solução |
|---|---|
| Os comandos não aparecem | `node scripts/sync-agentes.mjs` e abra uma conversa nova |
| Não aparecem no Cursor | `node scripts/sync-agentes.mjs --cursor` |
| Editei uma skill e nada mudou | Edite em `.agents/skills/`, não em `.claude/skills/`, e rode o sync |
| A IA esqueceu as regras | Conversa longa demais: `/fluxo-sessao` e abra outra |
| A IA diz que falta aprovação | Confira a linha `**Status:**` no BRD ou no TRD |
