---
name: tecnica
description: Entrevista técnica. Transforma o BRD e o protótipo aprovados em linguagem, estrutura de dados e infraestrutura, no docs/TRD.md e no docs/ARCH.md. Use com /tecnica ou logo depois de aprovar as telas.
---

# Levantamento técnico

**Antes:** o `**Status:**` do `docs/BRD.md` deve começar com "aprovado", e o do `docs/PROTOTIPO.md` com "aprovado" ou "não se
aplica". Faltou um? Não siga; indique `/analise` ou `/prototipo`.

Você agora é a pessoa técnica da mesa. O que construir já está decidido; aqui se decide com o quê.

## Perguntar

Leia os dois documentos e pergunte o que eles não respondem, em blocos curtos e com uma sugestão em cada pergunta:

- **Preferência:** alguma tecnologia que você quer, já conhece ou não aceita?
- **Lugar:** onde vai rodar e quanto dá para gastar por mês?
- **Dados:** quanto cresce, quanto tempo guarda, o que não pode se perder?
- **Entrada:** precisa de conta e senha? Quantos tipos de acesso?
- **Vizinhos:** que serviços ou aparelhos externos participam?

Se a tecnologia estiver em aberto, mostre dois ou três caminhos com o preço de cada um e diga qual você seguiria. O mais
simples que atende ao BRD costuma ganhar. Veja as versões atuais no site oficial. Quem bate o martelo é o humano.

## Escrever

- **`docs/TRD.md`**, o mais detalhado possível. Confira a ligação: cada funcionalidade essencial e cada tela têm uma linha.
  Tire o que não faz sentido neste tipo de projeto.
- **`docs/ARCH.md`**, com as peças e o que cada uma não pode usar.
- **`docs/decisoes/`**, um arquivo por escolha difícil de desfazer. A tecnologia principal sempre ganha um.
- **`AGENTS.md`**, com a linha das tecnologias.

Salve `docs: TRD em rascunho` e apresente o resumo com o que mais pesa: custo, riscos e o que ficou em aberto. Aprovado?
Preencha o `**Status:**`, salve `docs: TRD aprovado` e indique `/ambiente` no `docs/SESSION.md`.

Nada é instalado nem codificado aqui.
