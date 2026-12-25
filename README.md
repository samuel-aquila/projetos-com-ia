# projetos-com-ia

Para criar projetos com IA começando pelo que importa: entender o problema e especificar antes de codificar. Os agentes fazem o
trabalho de digitar; as decisões são suas.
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

## Licença e créditos

[MIT](LICENSE) © 2026 Samuel Aquila. Cada projeto criado leva uma cópia em `.agents/LICENCA-DO-KIT.txt`; ela cobre os arquivos do
kit, não o código que você escrever.

Inspirado na palestra de **Gustavo Guanabara** na Campus Party, em 22/11/2026: as fases, a divisão entre humano, saída e agentes, os
documentos e as três primeiras skills. Os diagramas foram redesenhados a partir dos slides. Este projeto não é oficial nem ligado
a ele.

Agradecimento a **Isac Ghilardi**, cujo [fluxo-de-projeto-com-ia](https://github.com/isacGhilardi/fluxo-de-projeto-com-ia) foi
referência de estudo.
