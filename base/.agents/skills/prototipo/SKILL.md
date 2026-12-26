---
name: prototipo
description: Prototipa as telas a partir do BRD aprovado, antes de qualquer decisão técnica ou código, e registra as telas aprovadas em docs/PROTOTIPO.md. Use quando pedirem /prototipo, depois que o BRD for aprovado, ao trazerem um design pronto ou quando uma tela precisar mudar.
---

# Protótipo das telas

**Portão:** o `**Status:**` do `docs/BRD.md` precisa começar com "aprovado". Senão, pare e sugira `/analise`.

**Projeto sem telas** (firmware, biblioteca, linha de comando): confirme com o humano, mude o status do
`docs/PROTOTIPO.md` para `não se aplica — <motivo>`, faça commit e siga para `/tecnica`.

## 1. Planejar

1. Leia `BRD.md` e `CONTEXT.md` (e `docs/UX-SEGURANCA.md`, se existir).
2. Liste as telas e o caminho entre elas. Toda funcionalidade essencial que o usuário vê aparece em alguma tela.
3. Pergunte só o que faltar: celular ou computador primeiro, marca e cores, referências de que gosta, design já existente.
4. Mostre a lista. **Pare e espere** o "sim" antes de desenhar.

## 2. Escolher onde desenhar

5. Use o melhor recurso que **você** tem nesta conversa, nesta ordem, e diga ao humano qual será:
   - a ferramenta que ele pedir ou que já usa;
   - a ferramenta de design da sua própria plataforma ou uma já conectada;
   - sem nenhuma: páginas HTML simples em `docs/prototipo/`, que abrem direto no navegador, sem instalar nada.
6. O humano também pode desenhar por conta própria e trazer o link ou as imagens. O resto do processo é igual.

## 3. Desenhar

7. Comece pelo esboço, em cinza, da jornada principal. **Pare e mostre** antes de aplicar o visual.
8. Depois do ok: defina cores, tipografia, espaçamentos e componentes reutilizáveis, e só então as telas finais.
9. Inclua os estados de vazio, carregando, erro e sucesso, e a versão de celular, se fizer parte do escopo.
10. Use textos reais em português e dados fictícios. Ícones no lugar de emojis. Confira contraste e tamanho dos botões.
11. Se o humano indicar um arquivo que já existe, não apague nem altere o que havia nele.

## 4. Aprovar e registrar

12. Entregue o link ou o caminho para abrir e peça que o humano percorra cada jornada, com o cliente se houver. Ajuste até ele aprovar.
13. Preencha o `docs/PROTOTIPO.md` e salve a imagem de cada tela em `docs/prototipo/`. Esse registro precisa bastar para
    codificar **sem** abrir a ferramenta de design, até por outra IA. Não consegue salvar a imagem? Peça ao humano.
14. Mudou alguma funcionalidade? Atualize o BRD, com aprovação.
15. **Só com o "sim":** mude o `**Status:**` para "aprovado em AAAA-MM-DD por <quem>", commit `docs: protótipo aprovado` e
    `SESSION.md` com o próximo passo `/tecnica`.

## Não faça

- Não escreva código da aplicação nem escolha framework. Um protótipo em HTML é descartável: não vira a base do projeto.
- Não crie tela ou função que não esteja no BRD: sugira em "Ideias" no `PROTOTIPO.md`.
- Não deixe o protótipo visível para outras pessoas sem o humano pedir.
