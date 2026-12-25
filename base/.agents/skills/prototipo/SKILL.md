---
name: prototipo
description: Prototipa as telas no Figma a partir do BRD aprovado, antes de qualquer decisão técnica ou código, e registra as telas aprovadas em docs/PROTOTIPO.md. Use quando pedirem /prototipo, depois que o BRD for aprovado, ao trazerem um link do Figma ou quando uma tela precisar mudar.
---

# Protótipo das telas → Figma + PROTOTIPO.md

**Portão:** o `**Status:**` do `docs/BRD.md` precisa começar com "aprovado". Senão, pare e sugira `/analise`.

**Projeto sem telas** (firmware, biblioteca, linha de comando): confirme com o humano, mude o status do
`docs/PROTOTIPO.md` para `não se aplica — <motivo>`, faça commit e siga para `/tecnica`.

## 1. Planejar

1. Leia `BRD.md` e `CONTEXT.md` (e `docs/UX-SEGURANCA.md`, se existir).
2. Liste as telas e o caminho entre elas. Toda funcionalidade essencial que o usuário vê aparece em alguma tela.
3. Pergunte só o que faltar: celular ou computador primeiro, marca e cores, referências de que gosta, design já existente.
4. Mostre a lista. **Pare e espere** o "sim" antes de desenhar.

## 2. Conectar o Figma

5. Veja se as ferramentas do Figma estão disponíveis nesta conversa. Se não, explique como conectar e espere. O login
   e a instalação são do humano:
   - Claude Code: `claude plugin install figma@claude-plugins-official`, reiniciar e autenticar em `/plugin`;
   - outras: https://developers.figma.com/docs/figma-mcp-server/
6. Sem conexão, ou se a ferramenta não for compatível, o humano desenha no Figma a partir da lista e traz o link e as
   imagens exportadas. O resto do processo é igual.

## 3. Desenhar

7. Comece pelo esboço, em cinza, da jornada principal. **Pare e mostre** antes de aplicar o visual.
8. Depois do ok: defina cores, tipografia, espaçamentos e componentes reutilizáveis, e só então as telas finais.
9. Inclua os estados de vazio, carregando, erro e sucesso, e a versão de celular, se fizer parte do escopo.
10. Use textos reais em português e dados fictícios. Ícones no lugar de emojis. Confira contraste e tamanho dos botões.
11. Crie o arquivo nos rascunhos do humano, ou no arquivo que ele indicar. Não apague nem altere o que já existia nele.

**Economize leituras:** o plano gratuito do Figma tem um limite mensal baixo. Leia uma tela por vez, pelo link do quadro,
e só quando precisar. Se o limite acabar, avise; não sugira pagar como único caminho.

## 4. Aprovar e registrar

12. Entregue o link e peça que o humano percorra cada jornada, com o cliente se houver. Ajuste até ele aprovar.
13. Preencha o `docs/PROTOTIPO.md` e salve a imagem de cada tela em `docs/prototipo/`. Esse registro precisa bastar para
    codificar **sem** abrir o Figma.
14. Mudou alguma funcionalidade? Atualize o BRD, com aprovação.
15. **Só com o "sim":** mude o `**Status:**` para "aprovado em AAAA-MM-DD por <quem>", commit `docs: protótipo aprovado` e
    `SESSION.md` com o próximo passo `/tecnica`.

## Não faça

- Não escreva código da aplicação nem escolha framework.
- Não crie tela ou função que não esteja no BRD: sugira em "Ideias" no `PROTOTIPO.md`.
- Não compartilhe o arquivo nem mude as permissões dele no Figma.
