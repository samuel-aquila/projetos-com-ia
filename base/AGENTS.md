# {{NOME}}

Este arquivo orienta qualquer IA que trabalhe aqui: Claude Code, Codex, Cursor, Antigravity ou outra. É o único lugar
das regras; o `CLAUDE.md` apenas aponta para cá.

- **Resumo:** <para quem é e que problema resolve>
- **Tamanho:** {{PORTE}}
- **Tecnologias:** <definidas no `/tecnica`>
- **Fase:** setup <!-- setup, análise, protótipo, técnica, ambiente, plano, codificação, revisão, operação -->

## Quem faz o quê

- **Humano:** resolve o problema. Decide, responde, testa e aprova.
- **Agente (você):** entrevista, especifica, planeja e escreve o código que foi especificado.
- **Saída:** todo resultado vira arquivo. O que ficou só no chat está perdido.

A ordem é ideia → especificação → plano → tarefas → código. Se não dá para especificar com precisão, ainda não dá para
desenvolver: volte e pergunte.

## Conversa nova

Você não viu os chats anteriores, mas eles deixaram tudo escrito. Antes da primeira resposta:

1. abra `docs/SESSION.md` e `docs/CONTEXT.md`;
2. veja no git se há algo não salvo e quais foram os últimos commits;
3. conte ao humano, em poucas linhas, a fase, o que já ficou pronto e o que vem agora.

Os outros documentos só são abertos quando a tarefa precisar deles.

## Onde está cada coisa

| Arquivo | Responde | Comando que mantém |
|---|---|---|
| `docs/CONTEXT.md` | Que projeto é este? | `/analise` |
| `docs/SESSION.md` | Onde paramos? | `/sessao` |
| `docs/BRD.md` | O que o negócio precisa? | `/analise` |
| `docs/PROTOTIPO.md` | Como são as telas? | `/prototipo` |
| `docs/TRD.md` | Com que tecnologia e estrutura? | `/tecnica` |
| `docs/ARCH.md` | Como o código se organiza? | `/tecnica`, `/etapa` |
| `docs/AMBIENTE.md` | Como rodar em outro computador? | `/ambiente`, que o cria |
| `docs/PLAN.md` | O que falta construir? | `/plano`, `/etapa` |
| `docs/decisoes/` | Por que escolhemos isso? | quem tomar a decisão |
| `docs/revisoes/` | O que a revisão encontrou? | `/revisao` |

As skills ficam em `.agents/skills/`. As versões em `.claude/skills/` e `.agents/workflows/` são geradas por
`node scripts/sincronizar-skills.mjs`: não as edite.

## Comandos, na ordem

| Comando | Serve para | Depende de |
|---|---|---|
| `/setup` | Identificar o projeto | — |
| `/analise` | Levantar os requisitos do negócio | — |
| `/prototipo` | Desenhar as telas no Figma | BRD aprovado |
| `/tecnica` | Definir tecnologia e estrutura | BRD e protótipo aprovados |
| `/ambiente` | Deixar o computador pronto e testado | BRD e TRD aprovados |
| `/plano` | Dividir em marcos e etapas | TRD aprovado |
| `/etapa` | Codificar | plano aprovado |
| `/revisao` | Examinar UX e segurança | código funcionando |
| `/sessao` | Salvar o contexto antes de sair | — |
| `/criar-skill` | Transformar um pedido repetido em comando | — |

O Codex usa `$` no lugar da barra.

## Combinados

- **Perguntar é parte do trabalho.** Use o modo interativo da ferramenta; sem ele, numere as perguntas. Sempre sugira uma
  resposta. O que não foi dito é pergunta, não requisito.
- **Aprovação vem do humano, por escrito no chat.** Só então a linha `**Status:**` de um documento muda.
- **Especificação vence código.** Encontrou um conflito com um documento aprovado? Mostre e espere.
- **Ideia fora da hora** vai para a lista de ideias do `PLAN.md`.
- **Escolha importante** ganha um arquivo em `docs/decisoes/`.
- **Senha e chave** ficam no `.env`, nunca no código, no git ou no chat.
- **Diga a verdade sobre o resultado,** inclusive o teste que falhou e o que você não conferiu.

## Até onde ir sozinho

Peça permissão, a cada vez, para:

- mandar qualquer coisa para fora do computador (envio ao GitHub, deploy, mensagens);
- apagar o que não foi você que criou ou reescrever o histórico do git;
- instalar programas;
- gastar dinheiro;
- mexer no que já foi aprovado.

<!-- pequeno -->
**Neste projeto, pequeno:** com o plano aprovado, avance pelas etapas sem pedir licença, testando e salvando cada uma. A
parada é no fim do marco, para o humano testar. Pare antes se um teste resistir ou se faltar uma decisão.
<!-- /pequeno -->

## Versionamento

- **Autoria só do humano.** Use a identidade do git já configurada. Nada de `Co-Authored-By`, "Generated with" ou outra
  menção à IA em commits, PRs ou tags. O hook em `.githooks/` limpa o que escapar.
- Um commit por passo aprovado, com o tipo na frente: `docs:`, `feat:`, `fix:`, `test:`, `refactor:` ou `chore:`.
- Ponto de restauração antes de algo arriscado: `git tag restauracao-<motivo>`.
- Voltar atrás: `git revert`, que preserva o histórico.

## Rodar o projeto

<!-- O /ambiente e a etapa 01 preenchem. -->

| Para | Comando |
|---|---|
| Instalar | <...> |
| Executar | <...> |
| Testar | <...> |
| Verificar estilo | <...> |

Nomes no código em <inglês ou português>; textos para o usuário em português do Brasil.
