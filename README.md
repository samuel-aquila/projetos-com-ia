# projetos-com-ia

Kit para criar projetos com IA sem perder o controle: a IA pergunta, documenta e codifica; você decide e aprova.
O contexto fica em arquivos, então qualquer conversa ou IA continua de onde a outra parou.

Funciona com Claude Code, Codex, Cursor e Antigravity, e com qualquer linguagem.

![Visão geral do fluxo: setup, análise, protótipo, técnica, ambiente, plano, etapas, revisão e publicação](imagens/0-visao-geral.svg)

## Criar um projeto

Precisa de git e Node 18.3 ou mais novo.

```bash
node novo-projeto.mjs
```

Ele pergunta nome, pasta e tamanho. Ou direto:

```bash
node novo-projeto.mjs "Meu App" --pequeno
node novo-projeto.mjs "Loja" --grande --pasta ~/projetos/loja
```

Sem `--pasta`, o projeto nasce ao lado deste repositório. O script recusa pastas que já têm arquivos e não envia nada
para a internet.

Depois, abra a IA na pasta do projeto e digite `/setup` (no Codex, `$setup`).

**Veja um projeto inteiro, com todos os comandos, no [EXEMPLO.md](EXEMPLO.md).** A explicação de cada passo está no
[GUIA.md](GUIA.md).

## Pequeno ou grande?

| | Pequeno | Grande |
|---|---|---|
| Quando | Um app, poucos usuários, estudo | Vários módulos, dinheiro, dados sensíveis, muitos usuários |
| A IA para | No fim de cada marco | Em toda etapa |
| Código entra | Direto na `main` | Por branch e PR, com CI; o merge é seu |
| UX e segurança | Revisadas antes de publicar | Definidas antes de tudo e revisadas em cada marco |
| Conversas | Uma por marco | Uma por módulo |

Na dúvida, comece pequeno.

## O que tem aqui

| Caminho | O que é |
|---|---|
| `base/` | Kit completo, usado em todo projeto |
| `grande/arquivos/` | Arquivos que só existem no projeto grande |
| `grande/acrescimos/` | Textos somados ao fim dos arquivos da base no projeto grande |
| `novo-projeto.mjs` | Monta o projeto |
| `imagens/` | Diagramas do fluxo |

### Mudar o kit

- Vale para todos os projetos: edite em `base/`.
- Só para o pequeno: em `base/`, entre linhas `<!-- pequeno -->` e `<!-- /pequeno -->`.
- Só para o grande: em `grande/`.
- `{{NOME}}`, `{{PORTE}}` e `{{DATA}}` são preenchidos na criação.

As mudanças valem para os próximos projetos; os já criados não se alteram.

### Dar acesso a alguém

O repositório é privado. No GitHub: **Settings → Collaborators → Add people**.

## Créditos

- Fluxo Setup → Análise → Codificação e a etapa de preparar o ambiente: palestra de **Gustavo Guanabara** na Campus
  Party, em 22/11/2026. Os diagramas foram redesenhados a partir
  dos slides dele. Este repositório não é oficial nem ligado a ele.
- Adaptado de [fluxo-de-projeto-com-ia](https://github.com/isacGhilardi/fluxo-de-projeto-com-ia), de **Isac Ghilardi**
  (commit `a4530d9`), sob a [licença MIT](LICENSE). Cada projeto criado leva uma cópia dela em
  `.agents/LICENCA-DO-KIT.txt`; ela cobre os arquivos do kit, não o código que você escrever.
