# Exemplo do começo ao fim

Um projeto fictício, a **Agenda da Barbearia**, do primeiro comando até a publicação. As falas da IA são ilustrativas; as suas
vão variar. A explicação de cada passo está no [GUIA.md](GUIA.md).

## Resumo dos comandos

![Visão geral do fluxo: setup, análise, protótipo, técnica, ambiente, plano, etapas, revisão e publicação](imagens/0-visao-geral.svg)

| # | Passo | Você digita | Sai | Você aprova? |
|---|---|---|---|---|
| 0 | Criar | `node novo-projeto.mjs` | Pasta do projeto com git | — |
| 1 | Setup | `/setup` | `AGENTS.md` e `CONTEXT.md` preenchidos | confere |
| 2 | Análise | `/analise` + a ideia | `BRD.md` | **sim** |
| 3 | Protótipo | `/prototipo` | Telas no Figma, `PROTOTIPO.md` | **sim** |
| 4 | Técnica | `/tecnica` | `TRD.md`, `ARCH.md`, decisões | **sim** |
| 5 | Ambiente | `/ambiente` | Computador pronto, `AMBIENTE.md` | **sim** |
| 6 | Plano | `/plano` | `PLAN.md` com marcos e etapas | **sim** |
| 7 | Código | `/etapa` | Código testado, um commit por etapa | **sim**, por marco |
| 8 | Revisão | `/revisao` | Relatório e correções | escolhe o que corrigir |
| 9 | Publicar | você publica | App no ar | é você quem faz |

Entre um passo e outro: `/sessao` para sair, "onde paramos?" para voltar. No Codex, troque `/` por `$`.

---

## Projeto pequeno, passo a passo

### 0. Criar o projeto

No terminal, na pasta deste kit:

```bash
node novo-projeto.mjs "Agenda da Barbearia" --pequeno
cd ../agenda-da-barbearia
claude
```

### 1. Setup

![Diagrama do setup](imagens/1-setup.svg)

```text
/setup
```

> **IA:** O que é o projeto, em uma linha? É pessoal ou para um cliente? A stack já está decidida? Código em inglês ou português?
>
> **Você:** Agenda online para clientes marcarem corte. É para um cliente, o João, que aprova. Stack não decidida. Inglês.

**Confira:** abra o `AGENTS.md` e veja se nome e resumo estão certos.

### 2. Análise

![Diagrama da análise e do protótipo](imagens/2-analise.svg)

```text
/analise
Problema hoje: o João marca tudo no WhatsApp e às vezes agenda dois clientes no mesmo horário.
Quem usa: os clientes, pelo celular, e o João.
O que precisa: ver horários livres, marcar, cancelar; o João ver a agenda do dia.
Exemplo real: sábado passado, dois clientes chegaram às 10h.
Não precisa agora: pagamento online, mais de um barbeiro.
```

> **IA:** 1. Até quanto tempo antes o cliente pode cancelar? a) a qualquer hora b) 2 h antes (sugestão) c) 1 dia antes ...
>
> **Você:** 1b, 2a, 3 não sei, preciso perguntar ao João.

A IA escreve o rascunho do BRD e um roteiro de perguntas. Converse com o João e volte:

```text
/analise
Falei com o João: cancelamento até 3 h antes, e ele quer bloquear o horário do almoço.
```

> **IA:** BRD atualizado. Está aprovado?
>
> **Você:** Sim, aprovado pelo João.

### 3. Protótipo

Só na primeira vez neste computador, conecte o Figma pelo terminal, reinicie o Claude Code e autorize em `/plugin`:

```bash
claude plugin install figma@claude-plugins-official
```

Depois:

```text
/prototipo
```

> **IA:** Proponho 4 telas: T01 horários livres, T02 confirmar, T03 meus horários, T04 agenda do João. Posso desenhar?
>
> **Você:** Pode. Celular primeiro, cores escuras.
>
> **IA:** Esboço em cinza pronto: \<link\>. Posso aplicar o visual?
>
> **Você:** Na T01, mostre só os horários livres. De resto, pode.

Mostre as telas ao João. Quando ele gostar:

> **Você:** Protótipo aprovado pelo João.

### 4. Técnica

