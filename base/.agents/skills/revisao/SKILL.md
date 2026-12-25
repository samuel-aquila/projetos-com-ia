---
name: revisao
description: Revisa UX e segurança do código funcional, gera relatório priorizado em docs/reviews/ e aplica só as correções aprovadas. Use quando pedirem /revisao, no fim de um marco ou antes de publicar.
---

# UX e segurança

## 1. Levantar

Leia no BRD os perfis e dados pessoais, no TRD a segurança, e o código do marco. Rode os testes e a auditoria
de dependências da stack, se existir. Ignore itens que não se aplicam ao tipo de projeto.

**UX**
- As telas seguem o `PROTOTIPO.md`, inclusive nos estados de vazio, carregando e erro.
- Os fluxos "M" funcionam do começo ao fim sem ajuda.
- Erros dizem o que aconteceu e o que fazer. Há estados de carregando, vazio e erro.
- Ação destrutiva pede confirmação ou pode ser desfeita.
- Funciona no celular e com teclado; contraste, textos alternativos e rótulos corretos.

**Segurança (base OWASP Top 10)**
- Acesso conferido no servidor em toda rota, inclusive trocando IDs na URL.
- Sem injeção (SQL, comandos), XSS ou CSRF.
- Senhas com hash forte, limite de tentativas, sessão que expira.
- Nenhum segredo no código nem no histórico do git.
- Uploads validados; dependências sem falha conhecida; logs e erros sem dado sensível.
- LGPD: coleta só o necessário e controla quem vê.

## 2. Relatar

Crie `docs/reviews/AAAA-MM-DD-revisao.md`:
`# | Tipo | Severidade (crítica/alta/média/baixa) | Onde | Problema | Correção | Situação`.
Diga também o que não foi possível verificar. Mostre o resumo e pergunte o que corrigir. **Pare e espere.**

## 3. Corrigir

Um item aprovado por vez, críticos primeiro: corrija, teste, commit `fix(seguranca): ...` ou `fix(ux): ...` e
marque como resolvido. Item crítico aberto impede a publicação. No fim, atualize o `SESSION.md`.
