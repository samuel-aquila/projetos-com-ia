# AGENTS.md — instruções para agentes de IA

> Fonte única de regras para qualquer IA (Claude Code, Codex, Cursor, Antigravity).
> `CLAUDE.md` só importa este arquivo. Edite as regras aqui, não em cópias.

## Projeto

- **Nome:** {{NOME}}
- **Em uma linha:** <o que é, para quem e qual problema resolve>
- **Porte:** {{PORTE}}
- **Stack:** <preencher depois do TRD>
- **Fase atual:** Setup <!-- Setup | Análise | Protótipo | Análise técnica | Ambiente | Planejamento | Codificação | Revisão | Operação -->

## Ao iniciar QUALQUER conversa (obrigatório)

1. Leia `docs/SESSION.md` (onde paramos) e `docs/CONTEXT.md` (visão geral).
2. Dos outros documentos, leia só o que a tarefa pedir.
3. Rode `git status` e `git log --oneline -5` para conferir o estado real.
4. Antes de agir, responda em 3 linhas: **fase atual**, **última etapa concluída**, **próximo passo**.

## Mapa dos arquivos

| Arquivo | Para que serve | Quem atualiza |
|---|---|---|
| `docs/CONTEXT.md` | Visão geral, escopo, glossário | `/analise` |
| `docs/SESSION.md` | Onde paramos e próximo passo | `/sessao` |
| `docs/BRD.md` | Requisitos de negócio: o quê e por quê | `/analise` |
| `docs/PROTOTIPO.md`, `docs/prototipo/` | Telas aprovadas: imagens, comportamento, visual | `/prototipo` |
| `docs/TRD.md` | Requisitos técnicos: como | `/tecnica` |
| `docs/ARCH.md` | Arquitetura, pastas, camadas | `/tecnica`, `/etapa` |
| `docs/AMBIENTE.md` | Como instalar e conferir o ambiente | `/ambiente` (cria o arquivo) |
| `docs/PLAN.md` | Marcos, etapas e status | `/plano`, `/etapa` |
| `docs/decisions/` | Registro de decisões (ADR) | Toda decisão relevante |
| `docs/reviews/` | Relatórios de UX e segurança | `/revisao` |
| `.agents/skills/` | Skills do projeto (fonte) | `/criar-skill` |
| `.claude/skills/`, `.agents/workflows/` | Cópias geradas | **Nunca à mão**: `node scripts/sync-agentes.mjs` |

## Comandos do fluxo

Ordem: setup → análise → protótipo → técnica → ambiente → plano → etapas → revisão.

| Comando | O que faz |
|---|---|
| `/setup` | Preenche a identidade do projeto e confere a estrutura |
| `/analise` | Perguntas sobre a ideia → `BRD.md` |
| `/prototipo` | Telas no Figma, antes do código → `PROTOTIPO.md`. Exige BRD aprovado |
| `/tecnica` | Perguntas técnicas → `TRD.md`, `ARCH.md`, ADRs. Exige BRD e protótipo aprovados |
| `/ambiente` | Confere e prepara o computador, com teste de status. Exige BRD e TRD aprovados |
| `/plano` | Divide o trabalho em marcos e etapas → `PLAN.md` |
| `/etapa` | Implementa, testa e versiona as etapas |
| `/revisao` | Revisão de UX e segurança |
| `/sessao` | Fecha a sessão e salva o contexto |
| `/criar-skill` | Cria, instala ou ajusta skills |

No Codex, use `$nome` no lugar de `/nome`.

## Regras de trabalho

- **Pergunte antes de supor.** Use as perguntas interativas da ferramenta, se ela tiver; senão, numere-as.
  Ofereça opções e uma sugestão. Não invente requisito.
- **Só um humano aprova.** Nunca mude o status de BRD, protótipo, TRD ou marco para "aprovado" sem ele dizer isso.
- **Nada fora do escopo.** Ideia nova vai para "Ideias futuras" no `PLAN.md`.
- **Os documentos mandam.** Se o código precisar divergir de BRD, TRD ou ARCH, pare e avise.
- **Decisão relevante vira ADR** em `docs/decisions/`.
- **Segredos nunca no código.** Use `.env` (fora do git) e mantenha o `.env.example` sem valores reais.
- **Relate com honestidade.** Teste que falhou ou passo pulado é dito, com a saída do erro.

## Autonomia

**Sempre pare e peça autorização antes de:**

- publicar: `git push`, deploy, enviar mensagem ou dado para fora;
- apagar dados, arquivos que você não criou, branches ou tags; rodar `git reset --hard` ou `push --force`;
- gastar dinheiro ou contratar serviço;
- mudar o escopo ou contrariar um documento aprovado;
- instalar algo no computador.

<!-- pequeno -->
**Projeto pequeno:** depois do plano aprovado, siga de etapa em etapa sozinho, com testes e um commit em
cada uma. Pare no fim de cada marco para o humano testar e aprovar. Pare antes disso se um teste não
passar e você não conseguir resolver, ou se faltar uma decisão do humano.
<!-- /pequeno -->

## Versionamento

- **Autoria só do humano.** Use a identidade do git já configurada. Nunca acrescente `Co-Authored-By`, "Generated with"
  ou qualquer menção à IA em commits, PRs ou tags. O hook em `.githooks/` remove o que escapar dos commits.
- Commits pequenos com prefixo: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`.
  Ex.: `feat(etapa-03): cadastro de clientes`.
- Antes de mudança arriscada: `git tag ponto-seguro-<descricao>`.
- Para desfazer, prefira `git revert <hash>`.

## Comandos do projeto

<!-- Preenchidos por /ambiente e pela etapa 01. -->
- Instalar dependências: `<preencher>`
- Rodar em desenvolvimento: `<preencher>`
- Testes: `<preencher>`
- Lint/format: `<preencher>`

## Convenções de código

- Idioma dos identificadores: <inglês | português>. Textos da interface: português (Brasil).
- Pastas, camadas e padrões: `docs/ARCH.md`.