![Diagrama da parte técnica e do ambiente](imagens/3-tecnica.svg)

```text
/tecnica
Quero gastar pouco com hospedagem. Conheço um pouco de JavaScript.
```

> **IA:** Comparei 3 opções de stack e recomendo a B, porque... Qual você escolhe?
>
> **Você:** A B. ... Li o TRD, está aprovado.

### 5. Ambiente

```text
/ambiente
```

> **IA:** Falta instalar o banco de dados. O comando é este: ... Autoriza?
>
> **Você:** Autorizo.
>
> **IA:** Rode `<comando>` e abra `<endereço>`. Devem aparecer 3 itens com "ok".
>
> **Você:** Apareceram os 3.

### 6. Plano

![Diagrama da codificação](imagens/4-codificacao.svg)

```text
/plano
```

> **IA:**
>
> | Marco | O que passa a funcionar | Etapas |
> |---|---|---|
> | v0.1.0 | Cliente vê horários e marca | 01 a 03 |
> | v0.2.0 | Cancelar, agenda do João, almoço | 04 a 06 |
>
> Vou parar no fim de cada marco. Posso começar?
>
> **Você:** Pode.

### 7. Código

```text
/etapa
```

A IA faz as etapas 01, 02 e 03 em sequência, com testes e um commit em cada, e para:

> **IA:** Marco v0.1.0 pronto, testes passando. Como testar: 1. Abra ... 2. Marque às 10h ... 3. Tente marcar às 10h de novo: deve
> recusar. Aprovado?
>
> **Você:** O botão de confirmar ficou escondido no celular.
>
> **IA:** Corrigido. Pode testar de novo?
>
> **Você:** Aprovado.

Salve e comece o próximo marco numa conversa nova:

```text
/sessao
```

```text
onde paramos?
/etapa
```

Repita até o último marco ser aprovado.

### 8. Revisão

```text
/revisao
```

> **IA:** 1 item crítico: trocando o número na URL, um cliente vê o horário de outro. 2 médios, 3 baixos. O que corrijo?
>
> **Você:** O crítico e os médios.

Item crítico aberto impede a publicação.

### 9. Publicar

Peça ajuda para preparar, mas o envio só acontece com a sua autorização:

```text
Me mostre o passo a passo para publicar na hospedagem definida no TRD.
```

Para guardar o código num repositório privado no GitHub, no terminal:

```bash
gh repo create agenda-da-barbearia --private --source . --push
git push --tags
```

Encerre com `/sessao`. **Projeto entregue.**

Ideia nova depois disso? `/analise` para atualizar o BRD, `/prototipo` se mudar tela, `/tecnica` se mudar a parte técnica, `/plano`
para replanejar e `/etapa`.

---

## O que muda num projeto grande

![Diagrama do projeto grande](imagens/5-projeto-grande.svg)

```bash
node novo-projeto.mjs "Rede de Barbearias" --grande
```

Os passos 1 a 6 usam os mesmos comandos, com três diferenças:

- `/analise` começa por UX e segurança e pede a sua aprovação antes do BRD;
- `/tecnica` levanta as ameaças antes da stack e divide o sistema em módulos;
- depois do setup, crie o repositório privado no GitHub: os próximos passos usam PR.

A partir do código, **cada etapa** segue este caminho:

| # | Onde | Você digita ou faz |
|---|---|---|
| 1 | Chat do módulo | `módulo api: onde paramos?` |
| 2 | Chat do módulo | `/etapa 04`, e autoriza o envio e a abertura do PR |
| 3 | GitHub | espera o CI ficar verde |
| 4 | **Outra** conversa ou IA | `/revisar-pr 04` |
| 5 | Seu computador | testa pelo roteiro "Como testar" |
| 6 | GitHub | faz o merge |
| 7 | Chat do módulo | `fiz o merge e testei a etapa 04`, depois `/sessao` |

No fim de cada marco:

| # | Você digita ou faz | Para quê |
|---|---|---|
| 1 | `/revisao` | UX e segurança; as correções entram por PR |
| 2 | `/release` | Versão, `CHANGELOG.md`, checklist e plano de volta |
| 3 | você publica | O deploy é sempre seu |
| 4 | `/incidente` | Só se algo der errado em produção |
